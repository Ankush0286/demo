"use client";

import React from "react";

export default function PricingFeatureCard() {
  return (
    <>
      <style jsx>{`
        @keyframes slideUpFade {
          0% {
            opacity: 0;
            transform: translateY(60px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-card-entry {
          animation: slideUpFade 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
          opacity: 0; /* Start hidden */
          animation-delay: 0.2s;
        }
      `}</style>

      {/* --- CARD CONTAINER --- */}
      <div className="relative w-[605px] h-[458px] bg-[#0A0A0A] border border-[#1F1F22] rounded-3xl overflow-hidden flex shadow-2xl">
        
        {/* 1. Background Elements */}
        
        {/* Noise Texture */}
        <div 
          className="absolute inset-0 opacity-[0.12] pointer-events-none z-0"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}
        />

        {/* Dot Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.15] pointer-events-none z-0"
          style={{ 
            backgroundImage: 'radial-gradient(#52525B 1px, transparent 1px)', 
            backgroundSize: '24px 24px',
            backgroundPosition: '12px 12px'
          }}
        />

        {/* Subtle Gradient Glow (Bottom Right) */}
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#8A53FB] opacity-[0.08] blur-[80px] pointer-events-none z-0"></div>


        {/* 2. Left Content (Text) */}
        <div className="flex-1 pl-10 pr-4 z-10 flex flex-col justify-center h-full">
          <h2 className="text-[28px] font-bold text-white leading-[1.1] mb-4 tracking-tight">
            Top-notch work at a <br />
            <span className="text-[#A1A1AA]">fraction of the cost</span>
          </h2>
          <p className="text-[#888888] text-[15px] leading-relaxed max-w-[260px]">
            Say goodbye to costly traditional agencies. Get all your design needs covered for just $299/month.
          </p>
        </div>


        {/* 3. Right Content (The Visual Invoice) */}
        <div className="flex-1 flex items-center justify-center pr-8 z-10">
          
          {/* The Invoice Card (Animated) */}
          <div className="animate-card-entry w-[260px] h-[340px] bg-[#121212] border border-[#27272A] rounded-xl p-6 flex flex-col shadow-2xl relative overflow-hidden">
            
            {/* Inner Top Highlight */}
            <div className="absolute top-0 left-0 right-0 h-1px bg-linear-to-r from-transparent via-white/10 to-transparent"></div>

            {/* Header Row */}
            <div className="flex justify-between items-start mb-1">
              <span className="text-[#A1A1AA] text-sm font-medium">Invoice</span>
              {/* Logo Icon */}
              <div className="w-6 h-6 bg-[#18181B] border border-[#27272A] rounded-full flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-[#8A53FB] rounded-sm"></div>
              </div>
            </div>

            {/* Price Row */}
            <div className="flex items-baseline gap-2 mb-8">
              {/* The Highlighted Price */}
              <span className="text-[36px] font-bold text-[#8A53FB] tracking-tight drop-shadow-[0_0_15px_rgba(138,83,251,0.3)]">
                $299
              </span>
              {/* The Crossed Out Price */}
              <span className="text-[20px] font-medium text-[#3F3F46] line-through decoration-2 decoration-[#3F3F46]">
                $2,500
              </span>
            </div>

            {/* Skeleton Lines */}
            <div className="flex flex-col gap-4 mt-auto">
              
              {/* Line 1 */}
              <div className="flex justify-between items-center">
                <div className="w-20 h-2 bg-[#27272A] rounded-full"></div>
                <div className="w-[30px] h-2 bg-[#27272A] rounded-full"></div>
              </div>
              
              {/* Line 2 */}
              <div className="flex justify-between items-center">
                <div className="w-[120px] h-2 bg-[#1F1F22] rounded-full"></div>
                <div className="w-[30px] h-2 bg-[#1F1F22] rounded-full"></div>
              </div>

              {/* Line 3 */}
              <div className="flex justify-between items-center">
                <div className="w-[90px] h-2 bg-[#1F1F22] rounded-full"></div>
                <div className="w-[30px] h-2 bg-[#1F1F22] rounded-full"></div>
              </div>

              {/* Line 4 */}
              <div className="flex justify-between items-center">
                <div className="w-[110px] h-2 bg-[#1F1F22] rounded-full"></div>
                <div className="w-[30px] h-2 bg-[#1F1F22] rounded-full"></div>
              </div>

              {/* Line 5 */}
              <div className="flex justify-between items-center">
                <div className="w-[110px] h-2 bg-[#1F1F22] rounded-full"></div>
                <div className="w-[30px] h-2 bg-[#1F1F22] rounded-full"></div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </>
  );
}