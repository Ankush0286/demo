"use client";

import React from "react";
import { 
  ChevronLeft, 
  MoreHorizontal, 
  Sparkles, 
  Link as LinkIcon, 
  Bot, 
  Search 
} from "lucide-react";

export default function AIFeatureCard() {
  return (
    <>
      {/* --- CARD CONTAINER --- */}
      <div className="relative w-[605px] h-[458px] bg-[#0A0A0A] border border-[#1F1F22] rounded-3xl overflow-hidden flex flex-col shadow-2xl">
        
        {/* Noise Texture */}
        <div 
          className="absolute inset-0 opacity-[0.12] pointer-events-none z-0"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}
        />

        {/* --- HEADER SECTION --- */}
        <div className="px-10 pt-9 z-10">
          <h2 className="text-[24px] font-bold text-white mb-3 tracking-tight">
            TaskFlow AI
          </h2>
          <p className="text-[#888888] text-[14px] leading-relaxed max-w-[480px]">
            Our AI automatically answers questions about project status, blockers, and deadlines without you needing to dig through tickets.
          </p>
        </div>

        {/* --- CANVAS AREA --- */}
        <div className="relative flex-1 w-full flex items-end justify-center pb-0 z-10">
          
          {/* LEFT SCREEN (Background / Context) */}
          <div className="relative w-[210px] h-[250px] bg-[#121212] border border-[#27272A] rounded-t-2xl flex flex-col items-center p-4 -mr-[50px] translate-y-2.5 scale-[0.92] z-10 opacity-90 shadow-xl">
            
            {/* Screen Header */}
            <div className="w-full flex items-center justify-center relative mb-4">
              <ChevronLeft size={16} className="absolute left-0 text-[#8A53FB]" />
              <span className="text-[11px] font-bold text-white">TaskFlow</span>
            </div>

            {/* Avatar Cluster */}
            <div className="flex items-center justify-center mb-4 relative">
              {/* Left Avatar */}
              <div className="w-[34px] h-[34px] rounded-full border-2 border-[#121212] bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-[10px] font-bold z-10 grayscale-[0.5]">
                JD
              </div>
              
              {/* Center Logo */}
              <div className="w-11 h-11 bg-[#0A0A0A] border-[3px] border-[#121212] rounded-xl z-20 flex items-center justify-center -mx-1.5 shadow-lg">
                <div className="w-5 h-5 bg-[#8A53FB] rounded-md flex items-center justify-center">
                  <Bot size={12} className="text-white" />
                </div>
              </div>

              {/* Right Avatar */}
              <div className="w-[34px] h-[34px] rounded-full border-2 border-[#121212] bg-blue-500/20 flex items-center justify-center text-blue-400 text-[10px] font-bold z-10 grayscale-[0.5]">
                AM
              </div>
            </div>

            {/* Text */}
            <div className="text-[11px] font-bold text-white mb-1 text-center">Ask about the project</div>
            <div className="text-[9px] text-[#52525B] mb-4 text-center">The team is here to help</div>

            {/* Fake Input */}
            <div className="w-full mt-auto bg-[#18181B] border border-[#27272A] rounded-lg p-2.5 flex items-center gap-2 shadow-sm">
              <div className="w-[18px] h-[18px] bg-[#27272A] rounded flex items-center justify-center">
                <Search size={10} className="text-[#A1A1AA]" />
              </div>
              <div className="text-[10px] text-[#52525B]">Search or ask...</div>
            </div>
          </div>

          {/* RIGHT SCREEN (Foreground / Chat) */}
          <div className="relative w-[280px] h-[310px] bg-[#121212] border border-[#27272A] rounded-t-xl flex flex-col z-20 shadow-[0_0_40px_-10px_rgba(138,83,251,0.3)]">
            
            {/* Chat Header */}
            <div className="h-[50px] border-b border-[#1F1F22] flex items-center px-4 gap-3 bg-[#121212] rounded-t-xl">
              <ChevronLeft size={16} className="text-[#8A53FB] cursor-pointer" />
              
              <div className="w-7 h-7 bg-[#18181B] border border-[#27272A] rounded-md flex items-center justify-center">
                <div className="w-3.5 h-3.5 bg-[#8A53FB] rounded-sm flex items-center justify-center">
                  <Bot size={8} className="text-white" />
                </div>
              </div>

              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] font-bold text-white">TaskFlow</span>
                  <span className="bg-[#27272A] text-[#A1A1AA] text-[8px] font-bold px-1 py-0.5 rounded">AI</span>
                </div>
                <span className="text-[10px] text-[#52525B]">Assistant</span>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 flex flex-col gap-4 bg-[#0F0F0F]">
              
              {/* User Message */}
              <div className="self-end bg-[#8A53FB] text-white px-3 py-2.5 rounded-xl rounded-br-sm text-[11px] leading-snug shadow-lg max-w-[90%]">
                Is the API migration on schedule?
              </div>

              {/* Bot Message */}
              <div className="self-start bg-[#18181B] border border-[#27272A] text-[#E4E4E7] px-3 py-3 rounded-xl rounded-bl-sm text-[11px] leading-relaxed max-w-full">
                Yes, it&apos;s on track. The payment gateway is complete, and we are currently testing webhooks.
                
                {/* Source Link */}
                <div className="mt-2.5 pt-2.5 border-t border-[#27272A]">
                  <span className="text-[9px] text-[#52525B] uppercase font-semibold tracking-wide">Source</span>
                  <a href="#" className="flex items-center gap-1 mt-1 text-[10px] text-[#A1A1AA] hover:text-white transition-colors font-medium group">
                    <LinkIcon size={10} />
                    Task #2401: Webhook Testing
                    <ChevronLeft size={10} className="rotate-180 opacity-0 group-hover:opacity-100 transition-opacity ml-auto" />
                  </a>
                </div>
              </div>

            </div>

            {/* Chat Footer */}
            <div className="h-10 border-t border-[#1F1F22] bg-[#121212] flex items-center justify-between px-4 mt-auto">
              <div className="flex items-center gap-1.5">
                <div className="bg-[#27272A] text-[#A1A1AA] text-[8px] font-bold px-1 py-0.5 rounded flex items-center gap-1">
                  <Sparkles size={8} />
                  AI
                </div>
                <span className="text-[10px] text-[#52525B] font-medium">Generated Answer</span>
              </div>
              <MoreHorizontal size={14} className="text-[#52525B]" />
            </div>

          </div>

        </div>
      </div>
    </>
  );
}