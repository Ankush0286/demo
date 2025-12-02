"use client";

import React from "react";

export default function LogoCarousel() {
  const logos = [
    { name: "Airplane", component: <AirplaneLogo /> },
    { name: "Railway", component: <RailwayLogo /> },
    { name: "Clerk", component: <ClerkLogo /> },
    { name: "Mintlify", component: <MintlifyLogo /> },
    { name: "Trigger.dev", component: <TriggerLogo /> },
    { name: "Hypermode", component: <HypermodeLogo /> },
  ];

  return (
    <section className="w-full py-12 bg-[#050505] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <p className="text-center text-sm font-medium text-[#52525B] mb-10 uppercase tracking-wider">
          Trusted by the world&apos;s leading organizations
        </p>

        <div className="relative w-full">
          
          {/* Gradient Masks for Fade Effect */}
          <div className="absolute top-0 left-0 w-24 h-full bg-linear-to-r from-[#050505] to-transparent z-10"></div>
          <div className="absolute top-0 right-0 w-24 h-full bg-linear-to-l from-[#050505] to-transparent z-10"></div>

          {/* Scrolling Container */}
          <div className="flex overflow-hidden">
            <div className="flex gap-20 items-center animate-infinite-scroll min-w-full pr-20">
              {/* First Set of Logos */}
              {logos.map((logo, index) => (
                <div key={index} className="flex items-center gap-3 group cursor-pointer select-none">
                  <div className="text-[#A1A1AA] group-hover:text-white transition-colors duration-300">
                    {logo.component}
                  </div>
                </div>
              ))}
              
              {/* Duplicate Set for Seamless Loop */}
              {logos.map((logo, index) => (
                <div key={`dup-${index}`} className="flex items-center gap-3 group cursor-pointer select-none">
                  <div className="text-[#A1A1AA] group-hover:text-white transition-colors duration-300">
                    {logo.component}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Tailwind Custom Animation Config */}
      <style jsx global>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </section>
  );
}

/* --- SVG LOGO COMPONENTS (Scaled Up) --- */

function AirplaneLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M2 20h20v2H2v-2zm10-18l8 11h-4l-4-6-4 6H4l8-11z" />
      </svg>
      <span className="text-xl font-bold tracking-tight">airplane</span>
    </div>
  );
}

function RailwayLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6zm2 0v12h12V6H6zm2 7h8v2H8v-2zm0-4h8v2H8V9z" />
      </svg>
      <span className="text-xl font-bold tracking-tight">Railway</span>
    </div>
  );
}

function ClerkLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm3-6c0 1.66-1.34 3-3 3s-3-1.34-3-3 1.34-3 3-3 3 1.34 3 3z" />
      </svg>
      <span className="text-xl font-bold tracking-tight">clerk</span>
    </div>
  );
}

function MintlifyLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M21 12l-9-9-9 9 9 9 9-9zm-9-5l5 5-5 5-5-5 5-5z" />
      </svg>
      <span className="text-xl font-bold tracking-tight">Mintlify</span>
    </div>
  );
}

function TriggerLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L2 22h20L12 2zm0 4l6 12H6l6-12z" />
      </svg>
      <span className="text-xl font-bold tracking-tight">Trigger.dev</span>
    </div>
  );
}

function HypermodeLogo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2l10 6-10 6-10-6 10-6zm0 12l10 6-10 6-10-6 10-6z" />
      </svg>
      <span className="text-xl font-bold tracking-tight">Hypermode</span>
    </div>
  );
}