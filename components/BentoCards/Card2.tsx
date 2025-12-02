"use client";

import React, { useEffect, useRef, useState } from "react";
import { 
  ChevronLeft, 
  MoreHorizontal, 
  CheckCircle2, 
  Calendar, 
  Tag, 
  User 
} from "lucide-react";

export default function DynamicDrillDownCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLDivElement>(null);
  const backBtnRef = useRef<HTMLDivElement>(null);

  // Store calculated coordinates for the animation
  const [coords, setCoords] = useState({
    t1: { x: 0, y: 0 }, // Target 1: List Item
    t2: { x: 0, y: 0 }, // Target 2: Back Button
  });
  
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const calculatePositions = () => {
      if (!containerRef.current || !itemRef.current || !backBtnRef.current || !sliderRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const itemRect = itemRef.current.getBoundingClientRect();
      const backRect = backBtnRef.current.getBoundingClientRect();
      const sliderRect = sliderRef.current.getBoundingClientRect();

      // 1. Calculate Target 1 (List Item) relative to container
      // It's visible by default, so simple subtraction works.
      const t1 = {
        x: (itemRect.left - containerRect.left) + (itemRect.width / 2),
        y: (itemRect.top - containerRect.top) + (itemRect.height / 2)
      };

      // 2. Calculate Target 2 (Back Button) relative to container
      // The Back Button is physically rendered to the right (off-screen or in the 2nd half of the slider).
      // The animation slides the view by -50% of the slider width.
      // So we take the physical position, subtract the slide distance, to get the "visual" position during the click.
      const slideDistance = sliderRect.width / 2; 
      
      const t2 = {
        x: (backRect.left - containerRect.left) + (backRect.width / 2) - slideDistance,
        y: (backRect.top - containerRect.top) + (backRect.height / 2)
      };

      setCoords({ t1, t2 });
      setIsReady(true);
    };

    // Calculate on mount and resize
    calculatePositions();
    window.addEventListener('resize', calculatePositions);
    
    // Small delay to ensure layout is fully painted
    const timeout = setTimeout(calculatePositions, 100);

    return () => {
      window.removeEventListener('resize', calculatePositions);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <style jsx>{`
        /* --- ANIMATIONS --- */

        /* 1. Cursor Sequence using CSS Variables */
        @keyframes cursorSequence {
          0% { transform: translate(350px, 420px); opacity: 0; }
          5% { opacity: 1; }
          
          /* Move to Target 1 (List Item) */
          20% { transform: translate(var(--t1-x), var(--t1-y)) scale(1); } 
          22% { transform: translate(var(--t1-x), var(--t1-y)) scale(0.9); } /* Click Down */
          25% { transform: translate(var(--t1-x), var(--t1-y)) scale(1); }   /* Release */

          /* Wait for slide... then move to Target 2 (Back Button) */
          55% { transform: translate(var(--t1-x), var(--t1-y)) scale(1); }
          65% { transform: translate(var(--t2-x), var(--t2-y)) scale(1); }      /* Over Back Btn */
          67% { transform: translate(var(--t2-x), var(--t2-y)) scale(0.9); }    /* Click Down */
          70% { transform: translate(var(--t2-x), var(--t2-y)) scale(1); }      /* Release */

          /* Exit */
          90% { transform: translate(350px, 450px); opacity: 1; }
          100% { transform: translate(350px, 450px); opacity: 0; }
        }

        /* 2. Slide Views */
        @keyframes slideViews {
          0%, 25% { transform: translateX(0); }        /* Show List */
          32%, 68% { transform: translateX(-50%); }    /* Show Detail (Slide Left) */
          75%, 100% { transform: translateX(0); }      /* Back to List (Slide Right) */
        }

        /* 3. Highlight List Item */
        @keyframes itemActiveState {
          0%, 18% { background-color: transparent; border-color: rgba(255,255,255,0.05); }
          20% { background-color: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.1); } /* Hover */
          22% { background-color: rgba(138, 83, 251, 0.15); border-color: rgba(138, 83, 251, 0.4); } /* Click */
          25%, 100% { background-color: transparent; border-color: rgba(255,255,255,0.05); }
        }

        /* 4. Highlight Back Button */
        @keyframes backButtonState {
          0%, 63% { color: #A1A1AA; background-color: transparent; }
          65% { color: white; background-color: rgba(255,255,255,0.08); } /* Hover */
          67% { color: #8A53FB; background-color: rgba(138, 83, 251, 0.15); } /* Click */
          70%, 100% { color: #A1A1AA; background-color: transparent; }
        }

        .animate-cursor-seq { animation: cursorSequence 8s infinite ease-in-out; }
        .animate-slider { animation: slideViews 8s infinite ease-in-out; }
        .animate-item { animation: itemActiveState 8s infinite ease-in-out; }
        .animate-back { animation: backButtonState 8s infinite ease-in-out; }
      `}</style>

      {/* --- CARD CONTAINER --- */}
      <div 
        ref={containerRef}
        className="relative w-[393px] h-[440px] bg-[#0A0A0A] border border-[#1F1F22] rounded-3xl overflow-hidden p-10 flex flex-col shadow-2xl"
        style={{
          // Inject calculated coordinates as CSS variables
          '--t1-x': `${coords.t1.x}px`,
          '--t1-y': `${coords.t1.y}px`,
          '--t2-x': `${coords.t2.x}px`,
          '--t2-y': `${coords.t2.y}px`,
        } as React.CSSProperties}
      >
        
        {/* Noise Texture Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.12] pointer-events-none z-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`
          }}
        />

        {/* Floating Cursor - Only show when coordinates are ready */}
        <div 
          className={`absolute top-0 left-0 z-50 pointer-events-none flex items-center gap-2 ${isReady ? 'animate-cursor-seq' : 'opacity-0'}`}
        >
          <svg 
            width="32" 
            height="32" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-xl"
          >
            <path 
              d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" 
              fill="#8A53FB" 
              stroke="white" 
              strokeWidth="2" 
              strokeLinejoin="round"
            />
          </svg>
          <div className="bg-[#8A53FB] text-white text-[10px] font-bold px-2 py-1 rounded-full shadow-lg border border-white/20">
            You
          </div>
        </div>

        {/* --- WIDGET WINDOW (The Mini App) --- */}
        <div className="relative w-full h-60 bg-[#121212] border border-[#1F1F22] rounded-xl overflow-hidden shadow-inner z-20 mb-auto">
          
          {/* Sliding Track (200% width) */}
          <div ref={sliderRef} className="animate-slider flex w-[200%] h-full">
            
            {/* VIEW 1: Task List */}
            <div className="w-1/2 h-full flex flex-col bg-[#121212]">
              {/* Header */}
              <div className="h-10 border-b border-[#1F1F22] flex items-center justify-between px-4 bg-[#18181B]">
                <span className="text-xs font-semibold text-white">Sprint 24</span>
                <MoreHorizontal size={14} className="text-[#52525B]" />
              </div>

              {/* List Items */}
              <div className="p-3 flex flex-col gap-2">
                
                {/* Item 1 */}
                <div className="flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-[#18181B]">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 size={16} className="text-[#52525B]" />
                    <span className="text-[11px] font-medium text-[#A1A1AA] line-through">Update API Keys</span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[9px] font-bold">JD</div>
                </div>

                {/* Item 2 (Active Target) - Attached Ref Here */}
                <div 
                  ref={itemRef}
                  className="animate-item flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-[#18181B] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-[#52525B]"></div>
                    <span className="text-[11px] font-medium text-white">Integrate Stripe</span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-[#8A53FB] text-white flex items-center justify-center text-[9px] font-bold">AM</div>
                </div>

                {/* Item 3 */}
                <div className="flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-[#18181B]">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 rounded-full border border-[#52525B]"></div>
                    <span className="text-[11px] font-medium text-[#E4E4E7]">Fix Mobile Nav</span>
                  </div>
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[9px] font-bold">RK</div>
                </div>

              </div>
            </div>

            {/* VIEW 2: Task Detail */}
            <div className="w-1/2 h-full flex flex-col bg-[#121212]">
              
              {/* Header / Back Button */}
              <div className="h-10 border-b border-[#1F1F22] flex items-center px-2 bg-[#18181B]">
                {/* Back Button - Attached Ref Here */}
                <div 
                  ref={backBtnRef}
                  className="animate-back flex items-center gap-1 text-[#A1A1AA] text-[10px] font-medium px-2 py-1 rounded-md cursor-pointer transition-colors"
                >
                  <ChevronLeft size={12} />
                  Back to Sprint
                </div>
              </div>

              {/* Detail Content */}
              <div className="p-4 flex flex-col h-full">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-sm font-semibold text-white leading-tight">Integrate Stripe Payments</h3>
                  <div className="w-6 h-6 rounded-full bg-[#8A53FB] text-white flex items-center justify-center text-[10px] font-bold shrink-0">AM</div>
                </div>

                <p className="text-[10px] text-[#A1A1AA] leading-relaxed mb-4">
                  Implement the new payment intent API for the checkout flow. Ensure webhooks are configured.
                </p>

                <div className="mt-auto flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} className="text-[#52525B]" />
                    <span className="text-[10px] text-[#A1A1AA]">Due Tomorrow</span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#8A53FB]/10 border border-[#8A53FB]/20 text-[#A985FC] text-[9px]">
                      <Tag size={9} />
                      High Priority
                    </div>
                    <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#27272A] border border-white/5 text-[#A1A1AA] text-[9px]">
                      <User size={9} />
                      Backend
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* --- BOTTOM TEXT --- */}
        <div className="relative z-20 mt-6">
          <h2 className="text-white text-[22px] font-medium leading-snug mb-3 tracking-tight">
            Contextual details.<br />
            Zero distractions.
          </h2>
          <p className="text-[#888888] text-[15px] leading-relaxed">
            Drill down instantly. Speed meets depth.
          </p>
        </div>

      </div>
    </>
  );
}