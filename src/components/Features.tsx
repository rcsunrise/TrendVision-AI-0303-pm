import React from 'react';
import { motion } from 'motion/react';
import { Globe, Layers, PenTool, Palette, Shirt } from 'lucide-react';

const features = [
  {
    icon: <Globe className="w-6 h-6 text-indigo-400" />,
    title: '全平台趋势抓取',
    subtitle: 'Scraping & Analysis',
    description: '自动分析Pinterest和针对中国市场的小红书内容。利用CLIP等视觉-语言模型（VLM），将“极简风格”、“马戏团美学”等关键词与具体的视觉元素进行关联。',
    descriptionEn: 'Automatically analyzes content from Pinterest and Xiaohongshu (for the Chinese market). Utilizes Vision-Language Models (VLM) like CLIP to associate keywords such as "Minimalist Style" and "Circus Aesthetics" with specific visual elements.',
  },
  {
    icon: <Layers className="w-6 h-6 text-emerald-400" />,
    title: '审美特征库构建',
    subtitle: 'Aesthetic Feature Library',
    description: '借鉴学术界对明式家具审美特征的编码方法，将现代沙发的扶手、底座、材质、配色进行多维特征提取（AEP模型）。',
    descriptionEn: 'Drawing on academic encoding methods for Ming-style furniture aesthetic features, it performs multi-dimensional feature extraction (AEP model) on the armrests, bases, materials, and color schemes of modern sofas.',
  },
  {
    icon: <PenTool className="w-6 h-6 text-amber-400" />,
    title: '生成式设计助手',
    subtitle: 'Generative Design Assistant',
    description: '允许设计师输入“研发下一代革命性扶手”等提示词，由AI生成数以百计的可行方案供筛选。',
    descriptionEn: 'Allows designers to input prompts like "develop the next generation of revolutionary armrests," with AI generating hundreds of viable solutions for selection.',
  },
  {
    icon: <Palette className="w-6 h-6 text-pink-400" />,
    title: '色彩趋势收集分析',
    subtitle: 'Color Trend Analysis',
    description: '实时追踪全球各大时装周、社交媒体及流行文化中的色彩变化，利用AI提取高频色板，预测下一季主打色系与色彩搭配方案。',
    descriptionEn: 'Real-time tracking of color changes across global fashion weeks, social media, and pop culture. Uses AI to extract high-frequency color palettes and predict next season\'s main color schemes and matching solutions.',
  },
  {
    icon: <Shirt className="w-6 h-6 text-cyan-400" />,
    title: '面料材质分析',
    subtitle: 'Material & Fabric Analysis',
    description: '针对服装、皮包、挂包等品类，通过计算机视觉技术深度解析面料纹理、光泽度与物理特性，辅助设计师进行材质创新与跨界融合。',
    descriptionEn: 'Targeting categories like clothing, leather bags, and satchels, it deeply analyzes fabric textures, luster, and physical properties through computer vision technology, assisting designers in material innovation and cross-boundary fusion.',
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">核心功能模块 <span className="text-xl text-gray-500 font-normal block mt-2">Core Functional Modules</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            从数据采集到特征提取，再到最终的方案生成，TrendVision AI 覆盖了产品创新的全生命周期。
            <span className="block text-sm mt-2 opacity-70">From data collection to feature extraction, and finally to solution generation, TrendVision AI covers the entire lifecycle of product innovation.</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#141414] border border-white/5 rounded-2xl p-8 hover:bg-[#1a1a1a] transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-1">{feature.title}</h3>
              <p className="text-sm text-indigo-400/80 mb-4 font-mono">{feature.subtitle}</p>
              <p className="text-gray-400 leading-relaxed mb-3">
                {feature.description}
              </p>
              <p className="text-gray-500 text-xs leading-relaxed italic">
                {feature.descriptionEn}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
