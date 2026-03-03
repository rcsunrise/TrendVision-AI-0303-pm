import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Database, Search, Download, Printer, Share2, 
  TrendingUp, Hash, Layers, Cpu, Zap, Eye, 
  MessageSquare, Heart, Bookmark, Loader2, Copy, Check,
  ArrowUpRight
} from 'lucide-react';
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  ResponsiveContainer, Tooltip 
} from 'recharts';
import { getAestheticCombinations, generateAIGCPrompt } from '../services/geminiService';
import { useSessionStorage } from '../hooks/useSessionStorage';

const ugcPosts = [
  {
    id: 1,
    platform: '小红书',
    image: 'https://picsum.photos/seed/sofa1/400/300',
    title: '被问爆的客厅！这款面包沙发太绝了🍞',
    stats: { likes: '12.5k', saves: '8.2k', comments: '342' },
    tags: ['慵懒感', '面包造型', '落地式'],
    aepMatch: '大炮形扶手 + 落地底座'
  },
  {
    id: 2,
    platform: 'Pinterest',
    image: 'https://picsum.photos/seed/livingroom/400/300',
    title: 'Minimalist Italian Living Room Inspiration',
    stats: { likes: '45.1k', saves: '12k', comments: '128' },
    tags: ['极简意式', '悬浮感', '科技布'],
    aepMatch: '超薄平直扶手 + 悬浮金属底座'
  },
  {
    id: 3,
    platform: 'Instagram',
    image: 'https://picsum.photos/seed/vintage/400/300',
    title: 'Vintage Nanyang Style is making a comeback 🌿',
    stats: { likes: '8.9k', saves: '2.1k', comments: '456' },
    tags: ['复古南洋', '藤编元素', '实木'],
    aepMatch: '枕头位扶手 + 实木落地底座'
  },
  {
    id: 4,
    platform: '小红书',
    image: 'https://picsum.photos/seed/cloudsofa/400/300',
    title: '宅家必备！云朵般的坐感体验☁️',
    stats: { likes: '34.2k', saves: '15k', comments: '890' },
    tags: ['云朵坐感', '模块化', '雪尼尔'],
    aepMatch: '无扶手模块 + 隐藏式支架'
  }
];

const radarDataMap: Record<string, any[]> = {
  '大炮形扶手': [
    { subject: '小红书热度', A: 95, fullMark: 100 },
    { subject: 'Pinterest热度', A: 60, fullMark: 100 },
    { subject: '创新度', A: 85, fullMark: 100 },
    { subject: '实操性', A: 70, fullMark: 100 },
    { subject: '市场接受度', A: 90, fullMark: 100 },
  ],
  '超薄平直扶手': [
    { subject: '小红书热度', A: 75, fullMark: 100 },
    { subject: 'Pinterest热度', A: 95, fullMark: 100 },
    { subject: '创新度', A: 65, fullMark: 100 },
    { subject: '实操性', A: 90, fullMark: 100 },
    { subject: '市场接受度', A: 80, fullMark: 100 },
  ],
  '枕头位扶手': [
    { subject: '小红书热度', A: 85, fullMark: 100 },
    { subject: 'Pinterest热度', A: 70, fullMark: 100 },
    { subject: '创新度', A: 50, fullMark: 100 },
    { subject: '实操性', A: 95, fullMark: 100 },
    { subject: '市场接受度', A: 85, fullMark: 100 },
  ]
};

export default function AestheticDataLab() {
  const navigate = useNavigate();
  const [selectedFeature, setSelectedFeature] = useSessionStorage('adl-selectedFeature', '大炮形扶手');
  const [searchQuery, setSearchQuery] = useSessionStorage('adl-searchQuery', '');
  const [combinations, setCombinations] = useSessionStorage('adl-combinations', [
    { name: '意式极简 + 大炮形扶手 + 悬浮底座', score: 98 },
    { name: '现代意式 + 超薄平直扶手 + 隐藏支架', score: 92 },
    { name: '复古南洋 + 枕头位扶手 + 实木落地', score: 85 }
  ]);
  const [isSearching, setIsSearching] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useSessionStorage<string | null>('adl-generatedPrompt', null);
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = generatedPrompt || "A high-end modern Italian sofa, featuring cannon-shaped armrests (大炮形扶手) and a floating metal base (悬浮金属底座). Upholstered in premium chenille fabric (粗纺雪尼尔) in warm off-white color (米白色). Placed in a minimalist living room with soft natural lighting, photorealistic, 8k resolution, architectural digest style --ar 16:9 --v 6.0";
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSyncAndNavigate = () => {
    const promptToSync = generatedPrompt || "A high-end modern Italian sofa, featuring cannon-shaped armrests (大炮形扶手) and a floating metal base (悬浮金属底座). Upholstered in premium chenille fabric (粗纺雪尼尔) in warm off-white color (米白色). Placed in a minimalist living room with soft natural lighting, photorealistic, 8k resolution, architectural digest style --ar 16:9 --v 6.0";
    sessionStorage.setItem('gda-inputText', promptToSync);
    navigate('/generative-assistant');
  };

  const handleGeneratePrompt = async () => {
    setIsGeneratingPrompt(true);
    try {
      const features = ['意式极简', selectedFeature, '悬浮底座', '粗纺雪尼尔'];
      const prompt = await generateAIGCPrompt(features);
      setGeneratedPrompt(prompt);
    } catch (error) {
      console.error("Prompt generation error:", error);
    } finally {
      setIsGeneratingPrompt(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        try {
          const results = await getAestheticCombinations(searchQuery);
          if (results && results.length > 0) {
            setCombinations(results);
          }
        } catch (error) {
          console.error("Search error:", error);
        } finally {
          setIsSearching(false);
        }
      }
    }, 1000);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  return (
    <main className="pt-24 pb-16 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-4">
          <Database className="w-3.5 h-3.5" />
          AEP AESTHETIC DATA LAB
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-4">AEP 数字化审美特征库</h1>
        <p className="text-gray-400 max-w-2xl text-sm leading-relaxed">
          将全域社交媒体的模糊审美趋势，转化为可计算、可组合的 AEP 结构特征。通过跨平台数据融合与 VLM 视觉语言模型，定义下一代功能沙发的爆款基因。
        </p>
      </div>

      {/* Part 1: UGC 全域审美挖掘与逻辑锚定 */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center border border-pink-500/20">
            <Hash className="text-pink-400 w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">UGC 全域审美挖掘与逻辑锚定</h2>
            <p className="text-sm text-gray-500 font-mono mt-1">Multi-Platform Fusion & Aesthetic Clustering</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ugcPosts.map((post) => (
            <motion.div 
              key={post.id}
              whileHover={{ y: -5 }}
              className="bg-[#141414] border border-white/5 rounded-2xl overflow-hidden group"
            >
              <div className="h-40 overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] text-white font-medium border border-white/10">
                  {post.platform}
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-sm font-medium text-white mb-3 line-clamp-2 leading-snug">
                  {post.title}
                </h3>
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><Heart className="w-3 h-3" /> {post.stats.likes}</span>
                  <span className="flex items-center gap-1"><Bookmark className="w-3 h-3" /> {post.stats.saves}</span>
                  <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {post.stats.comments}</span>
                </div>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {post.tags.map((tag, i) => (
                      <span key={i} className="px-2 py-1 rounded bg-white/5 text-gray-300 text-[10px] border border-white/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="pt-3 border-t border-white/5">
                    <div className="text-[10px] text-pink-400 font-mono mb-1 flex items-center gap-1">
                      <Zap className="w-3 h-3" /> VLM 关联特征
                    </div>
                    <div className="text-xs text-white font-medium">{post.aepMatch}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Part 2: AEP 多维特征编码与库管理 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
        <div className="lg:col-span-2 bg-[#141414] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
              <Layers className="text-indigo-400 w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">AEP 多维特征编码与库管理</h2>
              <p className="text-sm text-gray-500 font-mono mt-1">AEP 3-Level Encoding System</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Level 1 */}
            <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4">
              <div className="text-[10px] text-gray-500 font-mono mb-2">L1: 风格锚定 (Style)</div>
              <div className="space-y-2">
                {['现代意式', '意式极简', '复古南洋'].map(style => (
                  <div key={style} className="px-3 py-2 rounded-lg bg-white/5 text-sm text-gray-300 border border-white/5 hover:border-indigo-500/30 transition-colors cursor-pointer">
                    {style}
                  </div>
                ))}
              </div>
            </div>
            {/* Level 2 */}
            <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4">
              <div className="text-[10px] text-gray-500 font-mono mb-2">L2: 核心部件 (Structure)</div>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-gray-400 mb-2">扶手 (Armrest)</div>
                  <div className="flex flex-wrap gap-2">
                    {['大炮形扶手', '超薄平直扶手', '枕头位扶手'].map(arm => (
                      <button 
                        key={arm}
                        onClick={() => setSelectedFeature(arm)}
                        className={`px-2.5 py-1.5 rounded-md text-xs border transition-colors ${
                          selectedFeature === arm 
                            ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-300' 
                            : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'
                        }`}
                      >
                        {arm}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-2">底座 (Base)</div>
                  <div className="flex flex-wrap gap-2">
                    {['悬浮金属', '实木落地', '隐藏式支架'].map(base => (
                      <div key={base} className="px-2.5 py-1.5 rounded-md text-xs bg-white/5 border border-white/5 text-gray-400">
                        {base}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Level 3 */}
            <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-4">
              <div className="text-[10px] text-gray-500 font-mono mb-2">L3: 工艺材质 (Details)</div>
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-gray-400 mb-2">材质 (Material)</div>
                  <div className="flex flex-wrap gap-2">
                    {['粗纺雪尼尔', '纳帕皮', '科技布'].map(mat => (
                      <div key={mat} className="px-2.5 py-1.5 rounded-md text-xs bg-white/5 border border-white/5 text-gray-400">
                        {mat}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-400 mb-2">配色 (Color)</div>
                  <div className="flex flex-wrap gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#E8E3D9] border border-white/10" title="米白色"></div>
                    <div className="w-6 h-6 rounded-full bg-[#8B7355] border border-white/10" title="焦糖色"></div>
                    <div className="w-6 h-6 rounded-full bg-[#4A5D4E] border border-white/10" title="森绿色"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-white">审美特征雷达图</h3>
            <div className="px-2 py-1 rounded bg-indigo-500/10 text-indigo-400 text-[10px] font-mono border border-indigo-500/20">
              AEP Radar
            </div>
          </div>
          <p className="text-xs text-gray-500 mb-6">当前选中: <span className="text-indigo-400 font-medium">{selectedFeature}</span></p>
          
          <div className="flex-1 min-h-[250px] w-full relative" style={{ minWidth: 0, minHeight: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarDataMap[selectedFeature]}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar
                  name={selectedFeature}
                  dataKey="A"
                  stroke="#818cf8"
                  fill="#818cf8"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#818cf8' }}
                />
              </RadarChart>
            </ResponsiveContainer>
            
            {radarDataMap[selectedFeature].find(d => d.subject === '创新度')?.A > 80 && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 right-0 bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 text-center backdrop-blur-sm"
              >
                <div className="flex items-center justify-center gap-1.5 text-indigo-300 text-xs font-medium mb-1">
                  <TrendingUp className="w-3.5 h-3.5" /> 高创新度预警
                </div>
                <div className="text-[10px] text-gray-400">
                  该特征在 Pinterest 表现优异，建议作为下一季主打研发方向。
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Part 3: 特征库管理与 AIGC 转化 */}
      <div className="bg-[#141414] border border-white/5 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <Cpu className="text-emerald-400 w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">特征库管理与 AIGC 转化</h2>
              <p className="text-sm text-gray-500 font-mono mt-1">Library & Prompt Engine</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm text-white transition-colors">
              <Download className="w-4 h-4" /> 导出 AEP 设计简报 PDF
            </button>
            <button 
              onClick={handleSyncAndNavigate}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-sm text-white transition-colors shadow-lg shadow-indigo-500/20"
            >
              <Zap className="w-4 h-4" /> 同步至生成式助手
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Search & Results */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input 
                type="text" 
                placeholder="输入设计意图，例如：研发下一代革命性扶手..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
              />
            </div>

            <div className="bg-[#0a0a0a] border border-white/5 rounded-xl p-5 relative">
              <div className="text-xs text-gray-500 font-mono mb-4">Top 3 核心组合建议 (Gemini 3.1 Pro)</div>
              {isSearching ? (
                <div className="flex flex-col items-center justify-center py-6 gap-3">
                  <Loader2 className="w-6 h-6 text-indigo-400 animate-spin" />
                  <span className="text-xs text-gray-500 font-mono">Searching combinations...</span>
                </div>
              ) : (
                <div className="space-y-3">
                  {combinations.map((combo, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 transition-colors cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs font-bold">
                          {idx + 1}
                        </div>
                        <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{combo.name}</span>
                      </div>
                      <div className="text-xs text-emerald-400 font-mono">Match: {combo.score}%</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Prompt Engine */}
          <div className="lg:col-span-7 bg-[#0a0a0a] border border-white/5 rounded-xl p-5 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs text-gray-500 font-mono">AIGC 标准化指令卡 (Prompt Card)</div>
              <div className="flex gap-2">
                <button 
                  onClick={handleGeneratePrompt}
                  disabled={isGeneratingPrompt}
                  className="px-3 py-1.5 rounded bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-xs text-white transition-colors flex items-center gap-1.5"
                >
                  {isGeneratingPrompt ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Zap className="w-3.5 h-3.5" />}
                  {isGeneratingPrompt ? '生成中...' : '生成 V6 指令'}
                </button>
              </div>
            </div>
            
            <div className="flex-1 bg-[#141414] border border-white/5 rounded-lg p-5 font-mono text-sm text-gray-300 leading-relaxed relative group min-h-[140px] flex flex-col">
              <div className="flex-1">
                {isGeneratingPrompt ? (
                  <div className="flex items-center justify-center h-full text-indigo-400">
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Generating Midjourney Prompt...
                  </div>
                ) : generatedPrompt ? (
                  <p className="pr-8">{generatedPrompt}</p>
                ) : (
                  <p className="pr-8">
                    <span className="text-indigo-400">/imagine prompt:</span> A high-end modern Italian sofa, featuring <span className="text-emerald-400">cannon-shaped armrests (大炮形扶手)</span> and a <span className="text-emerald-400">floating metal base (悬浮金属底座)</span>. Upholstered in premium <span className="text-pink-400">chenille fabric (粗纺雪尼尔)</span> in <span className="text-pink-400">warm off-white color (米白色)</span>. Placed in a minimalist living room with soft natural lighting, photorealistic, 8k resolution, architectural digest style --ar 16:9 --v 6.0
                  </p>
                )}
              </div>
              
              <button 
                onClick={handleCopy}
                className="absolute top-4 right-4 p-2 rounded-md bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-white/5"
                title="复制提示词"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>

              <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-end">
                <button 
                  onClick={handleSyncAndNavigate}
                  className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1.5 text-xs font-sans group/link"
                >
                  前往生成式助手进行渲染
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500">
              <span>* 指令已包含 L1-L3 完整 AEP 编码特征</span>
              <div className="flex items-center gap-3">
                <button className="text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                  <Share2 className="w-3 h-3" /> 分享
                </button>
                <button className="text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1">
                  <Eye className="w-3 h-3" /> 预览渲染效果
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}
