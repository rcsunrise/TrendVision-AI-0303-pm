import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';

export default function TechnicalPrinciple() {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="bg-[#141414] text-[#e5e5e5] p-8 md:p-12 rounded-2xl border border-white/5 shadow-2xl max-w-5xl mx-auto my-12 font-sans">
      <h2 className="text-2xl font-bold mb-6 text-white tracking-wide">
        技术原理
        <span className="text-lg text-gray-500 font-normal ml-3">Technical Principle</span>
      </h2>
      
      <p className="text-[15px] leading-relaxed text-gray-300 mb-2 font-light">
        系统采用多模态融合技术，将图像表示（通过卷积神经网络CNN提取）与文本表示（通过Transformer模型提取）映射到统一的语义空间。其计算公式可简化为相似度最大化问题：
      </p>
      <p className="text-xs leading-relaxed text-gray-500 mb-6 font-light italic">
        The system uses multi-modal fusion technology to map image representations (extracted via CNNs) and text representations (extracted via Transformer models) into a unified semantic space. The calculation formula can be simplified as a similarity maximization problem:
      </p>

      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-center w-8 h-8 rounded bg-[#222] hover:bg-[#333] transition-colors mb-8 border border-white/10 cursor-pointer"
        aria-label="Toggle formula"
      >
        {isExpanded ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
      </button>

      {isExpanded && (
        <div className="flex flex-col items-center justify-center py-12 mb-8">
          <div className="text-2xl text-white">
            <BlockMath math="\max \sum_{i} \cos(\mathbf{I}_i, \mathbf{T}_i)" />
          </div>
        </div>
      )}

      <p className="text-[15px] leading-relaxed text-gray-300 font-light mb-2">
        其中 <InlineMath math="\mathbf{I}" /> 为图像向量，<InlineMath math="\mathbf{T}" /> 为文本向量。通过这种方式，AI能准确捕捉到消费者在谈论“舒适”时所关联的具体视觉形态。
      </p>
      <p className="text-xs leading-relaxed text-gray-500 font-light italic">
        Where <InlineMath math="\mathbf{I}" /> is the image vector and <InlineMath math="\mathbf{T}" /> is the text vector. In this way, AI can accurately capture the specific visual forms associated with consumers when they talk about "comfort".
      </p>
    </div>
  );
}
