import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Maximize2, 
  Minimize2, 
  Cpu, 
  Layers, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Scan,
  Ruler,
  BatteryCharging,
  MousePointer2,
  Cable,
  Smartphone,
  ArrowRight,
  Globe,
  Heart,
  Eye,
  ShieldCheck,
  Bookmark
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import {
  getInvisibleTechAnalytics,
  getDynamicProfileData,
  getFunctionalRadarData,
  getMaterialSuitabilityData,
  InvisibleTechAnalytics,
  DynamicProfileData,
  FunctionalRadarData,
  MaterialSuitabilityData
} from '../services/dashboardService';

const functionalIntegrations = [
  {
    id: 1,
    img: 'https://picsum.photos/seed/armrest/600/400',
    title: '隐形无线充扶手',
    enTitle: 'Invisible Wireless Charging Armrest',
    tags: ['无感充电', '极简集成'],
    height: 'h-64',
    source: 'Instagram',
    author: 'TechHome',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=TH',
    likes: '1.2k',
    views: '8.5k',
    verified: true,
    time: '3h ago'
  },
  {
    id: 2,
    img: 'https://picsum.photos/seed/smartpanel/600/500',
    title: '智能触控面板',
    enTitle: 'Smart Touch Control Panel',
    tags: ['触觉反馈', '嵌入式'],
    height: 'h-80',
    source: 'Behance',
    author: 'FutureInterface',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=FI',
    likes: '2.8k',
    views: '15k',
    verified: true,
    time: '5h ago'
  },
   {
    id: 3,
    img: 'https://picsum.photos/seed/sofa/600/400',
    title: '零靠墙伸缩机构',
    enTitle: 'Zero-Wall Retractable Mechanism',
    tags: ['空间优化', '静音电机'],
    height: 'h-56',
    source: 'Pinterest',
    author: 'SpaceSaver',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SS',
    likes: '956',
    views: '6.2k',
    verified: false,
    time: '8h ago'
  },
  {
    id: 4,
    img: 'https://picsum.photos/seed/powerstrip/600/500',
    title: '隐藏式升降插座',
    enTitle: 'Pop-up Power Strip',
    tags: ['安全防护', '多功能'],
    height: 'h-72',
    source: 'Xiaohongshu',
    author: 'SmartLiving',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SL',
    likes: '3.5k',
    views: '28k',
    verified: true,
    time: '1d ago'
  },
  {
    id: 5,
    img: 'https://picsum.photos/seed/ambientlight/600/400',
    title: '感应氛围灯带',
    enTitle: 'Motion Sensor Ambient Light',
    tags: ['柔光护眼', '起夜模式'],
    height: 'h-64',
    source: 'Instagram',
    author: 'LuminaDesign',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=LD',
    likes: '1.5k',
    views: '10k',
    verified: true,
    time: '1d ago'
  },
  {
    id: 6,
    img: 'https://picsum.photos/seed/laptopstand/600/500',
    title: '集成式笔记本支架',
    enTitle: 'Integrated Laptop Stand',
    tags: ['人体工学', '可调节'],
    height: 'h-80',
    source: 'Pinterest',
    author: 'WorkSpace',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=WS',
    likes: '4.1k',
    views: '32k',
    verified: true,
    time: '2d ago'
  }
];

export default function FunctionalTrendProber() {
  const [techAnalytics, setTechAnalytics] = useState<InvisibleTechAnalytics | null>(null);
  const [profileData, setProfileData] = useState<DynamicProfileData | null>(null);
  const [radarData, setRadarData] = useState<FunctionalRadarData | null>(null);
  const [materials, setMaterials] = useState<MaterialSuitabilityData[]>([]);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialSuitabilityData | null>(null);
  
  const [isExtending, setIsExtending] = useState(false);
  const [waterlineAlert, setWaterlineAlert] = useState(false);

  useEffect(() => {
    // Load Data
    setTechAnalytics(getInvisibleTechAnalytics());
    setProfileData(getDynamicProfileData());
    const rData = getFunctionalRadarData();
    setRadarData(rData);
    const matData = getMaterialSuitabilityData();
    setMaterials(matData);
    setSelectedMaterial(matData[0]);

    if (rData.innovationAlert) {
      const timer = setTimeout(() => {
        setWaterlineAlert(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!techAnalytics || !profileData || !radarData || !selectedMaterial) return <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">Loading Data Stream...</div>;

  const pieData = [
    { name: 'Touch', value: techAnalytics.interaction.touchPercentage },
    { name: 'Hardware', value: techAnalytics.interaction.hardwarePercentage },
  ];
  const COLORS = ['#10b981', '#f59e0b'];

  return (
    <main className="pt-24 pb-12 min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500/30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs text-indigo-400 mb-2 font-mono uppercase tracking-wider"
            >
              <Cpu size={12} />
              Functional Detection Center
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">功能探测大屏中心</h1>
            <p className="text-gray-400 text-sm mt-1 max-w-2xl">
              Real-time Functional Furniture Analytics & Simulation Dashboard
            </p>
          </div>
          <div className="flex gap-4 text-xs font-mono text-gray-500">
             <div className="bg-[#111] px-4 py-2 rounded-lg border border-white/5 flex items-center gap-2">
               <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
               System Active
             </div>
             <div className="bg-[#111] px-4 py-2 rounded-lg border border-white/5">
               Latency: 24ms
             </div>
          </div>
        </div>

        {/* Functional Appearance Integration Gallery (Moved to Top) */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
              <Layers className="text-cyan-400 w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">功能外观件集成图示</h2>
              <p className="text-xs text-gray-500 font-mono">Functional Appearance Integration Gallery</p>
            </div>
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {functionalIntegrations.map((item) => (
              <div key={item.id} className="break-inside-avoid relative group rounded-xl overflow-hidden bg-[#111] border border-white/5 hover:border-cyan-500/30 transition-all shadow-lg hover:shadow-cyan-500/10">
                <div className={`w-full ${item.height} relative`}>
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                  
                  {/* Top Bar: Source & Verification */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className={`px-2 py-1 rounded-full backdrop-blur-md border flex items-center gap-1.5 text-[10px] font-medium ${
                      item.source === 'Pinterest' ? 'bg-red-500/20 border-red-500/30 text-red-100' :
                      item.source === 'Instagram' ? 'bg-fuchsia-500/20 border-fuchsia-500/30 text-fuchsia-100' :
                      item.source === 'Xiaohongshu' ? 'bg-rose-500/20 border-rose-500/30 text-rose-100' :
                      'bg-blue-500/20 border-blue-500/30 text-blue-100'
                    }`}>
                      <Globe className="w-3 h-3" />
                      {item.source}
                    </div>
                    {item.verified && (
                      <div className="px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] flex items-center gap-1 backdrop-blur-md" title="Verified Official Source">
                        <ShieldCheck className="w-3 h-3" />
                        <span className="hidden group-hover:inline">官方认证</span>
                      </div>
                    )}
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-bold text-white mb-0.5 drop-shadow-md">{item.title}</h3>
                    <p className="text-[10px] text-gray-400 mb-3 font-mono">{item.enTitle}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tags.map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-white/10 backdrop-blur-md rounded text-[10px] text-white border border-white/20">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Author & Metrics */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <img src={item.avatar} alt={item.author} className="w-5 h-5 rounded-full border border-white/20" />
                        <span className="text-[10px] text-gray-300">{item.author}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-gray-400">
                        <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-rose-400" /> {item.likes}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3 text-cyan-400" /> {item.views}</span>
                      </div>
                    </div>
                  </div>
                  
                  <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-cyan-500/50 hover:text-cyan-100 border border-white/20 z-10">
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
          
          {/* Module A: Invisible Tech Analytics */}
          <section className="bg-[#111] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
                <Scan className="text-emerald-400 w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">隐性功能件集成度分析</h2>
                <p className="text-xs text-gray-500 font-mono">Invisible Tech Analytics</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              {/* Interaction Detection */}
              <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-5 flex flex-col">
                <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <MousePointer2 className="w-3.5 h-3.5" /> 交互探测 (Interaction)
                </h3>
                <div className="flex items-center justify-center h-40 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={60}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', fontSize: '12px' }} itemStyle={{ color: '#fff' }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="text-center">
                      <span className="block text-xl font-bold text-white">{techAnalytics.interaction.touchPercentage}%</span>
                      <span className="text-[10px] text-gray-500">Touch</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                   <div className="flex justify-between text-xs">
                     <span className="text-gray-400">极简隐形 (Touch)</span>
                     <span className="text-emerald-400 font-mono">{techAnalytics.interaction.touchPercentage}%</span>
                   </div>
                   <div className="flex justify-between text-xs">
                     <span className="text-gray-400">装饰硬件 (Hardware)</span>
                     <span className="text-amber-400 font-mono">{techAnalytics.interaction.hardwarePercentage}%</span>
                   </div>
                   <p className="text-[10px] text-gray-500 mt-2 border-t border-white/5 pt-2">
                     {techAnalytics.interaction.trendDescription}
                   </p>
                </div>
              </div>

              {/* Interface Aesthetics */}
              <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-5 flex flex-col">
                <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Cable className="w-3.5 h-3.5" /> 接口美学 (Aesthetics)
                </h3>
                <div className="space-y-4 flex-1">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-300 flex items-center gap-1"><BatteryCharging className="w-3 h-3"/> 隐藏式 Type-C</span>
                      <span className="text-indigo-400 font-mono">{techAnalytics.interfaceAesthetics.typeC}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${techAnalytics.interfaceAesthetics.typeC}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-300 flex items-center gap-1"><Smartphone className="w-3 h-3"/> 无线充电 (隐形)</span>
                      <span className="text-indigo-400 font-mono">{techAnalytics.interfaceAesthetics.wireless}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${techAnalytics.interfaceAesthetics.wireless}%` }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-300 flex items-center gap-1"><Cable className="w-3 h-3"/> 电源走线隐蔽度</span>
                      <span className="text-indigo-400 font-mono">{techAnalytics.interfaceAesthetics.wiring}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${techAnalytics.interfaceAesthetics.wiring}%` }}></div>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-auto border-t border-white/5 pt-2">
                     {techAnalytics.interfaceAesthetics.trendDescription}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Module B: Dynamic Profile Simulation */}
          <section className="bg-[#111] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Maximize2 className="text-indigo-400 w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">动态形态与空间占用预测</h2>
                  <p className="text-xs text-gray-500 font-mono">Dynamic Profile Simulation</p>
                </div>
              </div>
              <button 
                onClick={() => setIsExtending(!isExtending)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs text-white transition-colors flex items-center gap-2"
              >
                {isExtending ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                {isExtending ? '收起 (Retract)' : '展开 (Extend)'}
              </button>
            </div>

            <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-0 flex-1 relative overflow-hidden min-h-[240px]">
              {/* Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:20px_20px]"></div>
              
              {/* Wall Line */}
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/20 z-10"></div>
              <div className="absolute left-2 top-4 text-[10px] text-gray-500 writing-vertical">WALL (Zero-Wall)</div>

              {/* Sofa Simulation */}
              <div className="absolute bottom-10 left-10 z-20">
                 {/* Base */}
                 <div className="w-32 h-10 bg-gray-800 rounded-sm relative border border-white/10"></div>
                 {/* Backrest */}
                 <motion.div 
                   className="w-6 h-24 bg-gray-700 rounded-t-lg origin-bottom-left absolute left-0 bottom-10 border border-white/10"
                   animate={{ 
                     rotate: isExtending ? -20 : 0,
                     x: isExtending ? 15 : 0 
                   }}
                   transition={{ duration: 1.5, ease: "easeInOut" }}
                 />
                 {/* Seat */}
                 <motion.div 
                   className="w-32 h-4 bg-gray-600 absolute left-0 bottom-6 origin-left border border-white/10"
                   animate={{ 
                     width: isExtending ? 160 : 32,
                     rotate: isExtending ? 5 : 0
                   }}
                   transition={{ duration: 1.5, ease: "easeInOut" }}
                 >
                    {/* Footrest Extension */}
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-indigo-500/50"></div>
                 </motion.div>
                 
                 {/* Shadow/Space Projection */}
                 {isExtending && (
                   <motion.div 
                     initial={{ opacity: 0 }}
                     animate={{ opacity: 1 }}
                     className="absolute left-0 bottom-0 border border-dashed border-indigo-500/50 bg-indigo-500/5 w-[170px] h-[110px] pointer-events-none rounded-lg"
                   >
                     <div className="absolute top-2 right-2 text-[9px] text-indigo-400 font-mono">Occupied Zone</div>
                   </motion.div>
                 )}
              </div>

              {/* Metrics Overlay */}
              <div className="absolute top-4 right-4 flex flex-col gap-2 items-end">
                 <div className="bg-[#111]/90 backdrop-blur border border-white/10 p-2 rounded-lg text-right">
                   <div className="text-[10px] text-gray-500 uppercase">Max Length</div>
                   <div className="text-lg font-mono text-white">{isExtending ? profileData.maxDeployedLength : 95} <span className="text-xs text-gray-500">cm</span></div>
                 </div>
                 <div className="bg-[#111]/90 backdrop-blur border border-white/10 p-2 rounded-lg text-right">
                   <div className="text-[10px] text-gray-500 uppercase">Cosine Similarity</div>
                   <div className="text-lg font-mono text-indigo-400">{profileData.cosineSimilarity}%</div>
                   <div className="text-[9px] text-gray-600">vs Minimalist Baseline</div>
                 </div>
                 {profileData.isZeroWallCompatible && (
                   <div className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20">
                     <CheckCircle2 className="w-3 h-3" /> Zero-Wall Ready
                   </div>
                 )}
              </div>
            </div>
          </section>

          {/* Module C: AEP Functional Radar */}
          <section className="bg-[#111] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-40 h-40 bg-rose-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center border border-rose-500/20">
                  <Activity className="text-rose-400 w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white">AEP 功能特征雷达</h2>
                  <p className="text-xs text-gray-500 font-mono">Trend Waterline Radar</p>
                </div>
              </div>
              {waterlineAlert && (
                <div className="animate-pulse flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 border border-rose-500/20 rounded-lg text-xs text-rose-400 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  高创新度预警
                </div>
              )}
            </div>

            <div className="flex-1 relative" style={{ height: 400 }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData.radarData}>
                  <PolarGrid stroke="#333" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar
                    name="当前趋势 (Current)"
                    dataKey="current"
                    stroke="#10b981"
                    strokeWidth={2}
                    fill="#10b981"
                    fillOpacity={0.1}
                  />
                  <Radar
                    name="创新水位线 (Waterline)"
                    dataKey="waterline"
                    stroke={waterlineAlert ? "#f43f5e" : "#6366f1"}
                    strokeWidth={2}
                    fill={waterlineAlert ? "#f43f5e" : "#6366f1"}
                    fillOpacity={0.1}
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', fontSize: '12px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            
            {waterlineAlert && (
              <div className="mt-4 p-3 bg-rose-500/5 border border-rose-500/10 rounded-lg text-xs text-rose-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{radarData.alertMessage}</span>
              </div>
            )}
          </section>

          {/* Module D: Material Suitability Test */}
          <section className="bg-[#111] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                <Layers className="text-purple-400 w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">功能适配度压力测试</h2>
                <p className="text-xs text-gray-500 font-mono">Material Suitability Test</p>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-4 custom-scrollbar mb-4">
              {materials.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMaterial(m)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors border ${
                    selectedMaterial.id === m.id
                      ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                      : 'bg-[#0a0a0a] text-gray-400 border-white/5 hover:bg-white/5'
                  }`}
                >
                  {m.name}
                </button>
              ))}
            </div>

            <div className="bg-[#0a0a0a] rounded-xl border border-white/5 p-6 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{selectedMaterial.name}</h3>
                  <div className="flex gap-3 text-xs text-gray-500 font-mono">
                    <span>Drape: {selectedMaterial.drape}</span>
                    <span>Roughness: {selectedMaterial.roughness}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-gray-500 uppercase">Suitability Score</div>
                  <div className={`text-3xl font-bold font-mono ${
                    selectedMaterial.suitabilityScore > 80 ? 'text-emerald-400' : 
                    selectedMaterial.suitabilityScore > 60 ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    {selectedMaterial.suitabilityScore}
                  </div>
                </div>
              </div>

              <div className="my-6 space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-gray-400">褶皱风险 (Wrinkle Risk)</span>
                    <span className={`font-bold ${
                      selectedMaterial.wrinkleRiskLevel === 'Low' ? 'text-emerald-400' :
                      selectedMaterial.wrinkleRiskLevel === 'Medium' ? 'text-amber-400' : 'text-red-400'
                    }`}>{selectedMaterial.wrinkleRiskLevel} Risk</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden flex">
                    <div 
                      className={`h-full transition-all duration-500 ${
                         selectedMaterial.wrinkleRiskLevel === 'Low' ? 'bg-emerald-500' :
                         selectedMaterial.wrinkleRiskLevel === 'Medium' ? 'bg-amber-500' : 'bg-red-500'
                      }`} 
                      style={{ width: `${selectedMaterial.wrinkleRiskScore}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 rounded-lg p-4 border border-white/5 flex gap-3 items-start">
                <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Zap className="w-3.5 h-3.5 text-indigo-400" />
                </div>
                <div>
                  <div className="text-[10px] text-indigo-400 font-bold uppercase mb-1">AI Decision Advice</div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {selectedMaterial.advice}
                  </p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}
