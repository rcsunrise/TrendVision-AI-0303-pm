import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Activity, 
  TrendingUp, 
  Droplet, 
  Layers, 
  Box, 
  ArrowUpRight, 
  Globe, 
  Zap, 
  Radar as RadarIcon, 
  Cpu, 
  AlertTriangle,
  Search,
  ExternalLink,
  BookOpen,
  MapPin,
  Camera
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip 
} from 'recharts';
import { 
  getHotFabrics, 
  getColorTrends, 
  getAppearanceTrends, 
  getWaterfallStream,
  FabricTrend, 
  ColorTrend, 
  AppearanceTrend,
  RadarDataPoint,
  TrendCard
} from '../services/dashboardService';

const getPlatformConfig = (source: string) => {
  switch (source) {
    case 'Pinterest':
      return {
        style: 'bg-red-500/20 border-red-500/30 text-red-400',
        label: 'Pinterest',
        icon: <MapPin className="w-3 h-3" />
      };
    case 'Xiaohongshu':
      return {
        style: 'bg-rose-500/20 border-rose-500/30 text-rose-400',
        label: '小红书',
        icon: <BookOpen className="w-3 h-3" />
      };
    case 'Instagram':
      return {
        style: 'bg-fuchsia-500/20 border-fuchsia-500/30 text-fuchsia-400',
        label: 'Instagram',
        icon: <Camera className="w-3 h-3" />
      };
    case 'FashionWeek':
      return {
        style: 'bg-amber-500/20 border-amber-500/30 text-amber-400',
        label: '时装周',
        icon: <Zap className="w-3 h-3" />
      };
    default:
      return {
        style: 'bg-white/10 border-white/10 text-gray-300',
        label: source,
        icon: <Globe className="w-3 h-3" />
      };
  }
};

const PlatformTag = ({ source }: { source: string }) => {
  const config = getPlatformConfig(source);
  return (
    <span className={`text-[10px] px-2 py-1 rounded-full backdrop-blur-md border flex items-center gap-1.5 ${config.style}`}>
      {config.icon}
      {config.label}
    </span>
  );
};

export default function Home() {
  const [fabrics, setFabrics] = useState<FabricTrend[]>([]);
  const [colors, setColors] = useState<ColorTrend[]>([]);
  const [appearanceTrends, setAppearanceTrends] = useState<AppearanceTrend[]>([]);
  const [radarData, setRadarData] = useState<RadarDataPoint[]>([]);
  const [waterfallStream, setWaterfallStream] = useState<TrendCard[]>([]);
  const [systemStatus, setSystemStatus] = useState('Active Crawling');
  const [lastUpdate, setLastUpdate] = useState('Just now');

  useEffect(() => {
    // Simulate data fetching
    setFabrics(getHotFabrics());
    setColors(getColorTrends());
    setWaterfallStream(getWaterfallStream());
    
    const appearanceData = getAppearanceTrends();
    setAppearanceTrends(appearanceData.trends);
    setRadarData(appearanceData.radarData);

    // Simulate live status update
    const interval = setInterval(() => {
      const statuses = ['Active Crawling', 'Analyzing AEP', 'Updating Index', 'Idle'];
      setSystemStatus(statuses[Math.floor(Math.random() * statuses.length)]);
      setLastUpdate('Just now');
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#050505] pt-20 pb-12 px-4 sm:px-6 lg:px-8 text-white font-sans selection:bg-indigo-500/30">
      
      {/* Header / Status Bar */}
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
            TrendVision AI <span className="text-gray-500 font-normal text-lg">决策舱 (Decision Cockpit)</span>
          </h1>
          <p className="text-gray-400 text-sm mt-1 flex items-center gap-2">
            <Globe className="w-3 h-3" /> 全球趋势监控：Pinterest, 小红书, Instagram
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono text-gray-500 bg-[#111] px-4 py-2 rounded-lg border border-white/5">
          <div className="flex items-center gap-2">
            <Activity className="w-3 h-3 text-indigo-400" />
            <span>状态：<span className="text-emerald-400">{systemStatus === 'Active Crawling' ? '正在抓取' : systemStatus === 'Analyzing AEP' ? 'AEP 分析中' : systemStatus === 'Updating Index' ? '更新索引' : '空闲'}</span></span>
          </div>
          <div className="w-px h-3 bg-white/10"></div>
          <div>最后更新：{lastUpdate}</div>
          <div className="w-px h-3 bg-white/10"></div>
          <div>下次抓取：48h</div>
        </div>
      </header>

      {/* Infinite Inspiration Waterfall */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
              <Zap className="text-yellow-400 w-4 h-4" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">无限灵感瀑布流</h2>
              <p className="text-xs text-gray-500 font-mono mt-0.5">Infinite Inspiration Waterfall</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>实时流 (Live Stream)</span>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-400 transition-colors">Pinterest</button>
              <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-400 transition-colors">Xiaohongshu</button>
              <button className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-gray-400 transition-colors">Fashion Week</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 grid-flow-dense auto-rows-[280px]">
          {waterfallStream.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`
                group relative rounded-2xl overflow-hidden border border-white/5 bg-[#111] hover:border-white/20 hover:scale-[1.02] hover:shadow-2xl hover:z-10 transition-all duration-300
                ${card.gridSpan === '2x2' ? 'sm:col-span-2 sm:row-span-2' : ''}
                ${card.gridSpan === '2x1' ? 'sm:col-span-2 sm:row-span-1' : ''}
                ${card.gridSpan === '1x1' ? 'sm:col-span-1 sm:row-span-1' : ''}
              `}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img src={card.imageUrl} alt={card.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              </div>

              {/* Priority Pulse */}
              {card.priority === 'High' && (
                <div className="absolute top-4 right-4">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                  </span>
                </div>
              )}

              {/* Content Overlay */}
              <div className="absolute inset-0 p-5 flex flex-col justify-end">
                
                {/* Top Tags */}
                <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                  <PlatformTag source={card.source} />
                  {card.innovationAlert && (
                    <span className="text-[10px] px-2 py-1 rounded-full backdrop-blur-md bg-rose-500/20 border border-rose-500/30 text-rose-400 flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> 创新预警 (Innovation Alert)
                    </span>
                  )}
                </div>

                {/* Main Info */}
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex justify-between items-end mb-2">
                    <h3 className={`font-bold text-white leading-tight ${card.gridSpan === '2x2' ? 'text-2xl' : 'text-lg'}`}>
                      {card.title}
                    </h3>
                    <div className="text-right shrink-0 ml-4 flex flex-col items-end gap-1">
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider">趋势增量 (Trend Inc.)</div>
                      <div className="text-emerald-400 font-mono font-bold flex items-center justify-end gap-0.5">
                        <TrendingUp className="w-3 h-3" /> +{card.trendIncrement}%
                      </div>
                      <a 
                        href={card.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="mt-1 p-1.5 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>

                  {/* AEP Tags - Visible on Hover or for Large Cards */}
                  <div className={`
                    space-y-1.5 overflow-hidden transition-all duration-300
                    ${card.gridSpan === '2x2' ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0 group-hover:max-h-[200px] group-hover:opacity-100'}
                  `}>
                    <div className="h-px w-full bg-white/10 my-3"></div>
                    <div className="grid grid-cols-1 gap-1.5">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-gray-500 w-6 font-mono">L1</span>
                        <span className="text-gray-300 bg-white/5 px-1.5 py-0.5 rounded">{card.aep.l1}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-gray-500 w-6 font-mono">L2</span>
                        <span className="text-gray-300 bg-white/5 px-1.5 py-0.5 rounded">{card.aep.l2}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-gray-500 w-6 font-mono">L3</span>
                        <span className="text-gray-300 bg-white/5 px-1.5 py-0.5 rounded truncate">{card.aep.l3}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Module A: Hot Fabric Showcase (Left Column - 4 cols) */}
        <section className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#111] rounded-2xl border border-white/5 p-6 relative overflow-hidden h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <Layers className="text-emerald-400 w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">面料材质实时洞察</h2>
                <p className="text-xs text-gray-500 font-mono mt-0.5">Hot Fabric Showcase</p>
              </div>
            </div>

            <div className="space-y-4 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
              {fabrics.map((fabric, idx) => (
                <motion.div 
                  key={fabric.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group bg-[#0a0a0a] rounded-xl border border-white/5 p-3 hover:border-emerald-500/30 transition-all"
                >
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={fabric.imageUrl} alt={fabric.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      <div className="absolute top-0 left-0 bg-black/60 px-1 py-0.5 text-[9px] text-white font-bold">#{idx + 1}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-medium text-white truncate">{fabric.name}</h3>
                        <span className="text-xs font-bold text-emerald-400 flex items-center gap-0.5">
                          <TrendingUp className="w-3 h-3" /> {fabric.trend}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mb-2">{fabric.enName}</p>
                      
                      {/* Physical Params */}
                      <div className="grid grid-cols-3 gap-1 text-[9px] text-gray-400">
                        <div className="bg-white/5 rounded px-1.5 py-1 text-center">
                          <span className="block text-gray-500 scale-90 origin-center">光泽</span>
                          <span className="font-mono text-white">{fabric.physicalParams.luster}%</span>
                        </div>
                        <div className="bg-white/5 rounded px-1.5 py-1 text-center">
                          <span className="block text-gray-500 scale-90 origin-center">粗糙</span>
                          <span className="font-mono text-white">{fabric.physicalParams.roughness}%</span>
                        </div>
                        <div className="bg-white/5 rounded px-1.5 py-1 text-center">
                          <span className="block text-gray-500 scale-90 origin-center">垂感</span>
                          <span className="font-mono text-white">{fabric.physicalParams.drape}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* News Link */}
                  <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] text-gray-500 truncate max-w-[200px]">{fabric.newsTitle}</span>
                    <ExternalLink className="w-3 h-3 text-gray-600 hover:text-emerald-400 cursor-pointer" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Middle & Right Column (8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Module B: Color Trends (Top Row) */}
          <section className="bg-[#111] rounded-2xl border border-white/5 p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Droplet className="text-indigo-400 w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">色彩趋势全域监控</h2>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">Real-time Color Trends</p>
                </div>
              </div>
              <div className="text-xs text-gray-500 font-mono">
                算法：余弦相似度 (Algorithm: Cosine Similarity)
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {colors.map((color, idx) => (
                <motion.div 
                  key={color.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-[#0a0a0a] rounded-xl border border-white/5 p-4 hover:border-indigo-500/30 transition-all group"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div 
                      className="w-10 h-10 rounded-full shadow-lg border border-white/10" 
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <div>
                      <h3 className="text-sm font-medium text-white">{color.name}</h3>
                      <div className="flex flex-col">
                        <p className="text-xs text-gray-500 font-mono">{color.hex}</p>
                        <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20 mt-1 w-fit">
                          {color.trendQuadrant}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-500">库匹配度</span>
                      <span className="text-indigo-400 font-mono">{color.matchScore}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${color.matchScore}%` }}></div>
                    </div>
                  </div>

                  <div className="flex items-end justify-between pt-2 border-t border-white/5">
                    <div>
                      <span className="text-[10px] text-gray-500 block">预期增长</span>
                      <span className="text-sm font-bold text-emerald-400 flex items-center gap-0.5">
                        <ArrowUpRight className="w-3 h-3" /> {color.growthForecast}%
                      </span>
                    </div>
                    {/* Tiny Sparkline */}
                    <div className="h-8 w-16 opacity-50 group-hover:opacity-100 transition-opacity">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={color.quarterlyData.map((val, i) => ({ i, val }))}>
                          <defs>
                            <linearGradient id={`colorGradient-${idx}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor={color.hex} stopOpacity={0.8}/>
                              <stop offset="95%" stopColor={color.hex} stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <Area type="monotone" dataKey="val" stroke={color.hex} fillOpacity={1} fill={`url(#colorGradient-${idx})`} strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Module C: Appearance Insights (Bottom Row) */}
          <section className="bg-[#111] rounded-2xl border border-white/5 p-6 relative overflow-hidden flex-1">
            <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                  <Box className="text-rose-400 w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">外观与功能主动探测</h2>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">Avant-garde Appearance Insights</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-rose-500/10 border border-rose-500/20 rounded-full text-xs text-rose-400">
                <AlertTriangle className="w-3 h-3" />
                <span>高创新预警 (High Innovation Alert)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Radar Chart Area */}
              <div className="md:col-span-1 bg-[#0a0a0a] rounded-xl border border-white/5 p-4 flex flex-col items-center justify-center relative min-h-[250px]">
                <h3 className="absolute top-4 left-4 text-xs font-medium text-gray-400 uppercase tracking-wider flex items-center gap-2">
                  <RadarIcon className="w-3.5 h-3.5" /> 审美特征雷达
                </h3>
                <div className="w-full h-full absolute inset-0 pt-8">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="#333" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 10 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                      <Radar
                        name="趋势强度"
                        dataKey="A"
                        stroke="#f43f5e"
                        strokeWidth={2}
                        fill="#f43f5e"
                        fillOpacity={0.2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Trend Cards */}
              <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {appearanceTrends.map((trend) => (
                  <div key={trend.id} className="bg-[#0a0a0a] rounded-xl border border-white/5 p-4 flex gap-4 hover:border-rose-500/30 transition-all">
                    <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <img src={trend.imageUrl} alt={trend.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="text-sm font-medium text-white">{trend.title}</h3>
                        <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-gray-400">{trend.platform}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20">
                          {trend.fuzzyTerm}
                        </span>
                        <span className="text-gray-600 text-[10px]">→</span>
                        <span className="text-[10px] text-gray-300 truncate">
                          {trend.mappedTag}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-1 text-[9px] text-gray-500 font-mono mt-2 pt-2 border-t border-white/5">
                        <div>L1: {trend.aepFeatures.l1}</div>
                        <div>L2: {trend.aepFeatures.l2}</div>
                        <div>L3: {trend.aepFeatures.l3}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

        </div>
      </div>


    </main>
  );
}

