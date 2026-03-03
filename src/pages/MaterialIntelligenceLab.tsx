import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shirt, Scan, Layers, Sun, Box, FileText, Download, 
  Maximize, Activity, Sparkles, Sliders, Cpu, ArrowRight,
  Newspaper, ExternalLink, Clock, Loader2, X, Bookmark, Trash2,
  CheckCircle, Heart, Eye, Globe, ShieldCheck
} from 'lucide-react';
import { analyzeMaterial, fetchFabricNews } from '../services/geminiService';
import { useSessionStorage } from '../hooks/useSessionStorage';
import { TrendVisionStorage } from '../services/storageService';

const topFabrics = [
  { name: '粗纺雪尼尔 (Coarse Chenille)', trend: '+32%', prompt: 'texture: coarse chenille, reflectivity: 5%, color: warm neutral', image: 'https://picsum.photos/seed/chenille/400/300' },
  { name: '磨砂麂皮 (Frosted Suede)', trend: '+28%', prompt: 'texture: frosted suede, reflectivity: 12%, color: vintage brown', image: 'https://picsum.photos/seed/suede/400/300' },
  { name: '自然摔纹纳帕皮 (Tumbled Nappa)', trend: '+15%', prompt: 'texture: tumbled nappa leather, reflectivity: 45%, color: deep black', image: 'https://picsum.photos/seed/nappa/400/300' },
  { name: '科技防水涂层 (Tech Coating)', trend: '+41%', prompt: 'texture: matte tech fabric, reflectivity: 20%, color: slate grey', image: 'https://picsum.photos/seed/techcoat/400/300' },
  { name: '立体提花针织 (3D Jacquard)', trend: '+19%', prompt: 'texture: 3d jacquard knit, reflectivity: 8%, color: morandi green', image: 'https://picsum.photos/seed/jacquard/400/300' },
];

const defaultFabricNews = [
  {
    title: "2026 米兰国际家具展：可持续生物基面料成为绝对主角 / 2026 Salone del Mobile: Sustainable Bio-based Fabrics Take Center Stage",
    source: "Dezeen",
    time: "2 小时前 / 2 hours ago",
    tags: ["可持续 / Sustainable", "生物基 / Bio-based"],
    imageSeed: "sustainable",
    content: "在2026年米兰国际家具展上，可持续生物基面料成为了绝对的主角。各大品牌纷纷推出由海藻、蘑菇菌丝体和农业废弃物制成的新型面料，不仅在触感和耐用性上媲美传统材料，更在环保指标上实现了重大突破。这些创新材料的广泛应用标志着家具行业正加速向循环经济转型。 / At the 2026 Salone del Mobile, sustainable bio-based fabrics took center stage. Major brands introduced new fabrics made from seaweed, mushroom mycelium, and agricultural waste, which not only rival traditional materials in touch and durability but also achieve significant breakthroughs in environmental metrics. The widespread application of these innovative materials marks the furniture industry's accelerated transition towards a circular economy."
  },
  {
    title: "新型纳米防污涂层技术突破：让浅色雪尼尔沙发告别清洁焦虑 / Breakthrough in Nano Anti-fouling Coating Technology: Say Goodbye to Cleaning Anxiety for Light-colored Chenille Sofas",
    source: "Material ConneXion",
    time: "5 小时前 / 5 hours ago",
    tags: ["纳米科技 / Nano Tech", "防污 / Anti-fouling"],
    imageSeed: "nanotech",
    content: "一项最新的纳米防污涂层技术取得了重大突破，该技术能够在不改变面料原有触感和透气性的前提下，为浅色雪尼尔等易脏面料提供持久的防污保护。实验表明，经过处理的面料能够有效抵御红酒、咖啡和油渍的渗透，只需用清水轻轻擦拭即可恢复如新，彻底解决了消费者的清洁焦虑。 / A recent breakthrough in nano anti-fouling coating technology provides long-lasting stain protection for easily soiled fabrics like light-colored chenille, without altering the fabric's original touch and breathability. Experiments show that treated fabrics can effectively resist the penetration of red wine, coffee, and oil stains, and can be restored to new with just a gentle wipe using water, completely solving consumers' cleaning anxiety."
  }
];

const masonryFabrics = [
  { 
    id: 1, 
    img: 'https://picsum.photos/seed/velvet/600/400', 
    title: '高定肌理绒', 
    enTitle: 'Haute Texture Velvet',
    tags: ['触感温润', '防猫抓'], 
    height: 'h-64',
    source: 'Pinterest',
    author: 'Kvadrat Design',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=KD',
    likes: '2.4k',
    views: '15k',
    verified: true,
    time: '2h ago'
  },
  { 
    id: 2, 
    img: 'https://picsum.photos/seed/silicone/600/500', 
    title: '生态硅胶皮', 
    enTitle: 'Eco-Silicone Leather',
    tags: ['零甲醛', '易清洁'], 
    height: 'h-80',
    source: 'Instagram',
    author: 'EcoMaterials Lab',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=EM',
    likes: '856',
    views: '5.2k',
    verified: true,
    time: '4h ago'
  },
  { 
    id: 3, 
    img: 'https://picsum.photos/seed/linen/600/400', 
    title: '粗纺亚麻', 
    enTitle: 'Coarse Linen',
    tags: ['透气', '自然褶皱'], 
    height: 'h-56',
    source: 'Xiaohongshu',
    author: 'HomeEsthetics',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=HE',
    likes: '3.1k',
    views: '22k',
    verified: false,
    time: '6h ago'
  },
  { 
    id: 4, 
    img: 'https://picsum.photos/seed/gradienttech/600/500', 
    title: '渐变科技布', 
    enTitle: 'Gradient Tech Fabric',
    tags: ['光影变幻', '耐磨'], 
    height: 'h-72',
    source: 'Behance',
    author: 'FutureTextures',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=FT',
    likes: '1.8k',
    views: '12k',
    verified: true,
    time: '12h ago'
  },
  { 
    id: 5, 
    img: 'https://picsum.photos/seed/vintageleather/600/400', 
    title: '复古油蜡皮', 
    enTitle: 'Vintage Oil Wax Leather',
    tags: ['做旧质感', '越用越亮'], 
    height: 'h-64',
    source: 'Pinterest',
    author: 'LeatherCraft',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=LC',
    likes: '945',
    views: '8.5k',
    verified: true,
    time: '1d ago'
  },
  { 
    id: 6, 
    img: 'https://picsum.photos/seed/3djacquard/600/500', 
    title: '3D立体提花', 
    enTitle: '3D Jacquard',
    tags: ['视觉层次', '高定感'], 
    height: 'h-80',
    source: 'Instagram',
    author: 'VogueInteriors',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=VI',
    likes: '4.2k',
    views: '45k',
    verified: true,
    time: '1d ago'
  },
];

export default function MaterialIntelligenceLab() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useSessionStorage('mil-scanComplete', true);
  const [isMapping, setIsMapping] = useState(false);
  const [mapped, setMapped] = useSessionStorage('mil-mapped', true);
  const [selectedPart, setSelectedPart] = useSessionStorage('mil-selectedPart', 'armrest');
  const [lighting, setLighting] = useSessionStorage('mil-lighting', 'diffuse');
  const [materialData, setMaterialData] = useSessionStorage<any>('mil-materialData', null);
  const [uploadedImage, setUploadedImage] = useSessionStorage<string | null>('mil-uploadedImage', null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const [newsList, setNewsList] = useSessionStorage<any[]>('mil-newsList', defaultFabricNews);
  const [isFetchingNews, setIsFetchingNews] = useState(false);
  const [selectedNews, setSelectedNews] = useState<any | null>(null);

  const [savedMaterials, setSavedMaterials] = useState<{id: string, url: string, name: string}[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (newsList === defaultFabricNews) {
      handleFetchNews();
    }
    loadSavedMaterials();
  }, []);

  const loadSavedMaterials = async () => {
    try {
      const db = await TrendVisionStorage.init();
      const tx = db.transaction(TrendVisionStorage.storeName, "readonly");
      const store = tx.objectStore(TrendVisionStorage.storeName);
      const request = store.getAllKeys();
      
      request.onsuccess = async () => {
        const keys = request.result as string[];
        const materials = await Promise.all(keys.map(async (key) => {
          const url = await TrendVisionStorage.getImageUrl(key);
          return { id: key, url: url || '', name: key };
        }));
        setSavedMaterials(materials.filter(m => m.url !== ''));
      };
    } catch (error) {
      console.error("Failed to load saved materials:", error);
    }
  };

  const handleSaveMaterial = async (imageUrl: string, id: string) => {
    if (!imageUrl) return;
    setIsSaving(true);
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const compressedBlob = await TrendVisionStorage.compressAEPImage(blob);
      await TrendVisionStorage.saveImage(id, compressedBlob);
      await loadSavedMaterials();
    } catch (error) {
      console.error("Failed to save material:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSaved = async (id: string) => {
    try {
      await TrendVisionStorage.deleteImage(id);
      await loadSavedMaterials();
    } catch (error) {
      console.error("Failed to delete material:", error);
    }
  };

  const handleFetchNews = async () => {
    setIsFetchingNews(true);
    try {
      const news = await fetchFabricNews();
      if (news && news.length > 0) {
        setNewsList(news);
      }
    } catch (error) {
      console.error("Failed to fetch news:", error);
    } finally {
      setIsFetchingNews(false);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setScanComplete(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = () => {
    if (!uploadedImage) {
      fileInputRef.current?.click();
      return;
    }
    setIsScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 2000);
  };

  const handleMap = async () => {
    setIsMapping(true);
    setMapped(false);
    
    try {
      const partName = selectedPart === 'armrest' ? '大炮形扶手' : selectedPart === 'base' ? '悬浮底座' : '坐垫';
      const data = await analyzeMaterial("上传的材质图片", partName, uploadedImage || undefined);
      setMaterialData(data);
      setMapped(true);
    } catch (error) {
      console.error("Mapping error:", error);
    } finally {
      setIsMapping(false);
    }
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
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400 mb-4 font-mono uppercase tracking-wider"
            >
              <Shirt size={12} />
              Material Intelligence Lab
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">面料材质全息分析中心</h1>
            <p className="text-gray-400 max-w-2xl text-sm">通过计算机视觉打破品类壁垒，将服装或皮具的高级感精准迁移到沙发设计中，实现“触感数字化”。</p>
          </div>
          
          {/* 简报控制台 */}
          <div className="flex items-center gap-3 bg-[#141414] p-1.5 rounded-lg border border-white/5">
            <div className="px-3 py-2 text-xs text-gray-500 font-mono flex items-center gap-2">
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
              48h 趋势已同步
            </div>
            <div className="w-px h-4 bg-white/10"></div>
            <button className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-md text-xs font-medium flex items-center gap-2 transition-colors shadow-sm">
              <Download className="w-3.5 h-3.5" />
              生成材质简报 PDF
            </button>
          </div>
        </div>

        {/* 行业面料主动收集 (Pinterest Waterfall) */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
              <Layers className="text-cyan-400 w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">行业面料主动收集库</h2>
              <p className="text-xs text-gray-500 mt-0.5">Pinterest 瀑布流展示，实时捕捉全网最新面料材质灵感。</p>
            </div>
          </div>
          
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {masonryFabrics.map((fabric) => (
              <div key={fabric.id} className="break-inside-avoid relative group rounded-xl overflow-hidden bg-[#141414] border border-white/5 hover:border-cyan-500/30 transition-all shadow-lg hover:shadow-cyan-500/10">
                <div className={`w-full ${fabric.height} relative`}>
                  <img 
                    src={fabric.img} 
                    alt={fabric.title} 
                    className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                  
                  {/* Top Bar: Source & Verification */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <div className={`px-2 py-1 rounded-full backdrop-blur-md border flex items-center gap-1.5 text-[10px] font-medium ${
                      fabric.source === 'Pinterest' ? 'bg-red-500/20 border-red-500/30 text-red-100' :
                      fabric.source === 'Instagram' ? 'bg-fuchsia-500/20 border-fuchsia-500/30 text-fuchsia-100' :
                      fabric.source === 'Xiaohongshu' ? 'bg-rose-500/20 border-rose-500/30 text-rose-100' :
                      'bg-blue-500/20 border-blue-500/30 text-blue-100'
                    }`}>
                      <Globe className="w-3 h-3" />
                      {fabric.source}
                    </div>
                    {fabric.verified && (
                      <div className="px-2 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-[10px] flex items-center gap-1 backdrop-blur-md" title="Verified Official Source">
                        <ShieldCheck className="w-3 h-3" />
                        <span className="hidden group-hover:inline">官方认证</span>
                      </div>
                    )}
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-bold text-white mb-0.5 drop-shadow-md">{fabric.title}</h3>
                    <p className="text-[10px] text-gray-400 mb-3 font-mono">{fabric.enTitle}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {fabric.tags.map((tag, idx) => (
                        <span key={idx} className="px-2 py-1 bg-white/10 backdrop-blur-md rounded text-[10px] text-white border border-white/20">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Author & Metrics */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                      <div className="flex items-center gap-2">
                        <img src={fabric.avatar} alt={fabric.author} className="w-5 h-5 rounded-full border border-white/20" />
                        <span className="text-[10px] text-gray-300">{fabric.author}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-gray-400">
                        <span className="flex items-center gap-1"><Heart className="w-3 h-3 text-rose-400" /> {fabric.likes}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3 text-cyan-400" /> {fabric.views}</span>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          
          {/* 第一部分：深度纹理解析与物理建模 */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* 材质扫描仪 & CV 纹理识别引擎 */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col">
              <div className="absolute top-0 left-0 w-48 h-48 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                    <Scan className="text-cyan-400 w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-white">深度纹理解析与物理建模</h2>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">Micro-Texture Analysis</p>
                  </div>
                </div>
              </div>

              {/* 拖拽上传区 */}
              <div 
                onClick={handleScan}
                className="border-2 border-dashed border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all cursor-pointer bg-[#0a0a0a] group relative overflow-hidden mb-6 min-h-[200px]"
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                {isScanning && (
                  <div className="absolute inset-0 bg-cyan-500/10 z-10 flex flex-col items-center justify-center backdrop-blur-sm">
                    <Scan className="w-8 h-8 text-cyan-400 animate-pulse mb-2" />
                    <span className="text-xs text-cyan-300 font-mono">CV Engine Scanning...</span>
                    <div className="absolute top-0 left-0 w-full h-1 bg-cyan-400/50 animate-[scan_2s_ease-in-out_infinite]"></div>
                  </div>
                )}
                <img 
                  src={uploadedImage || "https://picsum.photos/seed/luxurybag/400/300"} 
                  alt="Luxury Bag Sample" 
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity ${!uploadedImage ? 'opacity-40 group-hover:opacity-30' : 'opacity-80'}`}
                  referrerPolicy="no-referrer"
                />
                {!uploadedImage && (
                  <div className="relative z-0 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-[#141414]/80 backdrop-blur flex items-center justify-center mb-3 border border-white/10 group-hover:scale-110 transition-transform">
                      <Maximize className="w-4 h-4 text-gray-400 group-hover:text-cyan-400" />
                    </div>
                    <p className="text-sm text-white font-medium drop-shadow-md">点击上传服装或皮包图片</p>
                    <p className="text-xs text-gray-300 mt-1 drop-shadow-md">自动解析物理参数与纹理特征</p>
                  </div>
                )}
              </div>

              {/* 物理属性解构 */}
              <div className={`transition-all duration-500 ${scanComplete ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4'}`}>
                <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Sliders className="w-3.5 h-3.5" />
                  物理属性解构 (Physical Attributes)
                </h3>
                <div className="space-y-4 bg-[#0a0a0a] p-4 rounded-xl border border-white/5">
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-300">光泽度 (Luster)</span>
                      <span className="text-cyan-400 font-mono">{materialData ? materialData.luster : 15}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full rounded-full transition-all duration-1000" style={{ width: scanComplete ? `${materialData ? materialData.luster : 15}%` : '0%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-300">粗糙度 (Roughness)</span>
                      <span className="text-amber-400 font-mono">{materialData ? materialData.roughness : 78}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full transition-all duration-1000 delay-100" style={{ width: scanComplete ? `${materialData ? materialData.roughness : 78}%` : '0%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1.5">
                      <span className="text-gray-300">视觉垂感 (Visual Drape)</span>
                      <span className="text-emerald-400 font-mono">{materialData ? materialData.drape : 42}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full transition-all duration-1000 delay-200" style={{ width: scanComplete ? `${materialData ? materialData.drape : 42}%` : '0%' }}></div>
                    </div>
                  </div>
                </div>

                {/* AEP 三级特征提取 */}
                <div className="mt-4 flex items-center justify-between bg-cyan-500/5 border border-cyan-500/20 p-3 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs text-gray-300">AEP 三级材质编码</span>
                  </div>
                  <span className="text-xs font-mono text-cyan-300 bg-cyan-500/20 px-2 py-1 rounded border border-cyan-500/30">
                    AEP-MAT-SUE-089 (磨砂麂皮)
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* 第二部分：趋势映射与跨界设计输出 */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 映射实验室 & 实时渲染 */}
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 relative overflow-hidden h-full flex flex-col">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none"></div>
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                    <Layers className="text-indigo-400 w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-white">趋势映射与跨界设计输出</h2>
                    <p className="text-xs text-gray-500 font-mono mt-0.5">Trend Mapping & Briefing</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 flex-1">
                {/* Controls */}
                <div className="w-full md:w-1/3 flex flex-col gap-4">
                  <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5">
                    <label className="block text-xs font-medium text-gray-400 mb-3">目标结构件 (AEP L2)</label>
                    <div className="space-y-2">
                      {['armrest', 'base', 'cushion'].map(part => (
                        <button 
                          key={part}
                          onClick={() => setSelectedPart(part)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${selectedPart === part ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 'bg-[#141414] text-gray-400 border border-white/5 hover:bg-white/5'}`}
                        >
                          {part === 'armrest' ? '扶手 (Armrest)' : part === 'base' ? '底座 (Base)' : '坐垫 (Cushion)'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#0a0a0a] p-4 rounded-xl border border-white/5">
                    <label className="block text-xs font-medium text-gray-400 mb-3 flex items-center gap-2">
                      <Sun className="w-3.5 h-3.5" /> 光影模拟
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['diffuse', 'studio'].map(light => (
                        <button 
                          key={light}
                          onClick={() => setLighting(light)}
                          className={`px-2 py-1.5 rounded-md text-[10px] transition-colors ${lighting === light ? 'bg-white/10 text-white' : 'bg-[#141414] text-gray-500 hover:text-gray-300'}`}
                        >
                          {light === 'diffuse' ? '45° 漫反射' : '影棚聚光'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={handleMap}
                    disabled={isMapping || !scanComplete}
                    className="w-full mt-auto py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-600/50 text-white rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                  >
                    {isMapping ? <Activity className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    一键跨界映射
                  </button>
                </div>

                {/* Render Preview */}
                <div className="w-full md:w-2/3 bg-[#0a0a0a] rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center min-h-[240px]">
                  {isMapping ? (
                    <div className="flex flex-col items-center gap-3">
                      <Loader2 className="w-8 h-8 text-indigo-400 animate-spin" />
                      <span className="text-xs text-indigo-300 font-mono">Gemini 3.1 Pro Analyzing Material...</span>
                    </div>
                  ) : mapped ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0">
                      <img 
                        src={
                          selectedPart === 'armrest' 
                            ? "https://picsum.photos/seed/armrestfocus/600/400" // Armrest focus
                            : selectedPart === 'base'
                            ? "https://picsum.photos/seed/basefocus/600/400" // Base focus
                            : "https://picsum.photos/seed/cushionfocus/600/400" // Cushion focus
                        } 
                        alt="Mapped Sofa Part" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-lg max-w-[80%]">
                        <div className="text-[10px] text-gray-400 mb-0.5">实时渲染预览</div>
                        <div className="text-xs text-white font-mono flex items-center gap-2 mb-1">
                          AEP-MAT-SUE-089 <ArrowRight className="w-3 h-3 text-gray-500" /> {selectedPart.toUpperCase()}
                        </div>
                        {materialData && (
                          <div className="text-[10px] text-indigo-300 leading-tight">
                            {materialData.description}
                          </div>
                        )}
                      </div>
                      
                      <div className="absolute top-3 right-3 flex gap-2">
                        <button 
                          onClick={() => handleSaveMaterial(
                            selectedPart === 'armrest' 
                              ? "https://picsum.photos/seed/armrestfocus/600/400" 
                              : selectedPart === 'base'
                              ? "https://picsum.photos/seed/basefocus/600/400" 
                              : "https://picsum.photos/seed/cushionfocus/600/400",
                            `AEP-${selectedPart.toUpperCase()}-${Date.now()}`
                          )}
                          disabled={isSaving}
                          className="p-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-lg text-white hover:text-indigo-400 transition-colors"
                          title="保存到材质库"
                        >
                          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Bookmark className="w-4 h-4" />}
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-xs text-gray-600 font-mono">Waiting for mapping execution...</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 自动化材质简报区 */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20">
              <FileText className="text-emerald-400 w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">自动化材质简报 (Material Briefing)</h2>
              <p className="text-xs text-gray-500 font-mono mt-0.5">Top 5 Trending Fabrics & AIGC Prompts</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topFabrics.map((fabric, idx) => (
              <div key={idx} className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden hover:border-emerald-500/30 transition-colors group flex flex-col">
                <div className="h-40 overflow-hidden relative">
                  <img src={fabric.image} alt={fabric.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div className="text-sm font-medium text-white shadow-sm max-w-[70%] leading-tight">{fabric.name}</div>
                    <div className="text-xs text-emerald-400 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded backdrop-blur-sm border border-emerald-500/20">{fabric.trend}</div>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col">
                  <div className="text-[10px] text-gray-500 mb-1.5 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-emerald-500/70" />
                    AIGC 标准化指令卡
                  </div>
                  <div className="bg-[#141414] rounded-lg p-2.5 border border-white/5 font-mono text-[10px] text-emerald-300/80 leading-relaxed group-hover:text-emerald-300 transition-colors flex-1">
                    {fabric.prompt}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 材质收藏库 (Saved Materials Library) */}
        {savedMaterials.length > 0 && (
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                  <Bookmark className="text-indigo-400 w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-white">我的材质收藏库</h2>
                  <p className="text-xs text-gray-500 font-mono mt-0.5">Saved High-Res Material Library (IndexedDB)</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {savedMaterials.map((material) => (
                <div key={material.id} className="group relative aspect-square rounded-xl overflow-hidden border border-white/5 bg-[#0a0a0a]">
                  <img 
                    src={material.url} 
                    alt={material.name} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                    <div className="text-[10px] text-white font-mono truncate mb-2">{material.name}</div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => window.open(material.url, '_blank')}
                        className="flex-1 py-1 bg-white/10 hover:bg-white/20 rounded text-[10px] text-white transition-colors"
                      >
                        查看
                      </button>
                      <button 
                        onClick={() => handleDeleteSaved(material.id)}
                        className="p-1 bg-rose-500/20 hover:bg-rose-500/40 rounded text-rose-400 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 行业面料前沿资讯区 */}
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none"></div>
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                <Newspaper className="text-cyan-400 w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">行业面料前沿资讯</h2>
                <p className="text-xs text-gray-500 font-mono mt-0.5">Industry Fabric Insights & News</p>
              </div>
            </div>
            <button 
              onClick={handleFetchNews}
              disabled={isFetchingNews}
              className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors disabled:opacity-50"
            >
              {isFetchingNews ? <Loader2 className="w-3 h-3 animate-spin" /> : <Activity className="w-3 h-3" />}
              {isFetchingNews ? '收集更新中...' : '自动收集最新资讯'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {newsList.map((news, idx) => (
              <div 
                key={idx} 
                onClick={() => setSelectedNews(news)}
                className="bg-[#0a0a0a] border border-white/5 rounded-xl overflow-hidden hover:border-cyan-500/30 group transition-all duration-300 flex flex-col cursor-pointer"
              >
                <div className="h-32 overflow-hidden relative">
                  <img 
                    src={`https://picsum.photos/seed/${news.imageSeed || 'fabric' + idx}/400/250`} 
                    alt="News thumbnail" 
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[9px] text-gray-300 flex items-center gap-1 border border-white/10">
                    <Clock className="w-2.5 h-2.5" /> {news.time}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {news.tags.map((tag: string, i: number) => (
                      <span key={i} className="px-1.5 py-0.5 rounded bg-white/5 text-gray-400 text-[9px] border border-white/10">
                        {tag.split('/')[0].trim()}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-sm font-medium text-white leading-snug mb-3 group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {news.title.split('/')[0].trim()}
                  </h3>
                  <div className="mt-auto flex items-center justify-between pt-3 border-t border-white/5">
                    <span className="text-[10px] text-gray-500 font-mono">{news.source}</span>
                    <ExternalLink className="w-3 h-3 text-gray-600 group-hover:text-cyan-400 transition-colors" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* News Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedNews(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#141414] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="relative h-48 sm:h-64 shrink-0">
                <img 
                  src={`https://picsum.photos/seed/${selectedNews.imageSeed || 'fabric'}/800/400`} 
                  alt="News header" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] to-transparent"></div>
                <button 
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white border border-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="p-6 sm:p-8 overflow-y-auto custom-scrollbar">
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedNews.tags.map((tag: string, i: number) => (
                    <span key={i} className="px-2 py-1 rounded bg-cyan-500/10 text-cyan-400 text-[10px] border border-cyan-500/20">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">
                  {selectedNews.title.split('/')[0].trim()}
                </h2>
                {selectedNews.title.includes('/') && (
                  <h3 className="text-sm text-gray-400 mb-6 font-mono">
                    {selectedNews.title.split('/')[1].trim()}
                  </h3>
                )}
                
                <div className="flex items-center gap-4 text-xs text-gray-500 font-mono mb-8 pb-4 border-b border-white/5">
                  <span className="flex items-center gap-1.5"><Newspaper className="w-3.5 h-3.5" /> {selectedNews.source}</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" /> {selectedNews.time}</span>
                </div>
                
                <div className="prose prose-invert prose-sm max-w-none">
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                    {selectedNews.content.split('/')[0].trim()}
                  </p>
                  {selectedNews.content.includes('/') && (
                    <p className="text-gray-500 leading-relaxed text-xs sm:text-sm mt-4 font-mono">
                      {selectedNews.content.split('/')[1].trim()}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
