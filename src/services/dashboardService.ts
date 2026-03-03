import { Droplet, Layers, Box, TrendingUp, ArrowUpRight, Activity } from 'lucide-react';

export interface FabricTrend {
  id: string;
  name: string;
  enName: string;
  heat: number;
  trend: string;
  imageUrl: string;
  physicalParams: {
    luster: number; // 0-100
    roughness: number; // 0-100
    drape: number; // 0-100
  };
  newsLink: string;
  newsTitle: string;
}

export interface ColorTrend {
  id: string;
  name: string;
  hex: string;
  matchScore: number; // Cosine similarity with library
  growthForecast: number; // Percentage
  quarterlyData: number[]; // For sparkline
  trendQuadrant: string; // e.g., "Seasonal Explosion", "Avant-garde Experiment"
}

export interface RadarDataPoint {
  subject: string;
  A: number;
  fullMark: number;
}

export interface AppearanceTrendData {
  radarData: RadarDataPoint[];
  trends: AppearanceTrend[];
}

export interface AppearanceTrend {
  id: string;
  title: string;
  platform: 'Xiaohongshu' | 'Pinterest' | 'Instagram';
  aepFeatures: {
    l1: string;
    l2: string;
    l3: string;
  };
  fuzzyTerm: string; // e.g., "Lazy feel"
  mappedTag: string; // e.g., "Floor-standing base"
  innovationScore: number; // 0-100
  imageUrl: string;
}

export interface TrendCard {
  id: string;
  title: string;
  imageUrl: string;
  source: 'Pinterest' | 'Xiaohongshu' | 'FashionWeek' | 'Instagram';
  level: 'A' | 'B';
  gridSpan: '2x2' | '2x1' | '1x1';
  trendIncrement: number;
  innovationAlert: boolean;
  aep: {
    l1: string;
    l2: string;
    l3: string;
  };
  priority: 'High' | 'Normal';
  link: string;
}

// Functional Trend Prober Interfaces

export interface InvisibleTechAnalytics {
  interaction: {
    touchPercentage: number;
    hardwarePercentage: number;
    trendDescription: string;
  };
  interfaceAesthetics: {
    typeC: number; // Score 0-100
    wireless: number; // Score 0-100
    wiring: number; // Score 0-100
    trendDescription: string;
  };
}

export interface DynamicProfileData {
  maxDeployedLength: number; // cm
  zeroWallCompatibilityScore: number; // 0-100
  cosineSimilarity: number; // 0-100 (Deviation from minimalist baseline)
  isZeroWallCompatible: boolean;
}

export interface FunctionalRadarData {
  radarData: {
    subject: string;
    current: number;
    waterline: number;
    fullMark: number;
  }[];
  innovationAlert: boolean;
  alertMessage?: string;
}

export interface MaterialSuitabilityData {
  id: string;
  name: string;
  drape: number;
  roughness: number;
  wrinkleRiskScore: number; // 0-100
  wrinkleRiskLevel: 'Low' | 'Medium' | 'High';
  suitabilityScore: number; // 0-100
  advice: string;
}

// Mock Data Generators for Functional Trend Prober

export const getInvisibleTechAnalytics = (): InvisibleTechAnalytics => ({
  interaction: {
    touchPercentage: 68,
    hardwarePercentage: 32,
    trendDescription: '触控面板正逐渐向“面料下隐藏”演变，复古拨杆作为审美点缀回潮。'
  },
  interfaceAesthetics: {
    typeC: 85,
    wireless: 45,
    wiring: 92,
    trendDescription: '电源线出线口隐蔽性设计成为高端标配。'
  }
});

export const getDynamicProfileData = (): DynamicProfileData => ({
  maxDeployedLength: 165,
  zeroWallCompatibilityScore: 98,
  cosineSimilarity: 88,
  isZeroWallCompatible: true
});

export const getFunctionalRadarData = (): FunctionalRadarData => ({
  radarData: [
    { subject: '隐形触控', current: 120, waterline: 110, fullMark: 150 },
    { subject: '大炮形扶手', current: 98, waterline: 130, fullMark: 150 },
    { subject: '零靠墙结构', current: 86, waterline: 130, fullMark: 150 },
    { subject: '亲肤涂层', current: 99, waterline: 100, fullMark: 150 },
    { subject: '复古拨杆', current: 85, waterline: 90, fullMark: 150 },
    { subject: '隐藏走线', current: 65, waterline: 85, fullMark: 150 },
  ],
  innovationAlert: true,
  alertMessage: '监测到“大炮形扶手+隐形触控”组合触发高创新度预警'
});

export const getMaterialSuitabilityData = (): MaterialSuitabilityData[] => [
  { 
    id: 'm1', 
    name: '高精密雪尼尔', 
    drape: 8.5, 
    roughness: 4.2, 
    wrinkleRiskScore: 85, 
    wrinkleRiskLevel: 'High', 
    suitabilityScore: 65, 
    advice: '频繁伸缩易产生永久性折痕，建议增加复合底布。' 
  },
  { 
    id: 'm2', 
    name: '科技布 (硅胶皮)', 
    drape: 6.0, 
    roughness: 2.1, 
    wrinkleRiskScore: 20, 
    wrinkleRiskLevel: 'Low', 
    suitabilityScore: 92, 
    advice: '极佳的抗皱性和回弹性，适合零靠墙结构。' 
  },
  { 
    id: 'm3', 
    name: '磨砂真皮', 
    drape: 5.5, 
    roughness: 3.5, 
    wrinkleRiskScore: 55, 
    wrinkleRiskLevel: 'Medium', 
    suitabilityScore: 78, 
    advice: '需注意长期折叠处的皮面开裂风险，建议做油蜡处理。' 
  },
  { 
    id: 'm4', 
    name: '三防亚麻', 
    drape: 7.2, 
    roughness: 6.8, 
    wrinkleRiskScore: 90, 
    wrinkleRiskLevel: 'High', 
    suitabilityScore: 55, 
    advice: '硬度较高，不适合复杂折叠，建议用于固定面。' 
  }
];

export const getWaterfallStream = (): TrendCard[] => [
  {
    id: 'w1',
    title: '零重力专业躺椅 (Zero-Gravity Recliner Pro)',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=800&auto=format&fit=crop',
    source: 'FashionWeek',
    level: 'A',
    gridSpan: '2x2',
    trendIncrement: 45,
    innovationAlert: true,
    aep: {
      l1: '未来科技 (Future Tech)',
      l2: '双电机零重力机构 (Dual-Motor Zero-G)',
      l3: '生物皮 / 隐藏式控制 (Bio-Leather)'
    },
    priority: 'High',
    link: 'https://www.milanodesignweek.com'
  },
  {
    id: 'w2',
    title: '隐藏式脚托模块化沙发 (Hidden Footrest Modular)',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=800&auto=format&fit=crop',
    source: 'Pinterest',
    level: 'A',
    gridSpan: '2x1',
    trendIncrement: 32,
    innovationAlert: false,
    aep: {
      l1: '意式极简 (Italian Minimalist)',
      l2: '隐形伸缩五金 (Invisible Hardware)',
      l3: '哑光雪尼尔 / 极窄扶手 (Matte Chenille)'
    },
    priority: 'Normal',
    link: 'https://www.pinterest.com'
  },
  {
    id: 'w3',
    title: '语音智控沙发 (Voice-Activated Smart Sofa)',
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=600&auto=format&fit=crop',
    source: 'Xiaohongshu',
    level: 'B',
    gridSpan: '1x1',
    trendIncrement: 28,
    innovationAlert: true,
    aep: {
      l1: '智能家居集成 (Smart Home)',
      l2: '语音控制模块 (Voice Module)',
      l3: '防污科技布 (Tech Fabric)'
    },
    priority: 'High',
    link: 'https://www.xiaohongshu.com'
  },
  {
    id: 'w4',
    title: '紧凑型零靠墙沙发 (Compact Wall-Hugger)',
    imageUrl: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=600&auto=format&fit=crop',
    source: 'Instagram',
    level: 'B',
    gridSpan: '1x1',
    trendIncrement: 15,
    innovationAlert: false,
    aep: {
      l1: '都市紧凑型 (Urban Compact)',
      l2: '零靠墙躺位 (Zero-Wall)',
      l3: '高密度海绵 (High-Density Foam)'
    },
    priority: 'Normal',
    link: 'https://www.instagram.com'
  },
  {
    id: 'w5',
    title: '热敷按摩集成沙发 (Massage & Heat Integration)',
    imageUrl: 'https://images.unsplash.com/photo-1512212621149-107ffe572d2f?q=80&w=600&auto=format&fit=crop',
    source: 'Pinterest',
    level: 'B',
    gridSpan: '1x1',
    trendIncrement: 12,
    innovationAlert: false,
    aep: {
      l1: '健康养生 (Wellness)',
      l2: '理疗模块 (Therapeutic)',
      l3: '透气亚麻混纺 (Linen Blend)'
    },
    priority: 'Normal',
    link: 'https://www.pinterest.com'
  },
  {
    id: 'w6',
    title: '多功能变形沙发床 (Convertible Sleeper Motion)',
    imageUrl: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?q=80&w=600&auto=format&fit=crop',
    source: 'Xiaohongshu',
    level: 'A',
    gridSpan: '2x1',
    trendIncrement: 38,
    innovationAlert: false,
    aep: {
      l1: '多功能 (Multi-Functional)',
      l2: '一键变形 (One-Touch)',
      l3: '耐磨梭织面料 (Durable Woven)'
    },
    priority: 'Normal',
    link: 'https://www.xiaohongshu.com'
  },
  {
    id: 'w7',
    title: '极简主义宠物沙发 (Minimalist Pet Sofa)',
    imageUrl: 'https://picsum.photos/seed/petsofa/600/600',
    source: 'Xiaohongshu',
    level: 'B',
    gridSpan: '1x1',
    trendIncrement: 18,
    innovationAlert: false,
    aep: {
      l1: '人宠共居 (Pet-Friendly)',
      l2: '防抓面料 (Scratch-Resistant)',
      l3: '易拆洗结构 (Washable)'
    },
    priority: 'Normal',
    link: 'https://www.xiaohongshu.com'
  },
  {
    id: 'w8',
    title: '未来主义流体躺椅 (Futuristic Fluid Lounge)',
    imageUrl: 'https://picsum.photos/seed/fluidchair/800/800',
    source: 'Instagram',
    level: 'A',
    gridSpan: '2x2',
    trendIncrement: 52,
    innovationAlert: true,
    aep: {
      l1: '参数化设计 (Parametric)',
      l2: '3D打印一体成型 (3D Printed)',
      l3: '光敏变色材料 (Photochromic)'
    },
    priority: 'High',
    link: 'https://www.instagram.com'
  },
  {
    id: 'w9',
    title: '可持续海藻纤维面料 (Algae Fiber Fabric)',
    imageUrl: 'https://picsum.photos/seed/algaefabric/800/400',
    source: 'FashionWeek',
    level: 'A',
    gridSpan: '2x1',
    trendIncrement: 41,
    innovationAlert: true,
    aep: {
      l1: '生物设计 (Bio-Design)',
      l2: '可降解材料 (Biodegradable)',
      l3: '天然染色 (Natural Dye)'
    },
    priority: 'Normal',
    link: 'https://www.fashionweek.com'
  },
  {
    id: 'w10',
    title: '全息投影交互茶几 (Holographic Coffee Table)',
    imageUrl: 'https://picsum.photos/seed/hologramtable/800/400',
    source: 'Pinterest',
    level: 'B',
    gridSpan: '2x1',
    trendIncrement: 36,
    innovationAlert: false,
    aep: {
      l1: '沉浸式体验 (Immersive)',
      l2: '触控投影 (Touch Projection)',
      l3: '钢化玻璃 (Tempered Glass)'
    },
    priority: 'Normal',
    link: 'https://www.pinterest.com'
  }
];

export const getHotFabrics = (): FabricTrend[] => [
  {
    id: 'f1',
    name: '粗纺雪尼尔',
    enName: 'Coarse Chenille',
    heat: 98,
    trend: '+35%',
    imageUrl: 'https://picsum.photos/seed/chenille/400/300',
    physicalParams: { luster: 15, roughness: 85, drape: 60 },
    newsLink: '#',
    newsTitle: '2026 米兰家具展：生物基粗纺面料成新宠'
  },
  {
    id: 'f2',
    name: '磨砂麂皮',
    enName: 'Matte Suede',
    heat: 92,
    trend: '+22%',
    imageUrl: 'https://picsum.photos/seed/suede/400/300',
    physicalParams: { luster: 5, roughness: 40, drape: 45 },
    newsLink: '#',
    newsTitle: '复古风潮回归：磨砂质感在高端市场的应用'
  },
  {
    id: 'f3',
    name: '3D 提花织物',
    enName: '3D Jacquard',
    heat: 88,
    trend: '+18%',
    imageUrl: 'https://picsum.photos/seed/jacquard/400/300',
    physicalParams: { luster: 45, roughness: 70, drape: 30 },
    newsLink: '#',
    newsTitle: '立体触感：视觉与触觉的双重体验'
  },
  {
    id: 'f4',
    name: '高精密科技布',
    enName: 'Tech Fabric',
    heat: 85,
    trend: '+15%',
    imageUrl: 'https://picsum.photos/seed/techfabric/400/300',
    physicalParams: { luster: 60, roughness: 20, drape: 80 },
    newsLink: '#',
    newsTitle: '易理打理：年轻家庭的首选面料'
  },
  {
    id: 'f5',
    name: '重磅亚麻',
    enName: 'Heavy Linen',
    heat: 78,
    trend: '+10%',
    imageUrl: 'https://picsum.photos/seed/linen/400/300',
    physicalParams: { luster: 10, roughness: 65, drape: 55 },
    newsLink: '#',
    newsTitle: '自然主义：回归材质本真的生活方式'
  }
];

export const getColorTrends = (): ColorTrend[] => [
  {
    id: 'c1',
    name: '勃艮第红',
    hex: '#6B2D5C',
    matchScore: 92,
    growthForecast: 24,
    quarterlyData: [40, 55, 70, 92],
    trendQuadrant: '季节性爆发色'
  },
  {
    id: 'c2',
    name: '抹茶绿',
    hex: '#8A9A5B',
    matchScore: 85,
    growthForecast: 18,
    quarterlyData: [30, 45, 60, 85],
    trendQuadrant: '持续增长色'
  },
  {
    id: 'c3',
    name: '陶土棕',
    hex: '#A0522D',
    matchScore: 88,
    growthForecast: 15,
    quarterlyData: [50, 60, 75, 88],
    trendQuadrant: '经典回归色'
  },
  {
    id: 'c4',
    name: '静谧蓝',
    hex: '#4B6EAF',
    matchScore: 78,
    growthForecast: 12,
    quarterlyData: [60, 65, 70, 78],
    trendQuadrant: '前瞻实验色'
  }
];

export const getAppearanceTrends = (): AppearanceTrendData => {
  return {
    radarData: [
      { subject: '科技 (Tech)', A: 65, fullMark: 150 },
      { subject: '功能 (Function)', A: 98, fullMark: 150 },
      { subject: '复古 (Retro)', A: 86, fullMark: 150 },
      { subject: '色彩 (Color)', A: 85, fullMark: 150 },
      { subject: '材质 (Material)', A: 99, fullMark: 150 },
      { subject: '极简 (Minimalist)', A: 120, fullMark: 150 },
    ],
    trends: [
      {
        id: 'a1',
        title: '云朵包裹感',
        platform: 'Xiaohongshu',
        aepFeatures: { l1: '意式极简', l2: '大炮形扶手', l3: '高回弹海绵' },
        fuzzyTerm: '慵懒感',
        mappedTag: '落地式底座 + 无扶手模块',
        innovationScore: 95,
        imageUrl: 'https://picsum.photos/seed/cloudsofa/400/300'
      },
      {
        id: 'a2',
        title: '悬浮几何',
        platform: 'Pinterest',
        aepFeatures: { l1: '包豪斯', l2: '悬浮底座', l3: '金属骨架' },
        fuzzyTerm: '未来感',
        mappedTag: '内收底座 + 极薄扶手',
        innovationScore: 88,
        imageUrl: 'https://picsum.photos/seed/floatingsofa/400/300'
      },
      {
        id: 'a3',
        title: '复古模块化',
        platform: 'Instagram',
        aepFeatures: { l1: '复古南洋', l2: '模块化组合', l3: '实木框架' },
        fuzzyTerm: '松弛感',
        mappedTag: '低矮靠背 + 宽大坐深',
        innovationScore: 82,
        imageUrl: 'https://picsum.photos/seed/retrosofa/400/300'
      }
    ]
  };
};
