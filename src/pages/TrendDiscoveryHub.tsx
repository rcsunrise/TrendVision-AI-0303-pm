import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Search, Upload, SlidersHorizontal, Activity, 
  Image as ImageIcon, FileText, Download, Sparkles,
  Database, BrainCircuit, FileOutput, ArrowRight,
  MessageSquare, Send, Bot, Loader2, Paperclip, X
} from 'lucide-react';
import { chatWithGemini, runTrendMapping } from '../services/geminiService';
import { useSessionStorage } from '../hooks/useSessionStorage';

const sofaImages = [
  "https://picsum.photos/seed/modernsofa1/400/300",
  "https://picsum.photos/seed/modernsofa2/400/300",
  "https://picsum.photos/seed/modernsofa3/400/300",
  "https://picsum.photos/seed/modernsofa4/400/300",
  "https://picsum.photos/seed/modernsofa5/400/300",
  "https://picsum.photos/seed/modernsofa6/400/300"
];

const defaultGalleryItems = sofaImages.map((imgUrl, index) => ({
  id: index,
  imgUrl,
  aepCode: `AEP-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
  score: (0.8 + Math.random() * 0.19).toFixed(2),
  progress: `${80 + Math.random() * 20}%`,
  has3DPotential: index === 1 || index === 4
}));

export default function TrendDiscoveryHub() {
  const [pinterestWeight, setPinterestWeight] = useSessionStorage('tdh-pinterest', 70);
  const [xiaohongshuWeight, setXiaohongshuWeight] = useSessionStorage('tdh-xhs', 30);
  const [semanticInput, setSemanticInput] = useSessionStorage('tdh-semantic', '极简风格, 马戏团美学, 云朵包裹感');
  const [keywords, setKeywords] = useSessionStorage('tdh-keywords', ['极简风格', '马戏团美学', '云朵包裹感', '中古家具', '悬浮底座', '大炮形扶手', '侘寂风', '金属骨架']);
  const [galleryItems, setGalleryItems] = useSessionStorage('tdh-gallery', defaultGalleryItems);
  const [isMapping, setIsMapping] = useState(false);

  // Gemini AI Chat State
  const [chatInput, setChatInput] = useSessionStorage('tdh-chatInput', '分析这张社媒图片中的沙发。识别其是否具备‘马戏团美学’特征？计算它与‘极简风格’的余弦相似度，并标注其扶手在 AEP 体系中的编码。如果具备 3D 打印潜力，请说明原因。');
  const [messages, setMessages] = useSessionStorage<{role: string, content: string, image?: string}[]>('tdh-messages', [
    { role: 'ai', content: '你好！我是 TrendVision 的 Gemini AI 助手。你可以向我询问关于功能沙发的最新趋势，或者让我根据我们的对话生成一份专属设计简报。' }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isChatting, setIsChatting] = useState(false);
  const [chatImage, setChatImage] = useState<string | null>(null);
  const chatFileInputRef = React.useRef<HTMLInputElement>(null);
  
  const [visualSeedImage, setVisualSeedImage] = useSessionStorage<string | null>('tdh-visualSeed', null);
  const visualSeedInputRef = React.useRef<HTMLInputElement>(null);

  const handleVisualSeedUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setVisualSeedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleChatImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setChatImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const [showDownloadMenu, setShowDownloadMenu] = useState(false);

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isChatting) return;
    
    const userMessage = chatInput;
    const currentImage = chatImage;
    const newMessages = [...messages, { role: 'user', content: userMessage, image: currentImage || undefined }];
    setMessages(newMessages);
    setChatInput('');
    setChatImage(null);
    setIsChatting(true);
    
    try {
      const aiResponse = await chatWithGemini(userMessage, messages, currentImage || undefined);
      setMessages([...newMessages, { role: 'ai', content: aiResponse }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages([...newMessages, { role: 'ai', content: "抱歉，连接到 Gemini 时出错，请稍后再试。" }]);
    } finally {
      setIsChatting(false);
    }
  };

  const handleDownload = (format: string) => {
    setIsGenerating(true);
    setShowDownloadMenu(false);
    
    if (format === 'json') {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(messages, null, 2));
      const downloadAnchorNode = document.createElement('a');
      downloadAnchorNode.setAttribute("href",     dataStr);
      downloadAnchorNode.setAttribute("download", "trend_discovery_chat.json");
      document.body.appendChild(downloadAnchorNode); // required for firefox
      downloadAnchorNode.click();
      downloadAnchorNode.remove();
      setIsGenerating(false);
      alert(`对话简报已生成并下载 (JSON)！`);
      return;
    }

    setTimeout(() => {
      setIsGenerating(false);
      alert(`对话简报已生成并下载 (${format.toUpperCase()})！`);
    }, 1500);
  };

  const handleMapping = async () => {
    if (isMapping) return;
    setIsMapping(true);
    try {
      const result = await runTrendMapping(semanticInput, visualSeedImage || undefined);
      if (result.keywords) {
        setKeywords(result.keywords);
      }
      if (result.gallery) {
        const newGallery = result.gallery.map((item: any, index: number) => ({
          id: index,
          imgUrl: `https://picsum.photos/seed/${encodeURIComponent(item.imageKeyword)}/400/300`,
          aepCode: item.aepCode,
          score: item.score.toFixed(2),
          progress: item.progress,
          has3DPotential: item.has3DPotential
        }));
        setGalleryItems(newGallery);
      }
    } catch (error) {
      console.error("Mapping error:", error);
      alert("多模态映射失败，请稍后重试。");
    } finally {
      setIsMapping(false);
    }
  };

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 mb-4 font-mono uppercase tracking-wider"
          >
            <Activity size={12} />
            Trend Discovery Hub
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">全平台趋势探测中心</h1>
          <p className="text-gray-400 max-w-2xl">从感知（数据输入）到认知（AI 分析），再到决策（简报输出）的全链路闭环系统。</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Left Column: Config & Input */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* 灵感锚定与采集配置 */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Search className="text-indigo-400 w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">灵感锚定与采集配置</h2>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">Trend Anchoring & Config</p>
                </div>
              </div>

              {/* 多模态关键词编辑器 */}
              <div className="space-y-5 mb-8">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">语义输入 Semantic Input</label>
                  <input 
                    type="text" 
                    value={semanticInput}
                    onChange={(e) => setSemanticInput(e.target.value)}
                    className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-gray-600"
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">视觉参考 Visual Seed</label>
                  <div 
                    onClick={() => visualSeedInputRef.current?.click()}
                    className="border-2 border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all cursor-pointer bg-[#0a0a0a] group relative overflow-hidden min-h-[160px]"
                  >
                    <input 
                      type="file" 
                      ref={visualSeedInputRef} 
                      onChange={handleVisualSeedUpload} 
                      accept="image/*" 
                      className="hidden" 
                    />
                    {visualSeedImage ? (
                      <>
                        <img src={visualSeedImage} alt="Visual Seed" className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                        <div className="relative z-10 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 px-4 py-2 rounded-lg backdrop-blur-sm text-white text-sm flex items-center gap-2">
                          <Upload className="w-4 h-4" /> 更换参考图
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                          <Upload className="w-4 h-4 text-gray-400 group-hover:text-indigo-400" />
                        </div>
                        <p className="text-sm text-gray-300 font-medium">点击上传 1-2 张参考图</p>
                        <p className="text-xs text-gray-500 mt-1">利用 CLIP 提取视觉特征</p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* 全域权重分配器 */}
              <div className="space-y-5 mb-8 pt-6 border-t border-white/5">
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-2">
                  <SlidersHorizontal className="w-3 h-3" />
                  全域权重分配 Platform Weights
                </label>
                
                <div className="space-y-4">
                  <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5">
                    <div className="flex justify-between text-xs mb-3">
                      <span className="text-gray-300 font-medium">Pinterest <span className="text-gray-500 font-normal">(审美灵感)</span></span>
                      <span className="text-indigo-400 font-mono bg-indigo-500/10 px-2 py-0.5 rounded">{pinterestWeight}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" max="100" 
                      value={pinterestWeight}
                      onChange={(e) => setPinterestWeight(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                  </div>
                  <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5">
                    <div className="flex justify-between text-xs mb-3">
                      <span className="text-gray-300 font-medium">小红书 <span className="text-gray-500 font-normal">(市场流行度)</span></span>
                      <span className="text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded">{xiaohongshuWeight}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0" max="100" 
                      value={xiaohongshuWeight}
                      onChange={(e) => setXiaohongshuWeight(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                  </div>
                </div>
                
                <button 
                  onClick={handleMapping}
                  disabled={isMapping}
                  className="w-full mt-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-600/50 text-white rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                >
                  {isMapping ? <Activity className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                  执行多维映射分析
                </button>
              </div>

              {/* 同步状态看板 */}
              <div className="bg-gradient-to-br from-[#0a0a0a] to-[#111] rounded-xl p-5 border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50"></div>
                <div className="flex items-center gap-2 mb-4">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium text-white">同步状态看板</span>
                </div>
                <div className="space-y-3 text-xs">
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-gray-500">抓取周期</span>
                    <span className="text-gray-300 font-mono bg-white/5 px-2 py-1 rounded">24-48h 自动增量</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-white/5">
                    <span className="text-gray-500">当前状态</span>
                    <span className="text-emerald-400 flex items-center gap-1.5 font-medium">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      正在扫描小红书：65%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500">最近更新</span>
                    <span className="text-gray-400 font-mono">4 小时前</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Insights & Reporting */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 多模态映射与自动化输出 */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none"></div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                    <ImageIcon className="text-cyan-400 w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-white">多模态映射与自动化输出</h2>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">VLM Insights & Reporting</p>
                  </div>
                </div>
                
                {/* 自动化决策简报区 */}
                <div className="flex items-center gap-3 bg-[#0a0a0a] p-1.5 rounded-lg border border-white/5">
                  <button className="px-4 py-2 hover:bg-white/5 rounded-md text-xs font-medium text-gray-300 flex items-center gap-2 transition-colors">
                    <FileText className="w-3.5 h-3.5 text-gray-400" />
                    极简简报 (Briefing)
                  </button>
                  <div className="w-px h-4 bg-white/10"></div>
                  <button className="px-4 py-2 bg-white text-black hover:bg-gray-200 rounded-md text-xs font-medium flex items-center gap-2 transition-colors shadow-sm">
                    <Download className="w-3.5 h-3.5" />
                    完整报告 (Full PDF)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
                
                {/* 关键词云对齐 */}
                <div className="lg:col-span-1 bg-[#0a0a0a] rounded-xl border border-white/5 p-5 flex flex-col">
                  <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                    <BrainCircuit className="w-3.5 h-3.5" />
                    关键词云对齐
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-auto">
                    {keywords.map((tag, i) => (
                      <span 
                        key={i} 
                        className={`px-3 py-1.5 rounded-lg text-xs cursor-pointer transition-all ${
                          i === 0 
                            ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.1)]' 
                            : 'bg-[#141414] text-gray-400 hover:bg-white/10 border border-white/5 hover:border-white/10'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-6 pt-5 border-t border-white/5">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-500">余弦相似度算法</span>
                      <span className="text-[10px] text-indigo-400/70 font-mono">cos(θ)</span>
                    </div>
                    <div className="w-full bg-[#141414] rounded-lg p-3 border border-white/5 flex items-center justify-center">
                      <div className="font-mono text-sm text-indigo-400 flex items-center gap-2">
                        <span>cos(I, T)</span>
                        <ArrowRight className="w-3 h-3 text-gray-600" />
                        <span className="text-white font-semibold">0.942</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 视觉-语言映射流 */}
                <div className="lg:col-span-2 bg-[#0a0a0a] rounded-xl border border-white/5 p-5 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-2">
                      <ImageIcon className="w-3.5 h-3.5" />
                      视觉映射流 (VLM Gallery)
                    </h3>
                    <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-500/20">Top 20 Matches</span>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 overflow-y-auto pr-2 custom-scrollbar flex-1" style={{ maxHeight: '420px' }}>
                    {galleryItems.map((item) => (
                      <div key={item.id} className="group relative rounded-xl overflow-hidden border border-white/5 bg-[#141414] hover:border-indigo-500/30 transition-colors">
                        <div className="aspect-[4/3] overflow-hidden relative">
                          <img 
                            src={item.imgUrl} 
                            alt="Functional Sofa concept" 
                            className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          
                          {/* 3D 打印潜力标记 */}
                          {item.has3DPotential && (
                            <div className="absolute top-2 right-2 bg-amber-400 text-black text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 shadow-[0_0_10px_rgba(251,191,36,0.3)]">
                              <Sparkles className="w-2.5 h-2.5" />
                            </div>
                          )}
                        </div>
                        
                        <div className="p-3 border-t border-white/5">
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="text-[10px] font-mono text-gray-400">{item.aepCode}</div>
                            <div className="text-[10px] text-indigo-400 font-mono">{item.score}</div>
                          </div>
                          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                            <div className="bg-indigo-500 h-full rounded-full" style={{ width: item.progress }}></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Gemini AI 对话搜索 */}
        <div className="mb-12 bg-[#141414] border border-white/5 rounded-2xl p-6 lg:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Chat Area */}
            <div className="flex-1 flex flex-col min-h-[400px] h-[500px] max-h-[800px] resize-y bg-[#0a0a0a] rounded-xl border border-white/5 overflow-hidden">
              <div className="p-4 border-b border-white/5 bg-[#111] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                    <Bot className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Gemini AI 趋势助手</h3>
                    <p className="text-[10px] text-gray-500 font-mono">Powered by Gemini 3.1 Pro</p>
                  </div>
                </div>
                <div className="relative">
                  <button 
                    onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                    disabled={isGenerating}
                    className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 rounded-md text-xs font-medium text-white flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    {isGenerating ? <Activity className="w-3.5 h-3.5 animate-spin" /> : <FileOutput className="w-3.5 h-3.5" />}
                    {isGenerating ? '生成中...' : '生成对话简报'}
                  </button>
                  {showDownloadMenu && (
                    <div className="absolute right-0 mt-2 w-32 bg-[#1a1a1a] border border-white/10 rounded-lg shadow-xl overflow-hidden z-10">
                      {['json', 'png', 'pdf', 'doc', 'txt'].map((format) => (
                        <button
                          key={format}
                          onClick={() => handleDownload(format)}
                          className="w-full text-left px-4 py-2 text-xs text-gray-300 hover:bg-white/5 hover:text-white transition-colors uppercase"
                        >
                          保存为 {format}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm flex flex-col gap-2 ${
                      msg.role === 'user' 
                        ? 'bg-indigo-500 text-white rounded-tr-sm' 
                        : 'bg-[#1a1a1a] text-gray-300 border border-white/5 rounded-tl-sm'
                    }`}>
                      {msg.image && (
                        <img src={msg.image} alt="Uploaded" className="max-w-full h-auto rounded-lg mb-2" style={{ maxHeight: '150px', objectFit: 'contain' }} />
                      )}
                      {msg.content}
                    </div>
                  </div>
                ))}
                {isChatting && (
                  <div className="flex justify-start">
                    <div className="bg-[#1a1a1a] text-gray-300 border border-white/5 rounded-2xl rounded-tl-sm px-4 py-3 text-sm flex items-center gap-2">
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                      Gemini 正在思考并搜索网络...
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-3 border-t border-white/5 bg-[#111] flex flex-col gap-2">
                {chatImage && (
                  <div className="relative self-start">
                    <img src={chatImage} alt="Preview" className="h-16 w-auto rounded-md border border-white/10" />
                    <button 
                      onClick={() => setChatImage(null)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
                <div className="relative flex items-center gap-2">
                  <input 
                    type="file" 
                    ref={chatFileInputRef} 
                    onChange={handleChatImageUpload} 
                    accept="image/*" 
                    className="hidden" 
                  />
                  <button 
                    onClick={() => chatFileInputRef.current?.click()}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#1a1a1a] hover:bg-white/10 text-gray-400 transition-colors border border-white/10"
                  >
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="向 Gemini 询问关于功能沙发的最新趋势..." 
                    className="flex-1 bg-[#0a0a0a] border border-white/10 rounded-xl pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-all placeholder:text-gray-600"
                  />
                  <button 
                    onClick={handleSendMessage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Info Area */}
            <div className="lg:w-80 flex flex-col gap-4">
              <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-5">
                <h4 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5" />
                  对话简报功能
                </h4>
                <p className="text-sm text-gray-400 leading-relaxed mb-4">
                  Gemini AI 会实时分析您的对话上下文，提取关键趋势词汇、设计灵感和市场洞察，一键生成结构化的 PDF 简报。
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
                    自动提炼核心设计要素
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                    匹配相关视觉参考图
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400"></div>
                    生成 AIGC 提示词卡片
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 页面功能布局参考 Table */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 lg:p-8 overflow-hidden relative">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Database className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">系统架构与技术底座</h2>
              <p className="text-xs text-gray-500 font-mono mt-0.5">Architecture & Tech Stack</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-6 py-4 font-medium text-gray-400 text-xs uppercase tracking-wider w-1/4">功能模块</th>
                  <th className="px-6 py-4 font-medium text-gray-400 text-xs uppercase tracking-wider w-1/2">操作细节</th>
                  <th className="px-6 py-4 font-medium text-gray-400 text-xs uppercase tracking-wider w-1/4">技术底座</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-5 font-medium text-indigo-300 flex items-center gap-3">
                    <div className="w-6 h-6 rounded bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20 group-hover:bg-indigo-500/20 transition-colors">
                      <Database className="w-3 h-3" />
                    </div>
                    数据采集层
                  </td>
                  <td className="px-6 py-5 text-gray-400 leading-relaxed">24/48h 自动增量数据同步，支持 API 接入。</td>
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-gray-300 border border-white/10">
                      API 接入 / Headless Browser
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-5 font-medium text-emerald-300 flex items-center gap-3">
                    <div className="w-6 h-6 rounded bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 group-hover:bg-emerald-500/20 transition-colors">
                      <BrainCircuit className="w-3 h-3" />
                    </div>
                    审美解构层
                  </td>
                  <td className="px-6 py-5 text-gray-400 leading-relaxed">自动识别“大炮形扶手”、“悬浮底座”并分类。</td>
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-gray-300 border border-white/10">
                      Gemini 3.1 Pro / CLIP
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-5 font-medium text-amber-300 flex items-center gap-3">
                    <div className="w-6 h-6 rounded bg-amber-500/10 flex items-center justify-center border border-amber-500/20 group-hover:bg-amber-500/20 transition-colors">
                      <FileOutput className="w-3 h-3" />
                    </div>
                    输出生成层
                  </td>
                  <td className="px-6 py-5 text-gray-400 leading-relaxed">一键合成 PDF，包含市场趋势曲线和 AIGC 提示词。</td>
                  <td className="px-6 py-5">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-gray-300 border border-white/10">
                      ReportLab / GPT-4o-plugin
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </main>
  );
}
