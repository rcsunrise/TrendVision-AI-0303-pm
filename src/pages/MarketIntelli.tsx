import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Radar, 
  TrendingUp, 
  MessageSquare, 
  Zap, 
  Target, 
  BarChart2, 
  Search,
  AlertCircle,
  Lightbulb,
  Copy,
  CheckCircle2,
  ArrowUpDown,
  Filter,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  MoreHorizontal,
  RefreshCw,
  Settings,
  X,
  Save
} from 'lucide-react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, ScatterChart, Scatter, ZAxis, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RadarArea
} from 'recharts';
import { fetchMarketRadarData } from '../services/geminiService';

// Initial Mock Data
const initialMarketShareData = [
  { month: 'Jan', name1: 15, name2: 10, name3: 25 },
  { month: 'Feb', name1: 18, name2: 12, name3: 26 },
  { month: 'Mar', name1: 22, name2: 15, name3: 25 },
  { month: 'Apr', name1: 28, name2: 18, name3: 24 },
  { month: 'May', name1: 35, name2: 20, name3: 23 },
  { month: 'Jun', name1: 42, name2: 25, name3: 22 },
];

const initialTop3Names = ['竞品A-云感沙发', '竞品B-零重力舱', '敏华-头等舱'];

const initialSellingPoints = ['超深座深', '高频无线充', '生态皮材料', '云端坐感', '零靠墙设计', '一体式脚托'];

const priceClusteringData = [
  { price: 2999, sales: 5000, name: '入门款A', category: '低端' },
  { price: 3599, sales: 4500, name: '入门款B', category: '低端' },
  { price: 5999, sales: 8000, name: '竞品A-云感沙发', category: '中端爆款' },
  { price: 6599, sales: 6000, name: '敏华-标准款', category: '中端' },
  { price: 8999, sales: 3000, name: '竞品B-零重力舱', category: '高端' },
  { price: 12999, sales: 1500, name: '敏华-旗舰款', category: '高端' },
];

const initialSentimentData = [
  { feature: '坐感舒适度', positive: 85, negative: 15 },
  { feature: '面料透气性', positive: 40, negative: 60 },
  { feature: '组装便捷度', positive: 30, negative: 70 },
  { feature: '智能交互', positive: 65, negative: 35 },
  { feature: '外观颜值', positive: 90, negative: 10 },
];

const styleAdaptationData = [
  { style: '现代轻奢', match: 95 },
  { style: '法式简约', match: 85 },
  { style: '奶油风', match: 90 },
  { style: '意式极简', match: 70 },
  { style: '新中式', match: 40 },
  { style: '工业风', match: 30 },
];

const trendPredictionData = [
  { week: 'W1', '集成式健康追踪沙发': 100, '传统电动沙发': 800 },
  { week: 'W2', '集成式健康追踪沙发': 150, '传统电动沙发': 790 },
  { week: 'W3', '集成式健康追踪沙发': 250, '传统电动沙发': 780 },
  { week: 'W4', '集成式健康追踪沙发': 400, '传统电动沙发': 770 },
  { week: 'W5', '集成式健康追踪沙发': 650, '传统电动沙发': 760 },
  { week: 'W6', '集成式健康追踪沙发': 1000, '传统电动沙发': 750 },
];

const initialKeywordData = [
  { 
    id: 1, 
    keyword: '零重力 (Zero Gravity)', 
    searchVolume: 12500, 
    growth: '+45%', 
    topCompetitor: '竞品B-零重力舱', 
    sentiment: 88, 
    difficulty: 75 
  },
  { 
    id: 2, 
    keyword: '猫抓布 (Cat Scratch Fabric)', 
    searchVolume: 8900, 
    growth: '+32%', 
    topCompetitor: '敏华-头等舱', 
    sentiment: 92, 
    difficulty: 60 
  },
  { 
    id: 3, 
    keyword: '语音控制 (Voice Control)', 
    searchVolume: 6500, 
    growth: '+15%', 
    topCompetitor: '竞品B-零重力舱', 
    sentiment: 65, 
    difficulty: 85 
  },
  { 
    id: 4, 
    keyword: '零靠墙 (Zero Wall)', 
    searchVolume: 15000, 
    growth: '+28%', 
    topCompetitor: '竞品A-云感沙发', 
    sentiment: 90, 
    difficulty: 70 
  },
  { 
    id: 5, 
    keyword: '大炮扶手 (Cannon Armrest)', 
    searchVolume: 4200, 
    growth: '+12%', 
    topCompetitor: '敏华-旗舰款', 
    sentiment: 85, 
    difficulty: 50 
  },
  { 
    id: 6, 
    keyword: '透气生态皮 (Breathable Eco-Leather)', 
    searchVolume: 7800, 
    growth: '+55%', 
    topCompetitor: '竞品A-云感沙发', 
    sentiment: 70, 
    difficulty: 65 
  },
];

export default function MarketIntelli() {
  const navigate = useNavigate();
  const [isGeneratingPrompt, setIsGeneratingPrompt] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copied, setCopied] = useState(false);
  
  // Dynamic Data State
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [marketShareData, setMarketShareData] = useState(initialMarketShareData);
  const [top3Names, setTop3Names] = useState(initialTop3Names);
  const [sellingPoints, setSellingPoints] = useState(initialSellingPoints);
  const [sentimentData, setSentimentData] = useState(initialSentimentData);
  const [keywordData, setKeywordData] = useState(initialKeywordData);

  // Config Modal State
  const [showConfigModal, setShowConfigModal] = useState(false);
  const [dataSources, setDataSources] = useState({
    tmall: true,
    jd: true,
    amazon: false,
    tiktok: false
  });
  const [apiKeys, setApiKeys] = useState({
    tmall: '',
    jd: '',
    amazon: '',
    tiktok: ''
  });

  const handleSaveConfig = () => {
    // In a real app, this would save to backend or local storage
    setShowConfigModal(false);
  };

  const toggleDataSource = (source: keyof typeof dataSources) => {
    setDataSources(prev => ({
      ...prev,
      [source]: !prev[source]
    }));
  };

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    try {
      const data = await fetchMarketRadarData("智能功能沙发");
      if (data.marketShareData && data.marketShareData.length > 0) {
        setMarketShareData(data.marketShareData);
        setTop3Names(data.top3Names);
        setSellingPoints(data.sellingPoints);
        setSentimentData(data.sentimentData);
        if (data.keywordData) {
          setKeywordData(data.keywordData);
        }
      }
    } catch (error) {
      console.error("Failed to refresh market data:", error);
    } finally {
      setIsRefreshing(false);
    }
  };
  
  // Filter and Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: keyof typeof keywordData[0], direction: 'asc' | 'desc' } | null>({
    key: 'searchVolume',
    direction: 'desc'
  });

  const handleSort = (key: keyof typeof keywordData[0]) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredAndSortedKeywords = keywordData
    .filter(k => k.keyword.toLowerCase().includes(searchQuery.toLowerCase()) || k.topCompetitor.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (!sortConfig) return 0;
      const { key, direction } = sortConfig;
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });

  const handleGeneratePrompt = () => {
    setIsGeneratingPrompt(true);
    // Simulate API call
    setTimeout(() => {
      setGeneratedPrompt("/imagine prompt: 弧形一体化设计, 解决透气性问题的网孔真皮, 敏华专利大炮形电动扶手, 莫兰迪色调, 45度角三视图, 8k resolution, photorealistic --ar 16:9 --v 6.0");
      setIsGeneratingPrompt(false);
    }, 1500);
  };

  const handleCopy = () => {
    if (generatedPrompt) {
      navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSyncToAssistant = () => {
    if (generatedPrompt) {
      sessionStorage.setItem('gda-inputText', generatedPrompt);
      navigate('/generative-assistant');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pt-24 pb-16 min-h-screen"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-orange-500 flex items-center justify-center">
                <Radar className="text-white w-5 h-5" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">MarketIntelli AI 竞品雷达系统</h1>
            </div>
            <p className="text-gray-400 max-w-3xl leading-relaxed">
              通过自动化手段监控竞争对手的“爆品”动态，并将其转化为可量化的开发决策。实时追踪市场份额、提取核心卖点、挖掘用户痛点，并自动生成对抗性产品开发建议与 AIGC 设计指令。
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowConfigModal(true)}
              className="shrink-0 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-white transition-colors flex items-center gap-2"
            >
              <Settings className="w-4 h-4 text-gray-400" />
              数据源配置
            </button>
            <button
              onClick={handleRefreshData}
              disabled={isRefreshing}
              className="shrink-0 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-white transition-colors flex items-center gap-2 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-rose-400' : 'text-gray-400'}`} />
              {isRefreshing ? '正在全网扫描...' : '实时全网扫描 (Google Search)'}
            </button>
          </div>
        </div>

        {/* Config Modal */}
        {showConfigModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-lg shadow-2xl">
              <div className="flex items-center justify-between p-6 border-b border-white/5">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <Settings className="w-5 h-5 text-indigo-400" />
                  数据源配置 (Data Source Configuration)
                </h3>
                <button 
                  onClick={() => setShowConfigModal(false)}
                  className="p-2 rounded-lg hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-3">选择启用的电商平台数据源</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'tmall', label: '天猫 (Tmall)', icon: '🐱' },
                      { id: 'jd', label: '京东 (JD)', icon: '🐶' },
                      { id: 'amazon', label: '亚马逊 (Amazon)', icon: '📦' },
                      { id: 'tiktok', label: '抖音电商 (TikTok)', icon: '🎵' }
                    ].map((source) => (
                      <div 
                        key={source.id}
                        onClick={() => toggleDataSource(source.id as keyof typeof dataSources)}
                        className={`
                          cursor-pointer p-3 rounded-xl border transition-all flex items-center gap-3
                          ${dataSources[source.id as keyof typeof dataSources] 
                            ? 'bg-indigo-500/10 border-indigo-500/50 text-indigo-200' 
                            : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}
                        `}
                      >
                        <span className="text-lg">{source.icon}</span>
                        <span className="text-sm font-medium">{source.label}</span>
                        {dataSources[source.id as keyof typeof dataSources] && (
                          <CheckCircle2 className="w-4 h-4 ml-auto text-indigo-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-gray-300 mb-3">API 密钥配置 (Optional)</h4>
                  <div className="space-y-3">
                    {Object.entries(dataSources).filter(([_, enabled]) => enabled).map(([key]) => (
                      <div key={key} className="space-y-1">
                        <label className="text-xs text-gray-500 uppercase">{key} API Key</label>
                        <input 
                          type="password" 
                          placeholder={`Enter ${key} API Key...`}
                          value={apiKeys[key as keyof typeof apiKeys]}
                          onChange={(e) => setApiKeys(prev => ({ ...prev, [key]: e.target.value }))}
                          className="w-full px-3 py-2 rounded-lg bg-black/20 border border-white/10 text-sm focus:outline-none focus:border-indigo-500/50 transition-colors"
                        />
                      </div>
                    ))}
                    {Object.values(dataSources).every(v => !v) && (
                      <p className="text-xs text-gray-500 italic">请先选择至少一个数据源以配置 API 密钥。</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-white/5 flex justify-end gap-3">
                <button 
                  onClick={() => setShowConfigModal(false)}
                  className="px-4 py-2 rounded-lg hover:bg-white/5 text-sm font-medium text-gray-400 transition-colors"
                >
                  取消
                </button>
                <button 
                  onClick={handleSaveConfig}
                  className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-sm font-medium text-white transition-colors flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  保存配置
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* 1. 爆品画像扫描 */}
          <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-5 h-5 text-rose-400" />
              <h2 className="text-lg font-semibold">1. 爆品画像扫描 (Market Share & Selling Points)</h2>
            </div>
            
            <div className="space-y-6 flex-1">
              {/* Market Share */}
              <div>
                <h3 className="text-sm text-gray-400 mb-3 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4" /> 核心爆品市占率波动 (Top 3)
                </h3>
                <div className="h-48 w-full bg-[#141414] rounded-xl p-4 border border-white/5" style={{ minWidth: 0, minHeight: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={marketShareData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis dataKey="month" stroke="#666" tick={{fontSize: 12}} />
                      <YAxis stroke="#666" tick={{fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                        itemStyle={{ fontSize: '12px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line type="monotone" dataKey="name1" name={top3Names[0] || "Product 1"} stroke="#f43f5e" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="name2" name={top3Names[1] || "Product 2"} stroke="#8b5cf6" strokeWidth={2} dot={false} />
                      <Line type="monotone" dataKey="name3" name={top3Names[2] || "Product 3"} stroke="#10b981" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Selling Points */}
              <div>
                <h3 className="text-sm text-gray-400 mb-3">NLP 提取竞品核心卖点</h3>
                <div className="flex flex-wrap gap-2">
                  {sellingPoints.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price Clustering */}
              <div>
                <h3 className="text-sm text-gray-400 mb-3">动态价格聚类分析 (Dynamic Price Clustering)</h3>
                <div className="h-40 w-full bg-[#141414] rounded-xl p-4 border border-white/5" style={{ minWidth: 0, minHeight: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                      <XAxis type="number" dataKey="price" name="价格" unit="¥" stroke="#666" tick={{fontSize: 12}} domain={['dataMin - 1000', 'dataMax + 1000']} />
                      <YAxis type="number" dataKey="sales" name="销量" stroke="#666" tick={{fontSize: 12}} />
                      <ZAxis type="category" dataKey="name" name="产品" />
                      <Tooltip 
                        cursor={{ strokeDasharray: '3 3' }}
                        contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                        itemStyle={{ fontSize: '12px' }}
                      />
                      <Scatter name="Products" data={priceClusteringData} fill="#f43f5e" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  * 竞品A在 ¥5999 区间形成销量垄断，建议敏华在此价格带布局具备差异化参数（如更优材质）的新品。
                </p>
              </div>
            </div>
          </div>

          {/* 2. 竞品关键词数据 (NEW SECTION) */}
          <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-amber-400" />
                <h2 className="text-lg font-semibold">2. 竞品关键词数据 (Competitor Keyword Data)</h2>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  type="text" 
                  placeholder="搜索关键词或竞品..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-1.5 rounded-lg bg-[#141414] border border-white/10 text-xs text-gray-300 focus:outline-none focus:border-amber-500/50 transition-colors w-48"
                />
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="pb-3 text-[11px] font-medium text-gray-500 uppercase tracking-wider">关键词 (Keyword)</th>
                    <th className="pb-3 text-[11px] font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300 transition-colors" onClick={() => handleSort('searchVolume')}>
                      <div className="flex items-center gap-1">
                        搜索热度 {sortConfig?.key === 'searchVolume' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="pb-3 text-[11px] font-medium text-gray-500 uppercase tracking-wider">Top 竞品</th>
                    <th className="pb-3 text-[11px] font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300 transition-colors" onClick={() => handleSort('sentiment')}>
                      <div className="flex items-center gap-1">
                        满意度 {sortConfig?.key === 'sentiment' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                      </div>
                    </th>
                    <th className="pb-3 text-[11px] font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-300 transition-colors" onClick={() => handleSort('difficulty')}>
                      <div className="flex items-center gap-1">
                        竞争难度 {sortConfig?.key === 'difficulty' && (sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />)}
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {filteredAndSortedKeywords.map((item) => (
                    <tr key={item.id} className="group hover:bg-white/[0.02] transition-colors">
                      <td className="py-4">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-gray-200">{item.keyword}</span>
                          <span className="text-[10px] text-emerald-400">{item.growth} 增长</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden max-w-[60px]">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.min(item.searchVolume / 200, 100)}%` }} />
                          </div>
                          <span className="text-xs text-gray-400">{item.searchVolume.toLocaleString()}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="text-xs text-gray-400">{item.topCompetitor}</span>
                      </td>
                      <td className="py-4">
                        <span className={`text-xs font-mono ${item.sentiment > 80 ? 'text-emerald-400' : 'text-gray-400'}`}>
                          {item.sentiment}%
                        </span>
                      </td>
                      <td className="py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          item.difficulty > 70 ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                          item.difficulty > 40 ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                          'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        }`}>
                          {item.difficulty > 70 ? 'High' : item.difficulty > 40 ? 'Medium' : 'Low'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredAndSortedKeywords.length === 0 && (
                <div className="py-12 text-center text-gray-500 text-sm">
                  未找到匹配的关键词数据
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* 3. 用户满意度与痛点挖掘 */}
          <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <MessageSquare className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-semibold">3. 用户满意度与痛点挖掘 (Sentiment Analysis)</h2>
            </div>

            <div className="space-y-6 flex-1">
              {/* Sentiment Analysis */}
              <div>
                <h3 className="text-sm text-gray-400 mb-3">{top3Names[0] || "竞品"} 评论情感分析 (痛点识别)</h3>
                <div className="h-48 w-full bg-[#141414] rounded-xl p-4 border border-white/5" style={{ minWidth: 0, minHeight: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sentimentData} layout="vertical" margin={{ top: 0, right: 0, bottom: 0, left: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" horizontal={false} />
                      <XAxis type="number" stroke="#666" tick={{fontSize: 12}} />
                      <YAxis dataKey="feature" type="category" stroke="#666" tick={{fontSize: 12}} width={80} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                        itemStyle={{ fontSize: '12px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Bar dataKey="positive" name="正向反馈 %" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="negative" name="负向反馈 (痛点) %" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-3 p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <p className="text-xs text-red-200 leading-relaxed">
                    <strong>核心痛点预警：</strong> 超过 70% 的负面评论集中在“组装复杂”和“面料不透气”。这为敏华的新品研发提供了直接的突破口。
                  </p>
                </div>
              </div>

              {/* Style Adaptation */}
              <div>
                <h3 className="text-sm text-gray-400 mb-3">{top3Names[0] || "竞品"} 风格出片率适配分析</h3>
                <div className="h-56 w-full bg-[#141414] rounded-xl p-4 border border-white/5 flex items-center justify-center" style={{ minWidth: 0, minHeight: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={styleAdaptationData}>
                      <PolarGrid stroke="#333" />
                      <PolarAngleAxis dataKey="style" tick={{ fill: '#888', fontSize: 11 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#555', fontSize: 10 }} />
                      <RadarArea name="适配度" dataKey="match" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                        itemStyle={{ fontSize: '12px' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 4. 爆品预测与开发建议 */}
          <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-semibold">4. 爆品预测与开发建议</h2>
            </div>

            <div className="space-y-6 flex-1">
              {/* Trend Deduction */}
              <div>
                <h3 className="text-sm text-gray-400 mb-3">社交媒体早期信号推演 (小红书/抖音)</h3>
                <div className="h-40 w-full bg-[#141414] rounded-xl p-4 border border-white/5" style={{ minWidth: 0, minHeight: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendPredictionData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis dataKey="week" stroke="#666" tick={{fontSize: 12}} />
                      <YAxis stroke="#666" tick={{fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '8px' }}
                        itemStyle={{ fontSize: '12px' }}
                      />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Line type="monotone" dataKey="集成式健康追踪沙发" name="新兴趋势: 健康追踪沙发" stroke="#10b981" strokeWidth={3} dot={false} />
                      <Line type="monotone" dataKey="传统电动沙发" name="传统品类" stroke="#666" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Development Roadmap */}
              <div>
                <h3 className="text-sm text-gray-400 mb-3">《竞品对抗开发建议书》</h3>
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
                  <div className="flex items-start gap-3">
                    <Lightbulb className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div className="space-y-2 text-sm text-gray-300 leading-relaxed">
                      <p>基于竞品A（云感沙发）的市场表现与痛点分析，系统输出以下对抗策略：</p>
                      <ul className="list-disc pl-4 space-y-1 text-emerald-100/80">
                        <li><strong>形态继承：</strong> 保持其高接受度的“弧形一体化设计”与“奶油风”高出片率特征。</li>
                        <li><strong>痛点打击：</strong> 针对“面料不透气”问题，改用敏华独家研发的“微孔透气生态皮”。</li>
                        <li><strong>核心壁垒：</strong> 集成敏华独有的 <strong>'UC' 核心机构</strong>与<strong>大炮型电动扶手</strong>，提升机械质感。</li>
                        <li><strong>成本优化：</strong> 通过优化裁剪排版，将皮料利用率提升 5%，确保在 ¥5999 价格带具备更高利润率。</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 5. 提示词生成的功能导向 */}
          <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="w-5 h-5 text-indigo-400" />
              <h2 className="text-lg font-semibold">5. 提示词生成的功能导向 (Prompt Guidance)</h2>
            </div>

            <div className="space-y-6 flex-1 flex flex-col">
              <p className="text-sm text-gray-400 leading-relaxed">
                系统将竞品分析的核心结论自动转化为 TrendVision AI 或 PhysiGen 系统的标准化提示词指令（Formula Cards），实现“数据驱动设计”。
              </p>

              <div className="p-4 rounded-xl bg-[#141414] border border-white/10">
                <div className="text-xs text-gray-500 font-mono mb-2">生成公式 (Formula)</div>
                <code className="text-sm text-indigo-300 break-all">
                  /imagine prompt: [竞品核心爆品特征] + [用户未被满足的痛点补充] + [敏华专利大炮型扶手] + [AEP三级细节参数]
                </code>
              </div>

              <div className="flex-1 flex flex-col justify-end">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-300">基于对手爆品分析生成指令：</span>
                  <button 
                    onClick={handleGeneratePrompt}
                    disabled={isGeneratingPrompt}
                    className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 text-sm font-medium text-white transition-colors flex items-center gap-2"
                  >
                    {isGeneratingPrompt ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        生成中...
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" />
                        生成对抗指令
                      </>
                    )}
                  </button>
                </div>

                <div className="relative">
                  <div className={`w-full h-32 bg-[#141414] border rounded-xl p-4 font-mono text-sm leading-relaxed transition-colors ${generatedPrompt ? 'border-indigo-500/50 text-gray-200' : 'border-white/5 text-gray-600'}`}>
                    {generatedPrompt || '点击上方按钮生成指令...'}
                  </div>
                  
                  {generatedPrompt && (
                    <button 
                      onClick={handleCopy}
                      className="absolute top-3 right-3 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      title="复制指令"
                    >
                      {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  )}
                </div>
                
                {generatedPrompt && (
                  <div className="mt-3 flex justify-end">
                    <button 
                      onClick={handleSyncToAssistant}
                      className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors flex items-center gap-1"
                    >
                      前往生成式助手进行渲染 <TrendingUp className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
