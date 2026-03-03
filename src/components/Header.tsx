import React from 'react';
import { Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
            <Eye size={18} className="text-white" />
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">TrendVision AI</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/trend-discovery" className="text-sm text-gray-400 hover:text-white transition-colors flex flex-col items-center"><span className="leading-tight">全平台趋势探测</span><span className="text-[10px] opacity-50">Trend Discovery</span></Link>
          <Link to="/functional-trend-prober" className="text-sm text-gray-400 hover:text-white transition-colors flex flex-col items-center"><span className="leading-tight">功能趋势探测</span><span className="text-[10px] opacity-50">Functional Prober</span></Link>
          <Link to="/color-intelligence" className="text-sm text-gray-400 hover:text-white transition-colors flex flex-col items-center"><span className="leading-tight">色彩趋势监控</span><span className="text-[10px] opacity-50">Color Intelligence</span></Link>
          <Link to="/material-intelligence" className="text-sm text-gray-400 hover:text-white transition-colors flex flex-col items-center"><span className="leading-tight">面料材质分析</span><span className="text-[10px] opacity-50">Material Lab</span></Link>
          <Link to="/market-intelli" className="text-sm text-gray-400 hover:text-white transition-colors flex flex-col items-center"><span className="leading-tight">竞品雷达</span><span className="text-[10px] opacity-50">Market Intelli</span></Link>
          <Link to="/generative-assistant" className="text-sm text-gray-400 hover:text-white transition-colors flex flex-col items-center"><span className="leading-tight">生成式助手</span><span className="text-[10px] opacity-50">Gen Assistant</span></Link>
          <Link to="/aesthetic-data" className="text-sm text-gray-400 hover:text-white transition-colors flex flex-col items-center"><span className="leading-tight">审美特征库</span><span className="text-[10px] opacity-50">Aesthetic Data</span></Link>
        </nav>
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="text-xs text-gray-400 font-mono">App Cache: 10GB</span>
          </div>
          <button className="text-sm text-gray-400 hover:text-white transition-colors hidden sm:block flex flex-col items-center">
            <span className="leading-tight">登录</span>
            <span className="text-[10px] opacity-50">Login</span>
          </button>
          <button className="text-sm bg-white text-black px-4 py-2 rounded-full font-medium hover:bg-gray-200 transition-colors flex flex-col items-center">
            <span className="leading-tight">申请试用</span>
            <span className="text-[10px] opacity-50">Request Trial</span>
          </button>
        </div>
      </div>
    </header>
  );
}
