"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles, FileText, Copy } from "lucide-react";

export default function AIInboxCard() {
  // --- Refs for Animation Targets ---
  const interfaceRef = useRef<HTMLDivElement>(null); // The "White Box" container
  const cursorRef = useRef<HTMLDivElement>(null);
  const viewsRef = useRef<HTMLDivElement>(null);
  
  // Click Targets
  const itemSummarizeRef = useRef<HTMLDivElement>(null);
  // FIXED: Changed type to HTMLButtonElement
  const btnCreateRef = useRef<HTMLButtonElement>(null);
  const btnPublishRef = useRef<HTMLButtonElement>(null);

  // --- State ---
  const [textInput, setTextInput] = useState("");
  const [textTitle, setTextTitle] = useState("");
  const [textBody, setTextBody] = useState("");
  
  const [isMenuVisible, setIsMenuVisible] = useState(true);
  const [isResultVisible, setIsResultVisible] = useState(false);
  const [isPublished, setIsPublished] = useState(false);
  const [activeItem, setActiveItem] = useState(false);
  const [cursorClick, setCursorClick] = useState(false);
  const [opacity, setOpacity] = useState(1);

  // --- Animation Loop ---
  useEffect(() => {
    let isMounted = true;
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    // FIXED: Changed target type to HTMLElement to accept both Divs and Buttons
    const moveCursor = (target: HTMLElement | null, offsetX = 0, offsetY = 0) => {
      if (!target || !interfaceRef.current || !cursorRef.current) return;
      
      const containerRect = interfaceRef.current.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      // Calculate position relative to the Interface Container
      const x = (targetRect.left - containerRect.left) + (targetRect.width / 2) + offsetX;
      const y = (targetRect.top - containerRect.top) + (targetRect.height / 2) + offsetY;

      cursorRef.current.style.transition = "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
      cursorRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    // Helper: Move cursor to arbitrary coordinates inside container
    const moveCursorToCoords = (x: number, y: number, duration = 0.8) => {
      if (!cursorRef.current) return;
      cursorRef.current.style.transition = `transform ${duration}s cubic-bezier(0.2, 0.8, 0.2, 1)`;
      cursorRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };

    const click = async () => {
      setCursorClick(true);
      await wait(150);
      setCursorClick(false);
    };

    const typeText = async (setter: React.Dispatch<React.SetStateAction<string>>, text: string, speed = 30) => {
      for (let i = 0; i <= text.length; i++) {
        if (!isMounted) return;
        setter(text.slice(0, i));
        await wait(Math.random() * speed + 20);
      }
    };

    const runSequence = async () => {
      if (!interfaceRef.current || !viewsRef.current || !cursorRef.current) return;

      // 0. RESET STATE (Instant)
      viewsRef.current.style.transition = "none";
      viewsRef.current.style.transform = "translateX(0)";
      cursorRef.current.style.transition = "none";
      cursorRef.current.style.transform = "translate(300px, 340px)"; 
      
      setOpacity(0);
      setTextInput("");
      setTextTitle("");
      setTextBody("");
      setIsMenuVisible(true);
      setIsResultVisible(false);
      setIsPublished(false);
      
      await wait(100);
      setOpacity(1); // Fade In
      await wait(1000);

      // 1. Move to "Generate Report"
      moveCursor(itemSummarizeRef.current);
      await wait(800);
      setActiveItem(true);
      await wait(400);
      await click();
      setActiveItem(false);

      // 2. Type Input
      await typeText(setTextInput, "Generate weekly sprint report");
      moveCursorToCoords(320, 310); 
      
      // 3. Show Result
      setIsMenuVisible(false);
      await wait(300);
      setIsResultVisible(true);
      await wait(1200);

      // 4. Click "Create Doc"
      moveCursor(btnCreateRef.current);
      await wait(800);
      await click();

      // 5. Slide to Editor
      viewsRef.current.style.transition = "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
      viewsRef.current.style.transform = "translateX(-50%)";
      moveCursorToCoords(340, 220); 
      await wait(800);

      // 6. Type Editor Content
      await typeText(setTextTitle, "Sprint 24: Weekly Update", 20);
      await wait(300);
      await typeText(setTextBody, "The team completed 14 story points. Key feature 'Stripe Integration' is now in QA. No major blockers reported.", 10);
      await wait(800);

      // 7. Click Publish
      moveCursor(btnPublishRef.current);
      await wait(800);
      await click();
      setIsPublished(true);
      
      await wait(2500);

      // 8. Fade Out & Loop
      setOpacity(0);
      await wait(600);
      
      if (isMounted) runSequence();
    };

    // Start loop after mount
    const timeout = setTimeout(runSequence, 100);
    return () => {
      isMounted = false;
      clearTimeout(timeout);
    };
  }, []);

  return (
    /* 1. Page Wrapper (Optional) */
    <div className="flex items-center justify-center font-sans">
      
      {/* 2. Main Card Container */}
      <div className="relative flex flex-col w-[393px] h-[440px] bg-[#0A0A0A] border border-[#1F1F22] rounded-3xl shadow-2xl overflow-hidden">
        
        {/* Noise Texture */}
        <div 
          className="absolute inset-0 opacity-[0.12] pointer-events-none z-0"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E")` }}
        />

        {/* 3. Header Section */}
        <div className="p-6 pb-4 shrink-0 z-10">
          <h2 className="text-[22px] font-bold text-white mb-2 tracking-tight">
            AI Project Updates
          </h2>
          <p className="text-[15px] leading-relaxed text-[#888888]">
            Turn messy standups into clean reports. Generate, edit, and publish in seconds.
          </p>
        </div>

        {/* 4. Interface Container */}
        <div 
          ref={interfaceRef}
          className="relative grow ml-6 mt-2 bg-[#121212] rounded-tl-xl border-t border-l border-[#1F1F22] overflow-hidden shadow-inner z-10"
        >
          
          {/* Virtual Mouse Cursor */}
          <div 
            ref={cursorRef}
            className="absolute top-0 left-0 z-50 pointer-events-none will-change-transform"
            style={{ opacity: opacity }}
          >
            <svg 
              width="24" height="24" viewBox="0 0 24 24" 
              className={`drop-shadow-xl transition-transform duration-100 ${cursorClick ? 'scale-75' : 'scale-100'}`}
            >
              <path 
                d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.45.45 0 0 0 .32-.76L6.18 2.85a.46.46 0 0 0-.68.36z" 
                fill="#8A53FB" 
                stroke="white" 
                strokeWidth="1.5"
              />
            </svg>
          </div>

          {/* Sliding Views Wrapper */}
          <div 
            ref={viewsRef}
            className="flex w-[200%] h-full will-change-transform transition-opacity duration-500"
            style={{ opacity: opacity }}
          >
            
            {/* --- VIEW 1: INPUT & CHAT --- */}
            <div className="w-1/2 h-full flex flex-col relative">
              
              {/* Input Row */}
              <div className="h-12 border-b border-[#1F1F22] flex items-center px-5 gap-3 bg-[#121212]">
                <div className="bg-[#8A53FB] rounded px-1.5 py-1 flex items-center justify-center">
                  <Sparkles size={10} className="text-white" />
                </div>
                <div className="relative flex-1 flex items-center overflow-hidden h-full">
                  {textInput === "" && (
                    <span className="absolute text-[#52525B] text-sm pointer-events-none">Ask AI to write...</span>
                  )}
                  <span className="text-white text-sm font-medium whitespace-nowrap">{textInput}</span>
                  <div className={`w-0.5 h-4 bg-[#8A53FB] ml-0.5 ${textInput ? 'opacity-100' : 'animate-pulse'}`}></div>
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 p-3 relative">
                
                {/* Menu List */}
                <div 
                  className={`flex flex-col gap-1 transition-all duration-300 ${isMenuVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2 pointer-events-none'}`}
                >
                  <div 
                    ref={itemSummarizeRef}
                    className={`p-2.5 rounded-lg text-sm text-[#A1A1AA] transition-colors border border-transparent ${activeItem ? 'bg-[#1F1F22] text-white border-[#27272A]' : ''}`}
                  >
                    Generate weekly sprint report
                  </div>
                  <div className="p-2.5 rounded-lg text-sm text-[#A1A1AA]">List blocked tasks</div>
                  <div className="p-2.5 rounded-lg text-sm text-[#A1A1AA]">Draft release notes</div>
                </div>

                {/* Result Card */}
                <div 
                  className={`absolute top-2 left-3 right-3 transition-all duration-500 flex flex-col gap-3 ${isResultVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
                >
                  <div className="bg-[#18181B] border border-[#27272A] rounded-lg p-4 text-[13px] text-[#E4E4E7] leading-relaxed">
                    <strong className="text-white block mb-1">Sprint Summary:</strong>
                    The team completed 14 story points. Key feature &quot;Stripe Integration&quot; is now in QA. No major blockers reported.
                  </div>
                  
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#27272A] bg-[#121212] text-[#A1A1AA] text-xs font-medium">
                      <Copy size={12} /> Copy
                    </button>
                    <button 
                      ref={btnCreateRef}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-md border border-[#8A53FB]/30 bg-[#8A53FB]/10 text-[#A985FC] text-xs font-medium"
                    >
                      <FileText size={12} /> Create Doc
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* --- VIEW 2: EDITOR --- */}
            <div className="w-1/2 h-full flex flex-col bg-[#121212] p-5">
              
              {/* Editor Header */}
              <div className="flex justify-between items-center mb-4 border-b border-[#1F1F22] pb-4">
                <span className="text-sm font-semibold text-white">New Document</span>
                <button 
                  ref={btnPublishRef}
                  className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all duration-300 ${
                    isPublished 
                      ? 'bg-[#10B981] text-white' 
                      : 'bg-white text-black'
                  }`}
                >
                  {isPublished ? 'Published' : 'Publish'}
                </button>
              </div>

              {/* Editor Content */}
              <div className="flex flex-col gap-3">
                <div className="text-base font-bold text-white min-h-6">{textTitle}</div>
                <div className="text-[13px] leading-relaxed text-[#A1A1AA] whitespace-pre-wrap">{textBody}</div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}