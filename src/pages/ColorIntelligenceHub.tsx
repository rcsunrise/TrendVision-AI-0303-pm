import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Palette, Activity, Globe, Instagram, Film, 
  TrendingUp, Layers, Droplet, Download, Share2,
  Crosshair, ArrowRight, Sparkles, BarChart3, Loader2
} from 'lucide-react';
import { extractColorTrends, predictColorTrend } from '../services/geminiService';
import { useSessionStorage } from '../hooks/useSessionStorage';

const fashionImages = [
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=400&h=500&fit=crop",
];

const topColors = [
  { hex: '#6B2D5C', name: '勃艮第红 (Burgundy)', pantone: '19-1617 TCX', type: '季节性爆发色', trend: '+24%' },
  { hex: '#8A9A86', name: '鼠尾草绿 (Sage Green)', pantone: '16-5304 TCX', type: '前瞻实验色', trend: '+18%' },
  { hex: '#D4B895', name: '燕麦拿铁 (Oat Milk)', pantone: '13-1009 TCX', type: '核心经典色', trend: '+5%' },
  { hex: '#4A5D82', name: '静谧灰蓝 (Muted Blue)', pantone: '17-4021 TCX', type: '季节性爆发色', trend: '+12%' },
  { hex: '#C27A63', name: '陶土赤褐 (Terracotta)', pantone: '18-1438 TCX', type: '核心经典色', trend: '+8%' },
];

export default function ColorIntelligenceHub() {
  const [timeSpan, setTimeSpan] = useSessionStorage('cih-timeSpan', '6M');
  const [colors, setColors] = useSessionStorage('cih-colors', topColors);
  const [selectedColor, setSelectedColor] = useSessionStorage('cih-selectedColor', topColors[0]);
  const [isMatching, setIsMatching] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [matchResult, setMatchResult] = useSessionStorage<null | { name: string, similarity: number, material: string }>('cih-matchResult', null);
  const [trendData, setTrendData] = useSessionStorage<number[]>('cih-trendData', [20, 35, 25, 45, 60, 55, 75, 85, 95, 80, 90, 100]);
  const [isPredicting, setIsPredicting] = useState(false);

  useEffect(() => {
    // Only fetch if colors are the default topColors (meaning it hasn't been fetched yet)
    if (colors !== topColors) return;

    const fetchColors = async () => {
      setIsExtracting(true);
      try {
        const extracted = await extractColorTrends("2026 interior design sofa colors");
        if (extracted && extracted.length > 0) {
          const formattedColors = extracted.map((c: any) => ({
            hex: c.hex,
            name: c.name,
            pantone: 'AI Generated',
            type: c.source,
            trend: `+${c.usage}%`
          }));
          setColors(formattedColors);
          setSelectedColor(formattedColors[0]);
        }
      } catch (error) {
        console.error("Failed to extract colors:", error);
      } finally {
        setIsExtracting(false);
      }
    };
    fetchColors();
  }, []);

  useEffect(() => {
    const fetchTrend = async () => {
      setIsPredicting(true);
      try {
        const data = await predictColorTrend(selectedColor.name, timeSpan);
        if (data && data.length === 12) {
          setTrendData(data);
        }
      } catch (error) {
        console.error("Failed to predict trend:", error);
      } finally {
        setIsPredicting(false);
      }
    };
    fetchTrend();
  }, [selectedColor.name, timeSpan]);

  const handleMatch = () => {
    setIsMatching(true);
    setMatchResult(null);
    setTimeout(() => {
      setIsMatching(false);
      setMatchResult({
        name: 'AEP-Fab-092 (高定雪尼尔)',
        similarity: 0.968,
        material: '雪尼尔布 (Chenille)'
      });
    }, 1500);
  };

  return (
    <main className="pt-24 pb-20 min-h-screen bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 text-xs text-pink-400 mb-4 font-mono uppercase tracking-wider"
            >
              <Palette size={12} />
              Color Intelligence Hub
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">色彩趋势全域监控与预测中心</h1>
            <p className="text-gray-400 max-w-2xl text-sm">动态追踪全球色彩流向，预测下一季流行趋势，实现从“趋势发现”到“物料采购”的瞬间联动。</p>
          </div>
          
          {/* 导出控制台 */}
          <div className="flex items-center gap-3 bg-[#141414] p-1.5 rounded-lg border border-white/5">
            <button className="px-4 py-2 hover:bg-white/5 rounded-md text-xs font-medium text-gray-300 flex items-center gap-2 transition-colors">
              <Share2 className="w-3.5 h-3.5 text-gray-400" />
              导出 Hex 至 AEP 库
            </button>
            <div className="w-px h-4 bg-white/10"></div>
            <button className="px-4 py-2 bg-pink-600 hover:bg-pink-700 text-white rounded-md text-xs font-medium flex items-center gap-2 transition-colors shadow-sm">
              <Download className="w-3.5 h-3.5" />
              生成色彩白皮书 PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* 第一部分：全域色彩捕获与实时热力采样 */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 全波段追踪矩阵 */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 relative overflow-hidden flex flex-col h-[480px]">
              <div className="absolute top-0 right-0 w-48 h-48 bg-pink-500/5 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Globe className="text-pink-400 w-4 h-4" />
                  <h2 className="text-sm font-semibold text-white">全波段追踪矩阵</h2>
                </div>
                <span className="flex items-center gap-1.5 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  LIVE CAPTURE
                </span>
              </div>

              {/* 来源标签 */}
              <div className="flex gap-2 mb-4">
                <span className="px-2.5 py-1 rounded-md text-[10px] bg-white/5 text-gray-300 border border-white/10 flex items-center gap-1.5">
                  <Activity className="w-3 h-3" /> 秀场直击
                </span>
                <span className="px-2.5 py-1 rounded-md text-[10px] bg-white/5 text-gray-300 border border-white/10 flex items-center gap-1.5">
                  <Instagram className="w-3 h-3" /> 社媒热力
                </span>
                <span className="px-2.5 py-1 rounded-md text-[10px] bg-white/5 text-gray-300 border border-white/10 flex items-center gap-1.5">
                  <Film className="w-3 h-3" /> 流行文化
                </span>
              </div>

              {/* 动态瀑布流 */}
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
                {fashionImages.map((img, idx) => (
                  <div key={idx} className="flex gap-4 bg-[#0a0a0a] p-2 rounded-xl border border-white/5 group">
                    <img src={img} alt="Fashion" className="w-24 h-32 object-cover rounded-lg" referrerPolicy="no-referrer" />
                    <div className="flex-1 py-1">
                      <div className="text-xs text-gray-400 mb-2 font-mono">Source: Milan Fashion Week</div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-sm bg-[#6B2D5C]"></div>
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="bg-[#6B2D5C] h-full" style={{ width: '65%' }}></div>
                          </div>
                          <span className="text-[10px] text-gray-500 font-mono">65% 主色</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-sm bg-[#1a1a1a] border border-white/10"></div>
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="bg-gray-500 h-full" style={{ width: '25%' }}></div>
                          </div>
                          <span className="text-[10px] text-gray-500 font-mono">25% 辅助</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-sm bg-[#D4B895]"></div>
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                            <div className="bg-[#D4B895] h-full" style={{ width: '10%' }}></div>
                          </div>
                          <span className="text-[10px] text-gray-500 font-mono">10% 点缀</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI 色彩提取器 */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 relative">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Droplet className="text-cyan-400 w-4 h-4" />
                  <h2 className="text-sm font-semibold text-white">AI 色彩提取器 (Gemini 3.1 Pro)</h2>
                </div>
                <span className="text-[10px] text-gray-500">全球最热 5 色</span>
              </div>

              {isExtracting ? (
                <div className="flex flex-col items-center justify-center py-10 gap-3">
                  <Loader2 className="w-6 h-6 text-cyan-400 animate-spin" />
                  <span className="text-xs text-gray-500 font-mono">Gemini 正在全网提取色彩...</span>
                </div>
              ) : (
                <div className="space-y-3">
                  {colors.map((color, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => setSelectedColor(color)}
                      className={`flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-all ${selectedColor.hex === color.hex ? 'bg-white/10 border border-white/20' : 'bg-[#0a0a0a] border border-white/5 hover:bg-white/5'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-md shadow-inner" style={{ backgroundColor: color.hex }}></div>
                        <div>
                          <div className="text-xs font-medium text-white">{color.name}</div>
                          <div className="text-[10px] text-gray-500 font-mono mt-0.5">Pantone: {color.pantone}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-emerald-400 font-mono">{color.trend}</div>
                        <div className="text-[9px] text-gray-500 mt-0.5">{color.type}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* 第二部分：趋势预测与 AEP 材质匹配 & 核心亮点 */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 💡 核心设计亮点：色彩余弦相似度仪 */}
            <div className="bg-gradient-to-br from-[#1a1016] to-[#0a0a0a] border border-pink-500/20 rounded-2xl p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="text-pink-400 w-5 h-5" />
                <h2 className="text-lg font-bold text-white tracking-wide">色彩余弦相似度仪</h2>
              </div>
              <p className="text-xs text-gray-400 mb-6">一键检测流行色与现有“沙发面料库”的匹配度，实现从趋势到采购的瞬间联动。</p>

              <div className="flex flex-col md:flex-row gap-6 items-center">
                {/* Target Color */}
                <div className="flex-1 w-full bg-[#0a0a0a] rounded-xl p-4 border border-white/5 flex flex-col items-center justify-center">
                  <div className="text-[10px] text-gray-500 mb-3 uppercase tracking-wider">目标流行色</div>
                  <div className="w-16 h-16 rounded-full shadow-lg mb-3 border-4 border-[#141414]" style={{ backgroundColor: selectedColor.hex }}></div>
                  <div className="text-sm font-medium text-white">{selectedColor.name}</div>
                  <div className="text-xs text-gray-500 font-mono mt-1">{selectedColor.hex}</div>
                </div>

                {/* Action */}
                <div className="flex flex-col items-center justify-center">
                  <button 
                    onClick={handleMatch}
                    disabled={isMatching}
                    className="w-12 h-12 rounded-full bg-pink-600 hover:bg-pink-700 disabled:bg-pink-600/50 flex items-center justify-center text-white transition-all shadow-[0_0_15px_rgba(219,39,119,0.4)] z-10"
                  >
                    {isMatching ? <Activity className="w-5 h-5 animate-spin" /> : <Crosshair className="w-5 h-5" />}
                  </button>
                  <div className="text-[10px] text-pink-400 mt-2 font-mono">cos(θ) MATCH</div>
                </div>

                {/* Result */}
                <div className="flex-1 w-full bg-[#0a0a0a] rounded-xl p-4 border border-white/5 flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="text-[10px] text-gray-500 mb-3 uppercase tracking-wider">AEP 面料库最佳匹配</div>
                  {matchResult ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full shadow-lg mb-3 border-4 border-[#141414] relative" style={{ backgroundColor: '#652a55' /* slightly different from target */ }}>
                        <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded border border-[#141414]">
                          {(matchResult.similarity * 100).toFixed(1)}%
                        </div>
                      </div>
                      <div className="text-sm font-medium text-white text-center">{matchResult.name}</div>
                      <div className="text-xs text-emerald-400 font-mono mt-1">{matchResult.material}</div>
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center opacity-30">
                      <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-500 mb-3 flex items-center justify-center">
                        <Layers className="w-6 h-6 text-gray-500" />
                      </div>
                      <div className="text-sm font-medium text-gray-500">等待匹配...</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 下一季主打色预测 */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <TrendingUp className="text-amber-400 w-4 h-4" />
                  <h2 className="text-sm font-semibold text-white">下一季主打色预测 (Predictive Palette)</h2>
                </div>
                <div className="flex bg-[#0a0a0a] rounded-lg p-1 border border-white/5">
                  {['3M', '6M', '12M'].map(span => (
                    <button 
                      key={span}
                      onClick={() => setTimeSpan(span)}
                      className={`px-3 py-1 text-[10px] font-mono rounded-md transition-colors ${timeSpan === span ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-gray-300'}`}
                    >
                      {span}
                    </button>
                  ))}
                </div>
              </div>

              {/* 演进曲线图 Placeholder */}
              <div className="h-48 bg-[#0a0a0a] rounded-xl border border-white/5 mb-6 relative flex items-end p-4">
                <div className="absolute top-4 left-4 text-xs text-gray-500 flex items-center gap-2">
                  <BarChart3 className="w-3 h-3" /> 趋势演进曲线 (Trend Graph)
                </div>
                {isPredicting && (
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0a0a0a]/80 z-20 rounded-xl backdrop-blur-sm">
                    <Loader2 className="w-6 h-6 text-amber-400 animate-spin" />
                  </div>
                )}
                {/* Mock Chart Lines */}
                <div className="w-full h-full flex items-end justify-between gap-2 pt-8">
                  {trendData.map((h, i) => (
                    <div key={i} className="w-full h-full bg-gradient-to-t from-pink-500/20 to-pink-500/5 rounded-t-sm relative group">
                      <div className="absolute bottom-0 w-full bg-pink-500 rounded-t-sm transition-all duration-500" style={{ height: `${h}%`, backgroundColor: selectedColor.hex }}></div>
                      {/* Tooltip */}
                      <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[9px] px-2 py-1 rounded font-mono pointer-events-none transition-opacity z-10">
                        {h}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 智能配色方案 */}
              <div>
                <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-3">智能配色方案 (Smart Harmonies)</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#0a0a0a] p-3 rounded-xl border border-white/5">
                    <div className="text-[10px] text-gray-500 mb-2">同色系搭配 (Monochromatic)</div>
                    <div className="flex h-8 rounded-lg overflow-hidden">
                      <div className="flex-1" style={{ backgroundColor: selectedColor.hex, opacity: 1 }}></div>
                      <div className="flex-1" style={{ backgroundColor: selectedColor.hex, opacity: 0.8 }}></div>
                      <div className="flex-1" style={{ backgroundColor: selectedColor.hex, opacity: 0.6 }}></div>
                      <div className="flex-1" style={{ backgroundColor: selectedColor.hex, opacity: 0.4 }}></div>
                    </div>
                  </div>
                  <div className="bg-[#0a0a0a] p-3 rounded-xl border border-white/5">
                    <div className="text-[10px] text-gray-500 mb-2">互补色搭配 (Complementary)</div>
                    <div className="flex h-8 rounded-lg overflow-hidden">
                      <div className="flex-1" style={{ backgroundColor: selectedColor.hex }}></div>
                      <div className="flex-1" style={{ backgroundColor: '#1a1a1a' }}></div>
                      <div className="flex-1" style={{ backgroundColor: '#D4B895' }}></div>
                      <div className="flex-1" style={{ backgroundColor: '#8A9A86' }}></div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
