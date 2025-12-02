"use client";

import React from "react";

// Importing the components we created
import AIFeatureCard from "./BentoCards/Card4";
import PricingFeatureCard from "./BentoCards/Card5";
import AIInboxCard from "./BentoCards/Card3";
import DynamicDrillDownCard from "./BentoCards/Card2";
import InteractiveCard from "./BentoCards/Card1";

export default function BentoGrid() {
  return (
    <section className="min-h-screen bg-[#050505] py-24 flex flex-col items-center">
      
      {/* --- SECTION HEADER (Left Aligned) --- */}
      <div className="w-full max-w-7xl px-4 mb-16">
        {/* Optional Pill Badge */}
        <div className="inline-flex items-center px-3 py-1 mb-6 rounded-full border border-[#8A53FB]/30 bg-[#8A53FB]/10 text-[#A985FC] text-xs font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(138,83,251,0.2)]">
          Features
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Everything you need to <span className="text-[#8A53FB]">ship faster</span>
        </h2>
        
        <p className="text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
          Powerful tools engineered for modern product teams. From AI automation to granular permissions, we&apos;ve got you covered.
        </p>
      </div>

      {/* --- BENTO GRID CONTAINER --- */}
      <div className="w-full max-w-7xl px-4">
        
        {/* 
           Grid Layout:
           - Mobile/Tablet: 1 column (stacking vertically)
           - Desktop (xl): 6 columns to allow for the 3/3 split on top and 2/2/2 split on bottom
        */}
        <div className="grid grid-cols-1 xl:grid-cols-6 gap-6 justify-items-center">

          {/* --- TOP ROW (2 Large Cards) --- */}
          
          {/* Card 1: Fin AI (Spans 3 columns) */}
          <div className="xl:col-span-3 w-full flex justify-center xl:justify-start">
            <AIFeatureCard />
          </div>

          {/* Card 2: Workflows (Spans 3 columns) */}
          <div className="xl:col-span-3 w-full flex justify-center xl:justify-end">
            <PricingFeatureCard />
          </div>


          {/* --- BOTTOM ROW (3 Small Cards) --- */}

          {/* Card 3: AI Inbox (Spans 2 columns) */}
          <div className="xl:col-span-2 w-full flex justify-center xl:justify-start">
            <AIInboxCard />
          </div>

          {/* Card 4: Drill Down / Suggestions (Spans 2 columns) */}
          <div className="xl:col-span-2 w-full flex justify-center">
            <DynamicDrillDownCard />
          </div>

          {/* Card 5: Interactive / Sprint (Spans 2 columns) */}
          <div className="xl:col-span-2 w-full flex justify-center xl:justify-end">
            <InteractiveCard />
          </div>

        </div>
      </div>
    </section>
  );
}