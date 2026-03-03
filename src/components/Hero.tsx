import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-[#0a0a0a] to-[#0a0a0a] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-indigo-300 mb-8"
        >
          <Sparkles size={14} />
          <span>解决“创新乏力”的终极方案 / The Ultimate Solution to "Innovation Fatigue"</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6"
        >
          TrendVision <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">AI</span>
          <br />
          <span className="text-3xl md:text-5xl text-gray-400 font-medium mt-4 block">趋势洞察系统 / Trend Insight System</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg text-gray-400 mb-10"
        >
          通过对全球社交媒体、电商平台进行实时监控，自动输出设计简报。将抽象的审美趋势转化为具象的视觉元素，赋能下一代革命性产品设计。
          <br />
          <span className="text-sm mt-2 block opacity-70">By monitoring global social media and e-commerce platforms in real-time, it automatically outputs design briefs. It transforms abstract aesthetic trends into concrete visual elements, empowering the design of the next generation of revolutionary products.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-gray-100 transition-colors flex items-center gap-2">
            开始洞察趋势 / Start Insight
            <ArrowRight size={18} />
          </button>
          <button className="px-8 py-4 rounded-full bg-white/5 text-white font-medium hover:bg-white/10 transition-colors border border-white/10">
            查看演示简报 / View Demo Brief
          </button>
        </motion.div>
      </div>
    </section>
  );
}
