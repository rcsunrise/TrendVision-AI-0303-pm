import React from 'react';
import { motion } from 'motion/react';
import { Hash, Layers, Cpu, Database } from 'lucide-react';

export default function AEPIntroduction() {
  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 md:flex md:items-end md:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono mb-4">
              <Database className="w-3.5 h-3.5" />
              AEP SYSTEM
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              AEP数字编码：从“感性美学”到“理性指令”
              <span className="block text-lg text-gray-500 font-normal mt-2">AEP Digital Encoding: From "Sensory Aesthetics" to "Rational Directives"</span>
            </h2>
            <p className="text-gray-400 leading-relaxed">
              AEP (Aesthetic Elements of ProductAEP 的全称是 Aesthetic Elements of Product（产品审美特征元）) 编码是本系统的核心语言。它旨在将传统设计中模糊的感性描述（如“要一种高级的支撑感”）拆解为三级标准化的数字标签，作为 AI 生成的精准导航：
            </p>
            <p className="text-gray-500 text-sm mt-2 italic">
              The AEP (Aesthetic Elements of Product) encoding is the core language of this system. It aims to deconstruct vague sensory descriptions in traditional design (e.g., "needs a premium sense of support") into a three-level standardized digital tag system, serving as precise navigation for AI generation:
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* L1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#141414] border border-white/5 rounded-2xl p-8 relative overflow-hidden group hover:border-indigo-500/30 transition-colors"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-2xl rounded-full pointer-events-none group-hover:bg-indigo-500/10 transition-colors"></div>
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center mb-6 border border-indigo-500/20">
              <Hash className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">一级编码（风格锚位）</h3>
            <h4 className="text-xs text-indigo-400 font-mono mb-4">Level 1: Style Anchor</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              锁定设计的整体基调（如：现代极简、复古包豪斯、奶油风）。它决定了 AI 生成方案的“审美底色”。
            </p>
            <p className="text-gray-500 text-xs leading-relaxed italic">
              Locks in the overall tone of the design (e.g., Modern Minimalist, Retro Bauhaus, Cream Style). It determines the "aesthetic base color" of the AI-generated solutions.
            </p>
          </motion.div>

          {/* L2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#141414] border border-white/5 rounded-2xl p-8 relative overflow-hidden group hover:border-emerald-500/30 transition-colors"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-2xl rounded-full pointer-events-none group-hover:bg-emerald-500/10 transition-colors"></div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20">
              <Layers className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">二级编码（核心结构位）</h3>
            <h4 className="text-xs text-emerald-400 font-mono mb-4">Level 2: Core Structure</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              定义沙发的物理组件几何形态，如<strong className="text-white font-semibold">“大炮形扶手”</strong>或特定的底座结构。这是确保设计“可落地、可建模”的关键。
            </p>
            <p className="text-gray-500 text-xs leading-relaxed italic">
              Defines the geometric form of the sofa's physical components, such as the <strong className="text-gray-300">"cannon-shaped armrest"</strong> or specific base structures. This is key to ensuring the design is "implementable and modelable."
            </p>
          </motion.div>

          {/* L3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#141414] border border-white/5 rounded-2xl p-8 relative overflow-hidden group hover:border-pink-500/30 transition-colors"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 blur-2xl rounded-full pointer-events-none group-hover:bg-pink-500/10 transition-colors"></div>
            <div className="w-12 h-12 rounded-xl bg-pink-500/10 flex items-center justify-center mb-6 border border-pink-500/20">
              <Cpu className="w-6 h-6 text-pink-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">三级编码（工艺细节位）</h3>
            <h4 className="text-xs text-pink-400 font-mono mb-4">Level 3: Craft Details</h4>
            <p className="text-gray-400 text-sm leading-relaxed mb-3">
              精细化至材料纹理（如：生态皮、雪尼尔布）、缝线工艺及功能件参数。通过该编码，AI 输出的草图可直接对齐后端的 BOM 解析与物理仿真系统。
            </p>
            <p className="text-gray-500 text-xs leading-relaxed italic">
              Refines down to material textures (e.g., eco-leather, chenille fabric), stitching techniques, and functional hardware parameters. Through this encoding, AI-output sketches can directly align with backend BOM parsing and physical simulation systems.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
