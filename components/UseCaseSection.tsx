"use client";

import React, { useState } from "react";
import { 
  PenTool, 
  Layout, 
  GitPullRequest, 
  CheckCircle2, 
  Terminal,
  ArrowRight,
  GitMerge,
  PlayCircle,
  Figma
} from "lucide-react";

export default function UseCaseSection() {
  const [activeTab, setActiveTab] = useState<"engineering" | "product" | "design">("engineering");

  const content = {
    engineering: {
      title: "Built for Engineering",
      description: "Automate your workflow with deep Git integrations. Link PRs to issues, track CI/CD status, and manage releases without leaving your dashboard.",
      features: ["Two-way Git sync", "Automated PR tracking", "CI/CD pipeline view"],
      visual: <EngineeringVisual />
    },
    product: {
      title: "Perfect for Product",
      description: "Turn user feedback into actionable specs. Manage roadmaps, prioritize backlogs, and keep stakeholders aligned with real-time updates.",
      features: ["Roadmap visualization", "Feedback integration", "Spec management"],
      visual: <ProductVisual />
    },
    design: {
      title: "Made for Design",
      description: "Keep design and dev in sync. Embed Figma files directly into tasks, request reviews, and track asset handoffs seamlessly.",
      features: ["Figma embed support", "Design review workflows", "Asset versioning"],
      visual: <DesignVisual />
    }
  };

  return (
    <section className="w-full bg-[#050505] py-24 border-t border-[#1F1F22]">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- Header (Left Aligned) --- */}
        <div className="flex flex-col items-start mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Built for every <span className="text-[#8A53FB]">team</span>
          </h2>
          <p className="text-[#A1A1AA] text-lg max-w-2xl mb-10">
            Whether you write code, design interfaces, or manage roadmaps, TaskFlow adapts to your specific workflow.
          </p>

          {/* --- Tabs Navigation (Left Aligned) --- */}
          <div className="inline-flex p-1 bg-[#121212] border border-[#1F1F22] rounded-full">
            <TabButton 
              isActive={activeTab === "engineering"} 
              onClick={() => setActiveTab("engineering")}
              icon={<Terminal size={16} />}
              label="Engineering"
            />
            <TabButton 
              isActive={activeTab === "product"} 
              onClick={() => setActiveTab("product")}
              icon={<Layout size={16} />}
              label="Product"
            />
            <TabButton 
              isActive={activeTab === "design"} 
              onClick={() => setActiveTab("design")}
              icon={<PenTool size={16} />}
              label="Design"
            />
          </div>
        </div>

        {/* --- Content Area --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Text Content */}
          <div className="flex flex-col items-start animate-in fade-in slide-in-from-bottom-4 duration-500" key={`${activeTab}-text`}>
            <h3 className="text-3xl font-bold text-white mb-4">
              {content[activeTab].title}
            </h3>
            <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
              {content[activeTab].description}
            </p>
            
            <div className="flex flex-col gap-4 mb-8">
              {content[activeTab].features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#8A53FB]/20 flex items-center justify-center">
                    <CheckCircle2 size={12} className="text-[#A985FC]" />
                  </div>
                  <span className="text-[#E4E4E7] font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <a href="#" className="group flex items-center gap-2 text-white font-semibold hover:text-[#8A53FB] transition-colors">
              Explore {activeTab} workflows
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Right: Visual Graphic */}
          <div className="relative w-full h-[450px] bg-[#0A0A0A] border border-[#1F1F22] rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-500" key={`${activeTab}-visual`}>
            {/* Background Grid */}
            <div 
              className="absolute inset-0 opacity-[0.15] pointer-events-none"
              style={{ 
                backgroundImage: 'linear-gradient(#27272A 1px, transparent 1px), linear-gradient(90deg, #27272A 1px, transparent 1px)', 
                backgroundSize: '32px 32px'
              }}
            />
            
            {/* Render Specific Visual */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              {content[activeTab].visual}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

/* --- Helper Components --- */

function TabButton({ isActive, onClick, icon, label }: { isActive: boolean; onClick: () => void; icon: React.ReactNode; label: string }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
        isActive 
          ? "bg-[#1F1F22] text-white shadow-lg border border-[#27272A]" 
          : "text-[#71717A] hover:text-white hover:bg-[#18181B]"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

/* --- REALISTIC VISUALS --- */

function EngineeringVisual() {
  return (
    <div className="w-full max-w-[420px] bg-[#121212] border border-[#27272A] rounded-xl overflow-hidden shadow-2xl flex flex-col">
      {/* Header */}
      <div className="h-10 border-b border-[#27272A] bg-[#18181B] flex items-center px-4 justify-between">
        <div className="flex items-center gap-2 text-xs text-[#A1A1AA]">
          <GitPullRequest size={14} />
          <span>taskflow / frontend</span>
          <span className="text-[#52525B]">/</span>
          <span className="text-white">PR #842</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#27272A]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#27272A]"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-5">
        
        {/* PR Status */}
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#8A53FB]/20 flex items-center justify-center shrink-0">
            <GitMerge size={20} className="text-[#A985FC]" />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white">Optimize API response times</h4>
            <div className="flex items-center gap-2 mt-1 text-xs text-[#A1A1AA]">
              <span className="bg-[#8A53FB]/10 text-[#A985FC] px-1.5 py-0.5 rounded border border-[#8A53FB]/20">Merged</span>
              <span>into</span>
              <span className="font-mono text-[#E4E4E7] bg-[#27272A] px-1 rounded">main</span>
              <span>by Alex</span>
            </div>
          </div>
        </div>

        {/* CI/CD Pipeline */}
        <div className="bg-[#0A0A0A] border border-[#27272A] rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-semibold text-white">CI/CD Pipeline</span>
            <span className="text-[#A1A1AA]">2m 14s</span>
          </div>
          
          <div className="flex items-center gap-3">
            <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#E4E4E7]">Build</span>
                <span className="text-emerald-500">Success</span>
              </div>
              <div className="h-1.5 w-full bg-[#27272A] rounded-full overflow-hidden">
                <div className="h-full w-full bg-emerald-500"></div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#E4E4E7]">Unit Tests</span>
                <span className="text-emerald-500">142 Passed</span>
              </div>
              <div className="h-1.5 w-full bg-[#27272A] rounded-full overflow-hidden">
                <div className="h-full w-full bg-emerald-500"></div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full border-2 border-[#8A53FB] border-t-transparent animate-spin shrink-0"></div>
            <div className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-[#E4E4E7]">Deploy to Staging</span>
                <span className="text-[#A985FC]">Running...</span>
              </div>
              <div className="h-1.5 w-full bg-[#27272A] rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-[#8A53FB]"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Terminal Snippet */}
        <div className="bg-[#0A0A0A] border border-[#27272A] rounded-lg p-3 font-mono text-[10px] text-[#A1A1AA]">
          <div className="flex gap-2">
            <span className="text-emerald-500">➜</span>
            <span>git checkout -b fix/api-latency</span>
          </div>
          <div className="flex gap-2 mt-1">
            <span className="text-emerald-500">➜</span>
            <span>npm run test:watch</span>
          </div>
        </div>

      </div>
    </div>
  );
}

function ProductVisual() {
  return (
    <div className="w-full max-w-[420px] bg-[#121212] border border-[#27272A] rounded-xl overflow-hidden shadow-2xl flex flex-col">
      {/* Header */}
      <div className="h-10 border-b border-[#27272A] bg-[#18181B] flex items-center px-4 justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Layout size={14} className="text-[#8A53FB]" />
          <span>Q3 Roadmap</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center text-[9px] font-bold">JD</div>
          <div className="w-5 h-5 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-[9px] font-bold">AM</div>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="p-5 flex flex-col gap-4">
        
        {/* Month Headers */}
        <div className="flex text-[10px] text-[#52525B] font-bold uppercase tracking-wider border-b border-[#27272A] pb-2">
          <div className="w-1/3">July</div>
          <div className="w-1/3">August</div>
          <div className="w-1/3">September</div>
        </div>

        {/* Item 1 */}
        <div className="relative">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-white">Mobile App Redesign</span>
            <span className="text-[10px] text-[#A1A1AA]">75%</span>
          </div>
          <div className="h-8 bg-[#27272A] rounded-md relative overflow-hidden border border-[#3F3F46]">
            <div className="absolute top-0 left-0 bottom-0 w-3/4 bg-[#8A53FB]/20 border-r border-[#8A53FB]/50"></div>
            <div className="absolute inset-0 flex items-center px-3">
              <div className="w-4 h-4 rounded-full bg-[#8A53FB] flex items-center justify-center text-[8px] text-white font-bold">1</div>
              <span className="ml-2 text-[10px] text-[#E4E4E7]">Design System</span>
            </div>
          </div>
        </div>

        {/* Item 2 */}
        <div className="relative pl-[20%]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-white">User Authentication</span>
            <span className="text-[10px] text-[#A1A1AA]">40%</span>
          </div>
          <div className="h-8 bg-[#27272A] rounded-md relative overflow-hidden border border-[#3F3F46]">
            <div className="absolute top-0 left-0 bottom-0 w-2/5 bg-emerald-500/20 border-r border-emerald-500/50"></div>
            <div className="absolute inset-0 flex items-center px-3">
              <div className="w-4 h-4 rounded-full bg-emerald-500 flex items-center justify-center text-[8px] text-white font-bold">2</div>
              <span className="ml-2 text-[10px] text-[#E4E4E7]">SSO Integration</span>
            </div>
          </div>
        </div>

        {/* Item 3 */}
        <div className="relative pl-[45%]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold text-white">Analytics Dashboard</span>
            <span className="text-[10px] text-[#A1A1AA]">10%</span>
          </div>
          <div className="h-8 bg-[#27272A] rounded-md relative overflow-hidden border border-[#3F3F46]">
            <div className="absolute top-0 left-0 bottom-0 w-[10%] bg-orange-500/20 border-r border-orange-500/50"></div>
            <div className="absolute inset-0 flex items-center px-3">
              <div className="w-4 h-4 rounded-full bg-orange-500 flex items-center justify-center text-[8px] text-white font-bold">3</div>
              <span className="ml-2 text-[10px] text-[#E4E4E7]">Data Pipeline</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function DesignVisual() {
  return (
    <div className="w-full max-w-[420px] bg-[#121212] border border-[#27272A] rounded-xl overflow-hidden shadow-2xl flex flex-col">
      {/* Header */}
      <div className="h-10 border-b border-[#27272A] bg-[#18181B] flex items-center px-4 justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Figma size={14} className="text-[#F24E1E]" />
          <span>Design Handoff</span>
        </div>
        <div className="bg-[#27272A] text-[#A1A1AA] text-[9px] px-1.5 py-0.5 rounded border border-[#3F3F46]">
          Read Only
        </div>
      </div>

      <div className="flex flex-1">
        {/* Sidebar (Inspector) */}
        <div className="w-[120px] border-r border-[#27272A] bg-[#0A0A0A] p-3 flex flex-col gap-4">
          <div>
            <div className="text-[9px] text-[#52525B] font-bold uppercase mb-2">Properties</div>
            <div className="space-y-2">
              <div className="flex justify-between text-[10px]">
                <span className="text-[#A1A1AA]">Width</span>
                <span className="text-white font-mono">320px</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-[#A1A1AA]">Height</span>
                <span className="text-white font-mono">48px</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-[#A1A1AA]">Radius</span>
                <span className="text-white font-mono">8px</span>
              </div>
            </div>
          </div>
          
          <div>
            <div className="text-[9px] text-[#52525B] font-bold uppercase mb-2">Colors</div>
            <div className="flex items-center gap-2 text-[10px]">
              <div className="w-3 h-3 rounded-full bg-[#8A53FB] border border-white/10"></div>
              <span className="text-white font-mono">#8A53FB</span>
            </div>
          </div>

          <div>
            <div className="text-[9px] text-[#52525B] font-bold uppercase mb-2">Code</div>
            <div className="text-[9px] text-[#A1A1AA] font-mono bg-[#18181B] p-1.5 rounded border border-[#27272A]">
              bg-purple-600<br/>rounded-lg<br/>shadow-sm
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="flex-1 bg-[#18181B] relative flex items-center justify-center p-6">
          {/* Dotted Grid */}
          <div 
            className="absolute inset-0 opacity-[0.05] pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '12px 12px' }}
          />

          {/* The Component Mockup */}
          <div className="relative group">
            <button className="bg-[#8A53FB] text-white px-6 py-3 rounded-lg font-medium shadow-lg flex items-center gap-2">
              <PlayCircle size={16} />
              Start Project
            </button>

            {/* Comment Bubble */}
            <div className="absolute -top-8 -right-12 bg-white text-black text-[10px] px-2 py-1.5 rounded-lg rounded-bl-none shadow-xl flex items-center gap-1.5 animate-bounce">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>Use 12px padding?</span>
            </div>

            {/* Selection Box */}
            <div className="absolute -inset-2 border border-[#F24E1E] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="absolute -top-4 left-0 bg-[#F24E1E] text-white text-[8px] px-1">Primary Button</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}