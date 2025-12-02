"use client";

import React from "react";
import { ArrowRight, Check } from "lucide-react";

export default function CTASection() {
  return (
    <section className="w-full bg-[#050505] py-20 px-6">
      <div className="max-w-[1200px] mx-auto">
        
        {/* --- Main CTA Card --- */}
        <div className="relative w-full rounded-4xl border border-[#1F1F22] bg-[#0A0A0A] overflow-hidden px-6 py-24 md:py-32 text-center shadow-2xl">
          
          {/* 1. Background Effects */}
          
          {/* Noise Texture */}
          <div 
            className="absolute inset-0 opacity-[0.15] pointer-events-none z-0"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}
          />

          {/* Massive Purple Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#8A53FB] opacity-20 blur-[120px] rounded-full pointer-events-none z-0"></div>
          
          {/* Grid Pattern Overlay (Subtle) */}
          <div 
            className="absolute inset-0 opacity-[0.1] pointer-events-none z-0"
            style={{ 
              backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', 
              backgroundSize: '40px 40px'
            }}
          ></div>


          {/* 2. Content */}
          <div className="relative z-10 flex flex-col items-center max-w-[800px] mx-auto">
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight mb-6 drop-shadow-xl">
              Ready to ship faster?
            </h2>
            
            <p className="text-lg text-[#A1A1AA] mb-10 max-w-[600px] leading-relaxed">
              Join 10,000+ engineering teams who use TaskFlow to plan, track, and release software without the busywork.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10">
              <a
                href="#"
                className="group relative inline-flex justify-center items-center px-8 py-3.5 text-base font-semibold text-white rounded-lg bg-linear-to-b from-[#A985FC] to-[#8A53FB] border border-[#7240D8] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_20px_rgba(138,83,251,0.4)] hover:brightness-110 hover:-translate-y-1px transition-all duration-200"
              >
                Start for free
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#"
                className="inline-flex justify-center items-center px-8 py-3.5 text-base font-medium text-[#eeeeee] rounded-lg bg-[#18181B] border border-[#27272A] hover:bg-[#27272A] hover:text-white hover:border-[#3F3F46] transition-all duration-200"
              >
                Talk to sales
              </a>
            </div>

            {/* Trust Badges / Checklist */}
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm text-[#A1A1AA]">
              <div className="flex items-center gap-2">
                <CheckCircle />
                <span>14-day free trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle />
                <span>Cancel anytime</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

function CheckCircle() {
  return (
    <div className="w-5 h-5 rounded-full bg-[#8A53FB]/20 flex items-center justify-center border border-[#8A53FB]/30">
      <Check size={10} className="text-[#A985FC]" strokeWidth={3} />
    </div>
  );
}