"use client";

import React from "react";

export default function InteractiveCard() {
  return (
    <>
      <style jsx>{`
        /* --- ANIMATIONS --- */
        
        /* 1. Cursor Movement */
        @keyframes cursorTravel {
          0% { transform: translate(120px, 120px) scale(1); }
          30% { transform: translate(10px, 20px) scale(1); } /* Arrive at button */
          35% { transform: translate(10px, 20px) scale(0.9); } /* Click press */
          40% { transform: translate(10px, 20px) scale(1); } /* Release */
          60% { transform: translate(10px, 20px) scale(1); } /* Hover wait */
          85% { transform: translate(140px, 140px) scale(1); } /* Leave */
          100% { transform: translate(140px, 140px) scale(1); }
        }

        /* 2. Button State Change */
        @keyframes buttonClick {
          0%, 34% {
            background: rgba(255, 255, 255, 0.03);
            color: white;
            border-color: rgba(255, 255, 255, 0.1);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
            transform: scale(1);
          }
          35% { transform: scale(0.96); } /* Physical press down */
          38%, 75% {
            /* Active State (Purple) */
            background-color: #8A53FB;
            color: white;
            border-color: #8A53FB;
            box-shadow: 0 0 40px rgba(138, 83, 251, 0.4), inset 0 1px 0 rgba(255,255,255,0.2);
            transform: scale(1.02);
          }
          85%, 100% {
            /* Return to inactive */
            background: rgba(255, 255, 255, 0.03);
            color: white;
            border-color: rgba(255, 255, 255, 0.1);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
            transform: scale(1);
          }
        }

        /* 3. Rings Background Pulse */
        @keyframes ringsPulse {
          0%, 35% {
            opacity: 0.3;
            background-image: repeating-radial-gradient(
              circle at 50% 40%, 
              transparent 0,
              transparent 20px,
              rgba(255, 255, 255, 0.03) 21px, 
              rgba(255, 255, 255, 0.03) 22px
            );
          }
          38%, 75% {
            opacity: 1;
            background-image: repeating-radial-gradient(
              circle at 50% 40%, 
              transparent 0,
              transparent 20px,
              rgba(138, 83, 251, 0.15) 21px, 
              rgba(138, 83, 251, 0.15) 22px
            );
          }
          85%, 100% {
            opacity: 0.3;
            background-image: repeating-radial-gradient(
              circle at 50% 40%, 
              transparent 0,
              transparent 20px,
              rgba(255, 255, 255, 0.03) 21px, 
              rgba(255, 255, 255, 0.03) 22px
            );
          }
        }

        .animate-cursor { animation: cursorTravel 5s infinite cubic-bezier(0.4, 0, 0.2, 1); }
        .animate-btn { animation: buttonClick 5s infinite; }
        .animate-rings { animation: ringsPulse 5s infinite; }
      `}</style>

      {/* --- CARD CONTAINER --- */}
      <div className="relative w-[393px] h-[440px] bg-[#0A0A0A] border border-[#1F1F22] rounded-3xl overflow-hidden p-10 flex flex-col shadow-2xl">
        
        {/* Noise Texture Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.12] pointer-events-none z-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")`
          }}
        />

        {/* Concentric Rings Background */}
        <div className="animate-rings absolute top-0 left-0 w-full h-[65%] z-0 pointer-events-none mask-[linear-gradient(to_bottom,black_0%,transparent_100%)]"></div>

        {/* --- TOP SECTION (Action Area) --- */}
        <div className="relative h-[200px] flex justify-center items-center z-20">
          
          {/* The Button */}
          <button className="animate-btn relative px-8 py-4 rounded-xl text-lg font-semibold tracking-tight transition-all">
            Complete Sprint
          </button>

          {/* The Cursor Group */}
          <div className="animate-cursor absolute top-1/2 left-1/2 z-30 flex items-center gap-2 pointer-events-none">
            {/* SVG Arrow */}
            <svg 
              width="32" 
              height="32" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-lg"
            >
              <path 
                d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" 
                fill="#8A53FB" 
                stroke="white" 
                strokeWidth="2" 
                strokeLinejoin="round"
              />
            </svg>
            
            {/* "You" Badge */}
            <div className="bg-[#8A53FB] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg border border-white/20">
              You
            </div>
          </div>
        </div>

        {/* --- BOTTOM SECTION (Text Content) --- */}
        <div className="relative z-20 mt-auto">
          <h2 className="text-white text-[22px] font-medium leading-snug mb-3 tracking-tight">
            Ship with confidence.<br />
            Automate the rest.
          </h2>
          <p className="text-[#888888] text-[15px] leading-relaxed">
            Close sprints in one click. We handle the rollover, analytics, and retrospectives automatically.
          </p>
        </div>

      </div>
    </>
  );
}