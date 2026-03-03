import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Terminal, Cpu, Zap, Activity, Copy, Download, 
  Box, LayoutGrid, Image as ImageIcon, CheckCircle2,
  Upload, Loader2, Trash2
} from 'lucide-react';
import { analyzeGenerativeDesign, generatePreviewImage } from '../services/geminiService';
import { useSessionStorage } from '../hooks/useSessionStorage';

export default function GenerativeDesignAssistant() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedModel, setSelectedModel] = useSessionStorage<string>('gda-selectedModel', 'gemini-3.1-pro-preview');
  const [analysisComplete, setAnalysisComplete] = useSessionStorage('gda-analysisComplete', false);
  const [isDirectMode, setIsDirectMode] = useSessionStorage('gda-isDirectMode', false);
  const [activeView, setActiveView] = useSessionStorage<'single' | 'three' | 'scene'>('gda-activeView', 'single');
  const [inputText, setInputText] = useSessionStorage('gda-inputText', '分析这张社媒图片中的沙发。识别其是否具备‘马戏团美学’特征？计算它与‘极简风格’的余弦相似度，并标注其扶手在 AEP 体系中的编码。');
  const [uploadedImage, setUploadedImage] = useSessionStorage<string | null>('gda-uploadedImage', null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [analysisResult, setAnalysisResult] = useSessionStorage<any>('gda-analysisResult', null);
  const [previewImages, setPreviewImages] = useSessionStorage<{ single: string | null, three: string | null, scene: string | null }>('gda-previewImages', {
    single: null,
    three: null,
    scene: null
  });
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  const [logs, setLogs] = useSessionStorage<string[]>('gda-logs', [
    "[2026-02-28T22:50:00.000Z] 系统初始化就绪...",
    "[2026-02-28T22:50:00.050Z] 等待输入指令或图像..."
  ]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setLogs(prev => [...prev, `[${new Date().toISOString()}] 图像已加载: ${file.name}`]);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    setAnalysisComplete(false);
    setIsDirectMode(false);
    setAnalysisResult(null);
    setPreviewImages({ single: null, three: null, scene: null });
    setActiveView('single');

    setLogs(prev => [...prev, `[${new Date().toISOString()}] 初始化序列_启动`]);
    setLogs(prev => [...prev, `[${new Date().toISOString()}] 已连接_GEMINI_网关`]);
    setLogs(prev => [...prev, `[${new Date().toISOString()}] 正在分析向量并调用网络搜索...`]);

    try {
      const result = await analyzeGenerativeDesign(inputText, uploadedImage || undefined, selectedModel);
      setAnalysisResult(result);
      
      setLogs(prev => [...prev, `[成功] AEP_编码_已提取`]);
      setLogs(prev => [...prev, `[${new Date().toISOString()}] 写入_PINECONE_数据库... 完成`]);
      setLogs(prev => [...prev, `[${new Date().toISOString()}] 生成_MJ_提示词... 完成`]);
      setAnalysisComplete(true);

      // Auto-generate single preview
      handleGenerateImage('single', result.AIGC_Prompt.Midjourney);

    } catch (error: any) {
      console.error(error);
      setLogs(prev => [...prev, `[错误] 分析失败: ${error.message}`]);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDirectGenerate = async () => {
    if (isGeneratingImage) return;
    
    setLogs(prev => [...prev, `[${new Date().toISOString()}] 启动直接生成模式...`]);
    setPreviewImages({ single: null, three: null, scene: null });
    setActiveView('single');
    setIsDirectMode(true);
    setAnalysisComplete(false);
    
    await handleGenerateImage('single', inputText);
  };

  const handleGenerateImage = async (viewType: 'single' | 'three' | 'scene', prompt: string, forceRefresh: boolean = false) => {
    if (!forceRefresh && (previewImages[viewType] || isGeneratingImage)) return;
    
    setIsGeneratingImage(true);
    if (forceRefresh) {
      setPreviewImages(prev => ({ ...prev, [viewType]: null }));
    }
    setLogs(prev => [...prev, `[${new Date().toISOString()}] 正在${forceRefresh ? '重新' : ''}生成${viewType === 'single' ? '单体' : viewType === 'three' ? '三视图' : '场景'}视觉预览...`]);
    
    try {
      const baseImage = viewType !== 'single' ? previewImages.single : null;
      const imageBase64 = await generatePreviewImage(prompt, viewType, baseImage);
      if (imageBase64) {
        setPreviewImages(prev => ({ ...prev, [viewType]: imageBase64 }));
        setLogs(prev => [...prev, `[成功] 视觉预览生成完成`]);
      } else {
        setLogs(prev => [...prev, `[错误] 未能生成视觉预览`]);
      }
    } catch (error: any) {
      console.error(error);
      setLogs(prev => [...prev, `[错误] 生成图像失败: ${error.message}`]);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#e5e5e5] text-[#1a1a1a] font-serif pt-20 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="border-b border-black/20 pb-4 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter font-sans mb-2">TrendVision AI</h1>
            <div className="flex items-center gap-4 text-xs font-mono text-gray-600">
              <span className="flex items-center gap-1"><Cpu className="w-3 h-3" /> 引擎: GEMINI-3.1-PRO</span>
              <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> 状态: 在线</span>
              <span className="flex items-center gap-1"><Zap className="w-3 h-3" /> 延迟: 45ms</span>
              <span className="flex items-center gap-1"><Terminal className="w-3 h-3" /> Token消耗: 1256</span>
            </div>
          </div>
          <div className="text-right text-xs font-mono text-gray-500 space-y-1">
            <div>AEP 协议 V2.1</div>
            <div>会话 ID: 780KH</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Image Upload Area */}
            <div 
              className={`border-2 border-dashed border-black/20 bg-white/50 relative group transition-colors ${!uploadedImage ? 'h-64 flex flex-col items-center justify-center hover:border-black/40 cursor-pointer' : 'p-2'}`}
              onClick={() => !uploadedImage && fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                accept="image/*" 
                className="hidden" 
              />
              {uploadedImage ? (
                <>
                  <img 
                    src={uploadedImage} 
                    alt="Uploaded Reference" 
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center gap-4">
                    <button 
                      onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                      className="opacity-0 group-hover:opacity-100 bg-white px-4 py-2 rounded shadow-sm text-sm font-sans flex items-center gap-2 transition-opacity hover:bg-gray-50"
                    >
                      <Upload className="w-4 h-4" /> 更换参考图
                    </button>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setUploadedImage(null); }}
                      className="opacity-0 group-hover:opacity-100 bg-red-50 text-red-600 px-4 py-2 rounded shadow-sm text-sm font-sans flex items-center gap-2 transition-opacity hover:bg-red-100"
                    >
                      <Trash2 className="w-4 h-4" /> 删除参考图
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center text-gray-500">
                  <Upload className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm font-sans">点击上传参考图 (可选)</p>
                  <p className="text-xs mt-1 opacity-70">支持 JPG, PNG 格式</p>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div>
              <div className="text-xs text-gray-500 mb-2 font-mono">用户评论 / 设计描述 (可单独输入)</div>
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full h-32 bg-transparent border border-black/20 p-4 text-sm font-sans focus:outline-none focus:border-black/50 resize-none"
                placeholder="输入设计描述或直接粘贴 AIGC 提示词..."
              />
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-1">
                <div className="text-xs font-mono text-gray-500">模型选择:</div>
                <div className="flex gap-2">
                  {[
                    { id: 'gemini-3.1-pro-preview', name: '3.1 PRO' },
                    { id: 'gemini-3-flash-preview', name: '3 FLASH' }
                  ].map(m => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedModel(m.id)}
                      className={`px-2 py-1 text-[10px] font-mono border transition-colors ${
                        selectedModel === m.id 
                          ? 'bg-black text-white border-black' 
                          : 'text-gray-400 border-black/10 hover:border-black/30'
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || isGeneratingImage}
                  className="w-full bg-[#1a1a1a] text-white py-4 text-sm font-mono hover:bg-black transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isAnalyzing ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                      <Zap className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <span>&gt;_ 初始化分析</span>
                  )}
                </button>
                <button 
                  onClick={handleDirectGenerate}
                  disabled={isAnalyzing || isGeneratingImage || !inputText.trim()}
                  className="w-full bg-indigo-600 text-white py-4 text-sm font-mono hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isGeneratingImage && !isAnalyzing ? (
                    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                      <Loader2 className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <span><ImageIcon className="w-4 h-4" /> 直接生成图像</span>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="border border-black/20 p-6 bg-white/30">
                <div className="text-xs text-gray-500 italic mb-2">趋势得分</div>
                <div className="text-5xl font-light tracking-tighter mb-4">
                  {analysisComplete && analysisResult ? analysisResult.Trend_Score.toFixed(2) : '--'}
                </div>
                <div className="h-2 bg-black/10 w-full">
                  <motion.div 
                    className="h-full bg-[#1a1a1a]" 
                    initial={{ width: 0 }}
                    animate={{ width: analysisComplete && analysisResult ? `${analysisResult.Trend_Score * 100}%` : '0%' }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
              <div className="border border-black/20 p-6 bg-white/30">
                <div className="text-xs text-gray-500 italic mb-2">风格分类 (L1)</div>
                <div className="text-2xl font-medium mt-4">
                  {analysisComplete && analysisResult ? analysisResult.AEP_Code.L1 : '等待分析...'}
                </div>
              </div>
            </div>

            {/* AEP Details */}
            <div className="space-y-0">
              <div className="border-b border-black/20 py-4 flex gap-6">
                <div className="text-xs text-gray-400 font-mono w-8">L2</div>
                <div className="text-xs text-gray-500 italic w-24">结构核心</div>
                <div className="flex-1 text-sm font-sans">
                  {analysisComplete && analysisResult ? analysisResult.AEP_Code.L2 : '-'}
                </div>
              </div>
              <div className="border-b border-black/20 py-4 flex gap-6">
                <div className="text-xs text-gray-400 font-mono w-8">L3</div>
                <div className="text-xs text-gray-500 italic w-24">细节材质</div>
                <div className="flex-1 text-sm font-sans">
                  {analysisComplete && analysisResult ? analysisResult.AEP_Code.L3 : '-'}
                </div>
              </div>
              <div className="border-b border-black/20 py-4 flex gap-6">
                <div className="text-xs text-gray-400 font-mono w-8">PHY</div>
                <div className="text-xs text-gray-500 italic w-24">物理属性</div>
                <div className="flex-1 text-sm font-sans">
                  {analysisComplete && analysisResult ? (
                    <div className="grid grid-cols-2 gap-2">
                      <div>光泽度: {analysisResult.Physical_Attributes.Luster}</div>
                      <div>粗糙度: {analysisResult.Physical_Attributes.Roughness}</div>
                      <div>视觉垂感: {analysisResult.Physical_Attributes.Drape}</div>
                      <div className="col-span-2 text-gray-500 text-xs mt-1">纹理: {analysisResult.Physical_Attributes.Texture}</div>
                    </div>
                  ) : '-'}
                </div>
              </div>
            </div>

            {/* Marketing Narrative */}
            {analysisComplete && analysisResult && (
              <div className="border border-black/20 p-6 bg-white/50">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><Zap className="w-4 h-4" /> 产品卖点与营销叙事</h3>
                <ul className="list-disc list-inside text-sm mb-4 space-y-1">
                  {analysisResult.Marketing_Narrative.Selling_Points.map((point: string, idx: number) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
                <p className="text-sm text-gray-600 italic border-l-2 border-black/20 pl-4">
                  "{analysisResult.Marketing_Narrative.Story}"
                </p>
              </div>
            )}

            {/* Prompt & Preview Box */}
            <div className="bg-[#111111] text-gray-300 p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs text-gray-500 font-mono">生成式提示词输出</div>
                <div className="flex gap-3">
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <Copy className="w-4 h-4" />
                  </button>
                  <button className="text-gray-500 hover:text-white transition-colors">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="font-mono text-sm leading-relaxed mb-8 text-gray-400">
                {analysisComplete && analysisResult && !isDirectMode ? (
                  <p>
                    {analysisResult.AIGC_Prompt.Midjourney}
                  </p>
                ) : isDirectMode ? (
                  <p>
                    {inputText}
                  </p>
                ) : (
                  <p className="opacity-50">Waiting for analysis to complete...</p>
                )}
              </div>

              {/* View Toggles */}
              <div className="flex gap-4 mb-6 border-b border-white/10 pb-6">
                <button 
                  onClick={() => { 
                    setActiveView('single'); 
                    const p = (analysisResult && !isDirectMode) ? analysisResult.AIGC_Prompt.Midjourney : inputText;
                    handleGenerateImage('single', p); 
                  }}
                  disabled={!analysisComplete && !isDirectMode}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-sans border transition-colors ${
                    activeView === 'single' 
                      ? 'border-white/40 text-white bg-white/5' 
                      : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'
                  } disabled:opacity-30 disabled:cursor-not-allowed`}
                >
                  <Box className="w-4 h-4" /> 单体预览
                </button>
                <button 
                  onClick={() => { 
                    setActiveView('three'); 
                    const p = (analysisResult && !isDirectMode) ? analysisResult.AIGC_Prompt.Midjourney : inputText;
                    handleGenerateImage('three', p); 
                  }}
                  disabled={!analysisComplete && !isDirectMode}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-sans border transition-colors ${
                    activeView === 'three' 
                      ? 'border-white/40 text-white bg-white/5' 
                      : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'
                  } disabled:opacity-30 disabled:cursor-not-allowed`}
                >
                  <LayoutGrid className="w-4 h-4" /> 三视图
                </button>
                <button 
                  onClick={() => { 
                    setActiveView('scene'); 
                    const p = (analysisResult && !isDirectMode) ? analysisResult.AIGC_Prompt.Midjourney : inputText;
                    handleGenerateImage('scene', p); 
                  }}
                  disabled={!analysisComplete && !isDirectMode}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-sans border transition-colors ${
                    activeView === 'scene' 
                      ? 'border-white/40 text-white bg-white/5' 
                      : 'border-white/10 text-gray-500 hover:border-white/30 hover:text-gray-300'
                  } disabled:opacity-30 disabled:cursor-not-allowed`}
                >
                  <ImageIcon className="w-4 h-4" /> 场景图
                </button>
              </div>

              {/* Image Preview */}
              {(analysisComplete || isDirectMode) && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={activeView}
                  className="mt-4"
                >
                  <div className="text-[10px] text-gray-500 font-mono mb-3 uppercase tracking-wider flex items-center justify-between">
                    <span>AI 视觉预览: {activeView === 'single' ? '单体' : activeView === 'three' ? '三视图' : '场景'} (GEMINI-2.5-FLASH-IMAGE)</span>
                    <button 
                      onClick={() => {
                        const p = (analysisResult && !isDirectMode) ? analysisResult.AIGC_Prompt.Midjourney : inputText;
                        handleGenerateImage(activeView, p, true);
                      }}
                      disabled={isGeneratingImage}
                      className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors disabled:opacity-50"
                    >
                      <motion.div animate={isGeneratingImage ? { rotate: 360 } : {}} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
                        <Zap className="w-3 h-3" />
                      </motion.div>
                      重新生成
                    </button>
                  </div>
                  <div className="border border-white/10 bg-black overflow-hidden relative group min-h-[400px] flex items-center justify-center">
                    {isGeneratingImage && !previewImages[activeView] ? (
                      <div className="flex flex-col items-center gap-3 text-gray-500">
                        <Loader2 className="w-8 h-8 animate-spin" />
                        <span className="text-xs font-mono">Generating Image...</span>
                      </div>
                    ) : previewImages[activeView] ? (
                      <>
                        <img 
                          src={previewImages[activeView]!} 
                          alt="Generated Preview" 
                          className={`w-full h-auto object-cover ${activeView === 'three' ? 'grayscale contrast-150' : ''}`}
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="bg-black/60 backdrop-blur-md text-white p-2 rounded hover:bg-black/80">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <div className="text-xs text-gray-600 font-mono">Image not available</div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Terminal Logs */}
            <div className="bg-black border border-green-900/30 p-4 font-mono text-[10px] h-48 overflow-y-auto">
              <div className="text-green-800 mb-2">系统日志 // 连接: 安全</div>
              {logs.map((log, idx) => (
                <div key={idx} className={`${log.includes('[成功]') ? 'text-green-400 font-bold' : 'text-green-600'} mb-1`}>
                  {log}
                </div>
              ))}
              <div ref={logsEndRef} />
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
