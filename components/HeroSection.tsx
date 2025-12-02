"use client";

import React from "react";
import { 
  Search, Bell, Settings, LayoutGrid, CheckCircle2, 
  Layers, Users, ArrowUpRight, ArrowDownRight, 
  Zap, Clock, Calendar, Flag, Inbox, Activity
} from "lucide-react";

export default function HeroSection() {
  return (
    // Removed 'min-h-screen' to prevent forcing extra height on large screens
    // Reduced pb-[60px] to pb-0 since we handle spacing with the negative margin now
    <section className="relative w-full flex flex-col items-center pt-[135px] pb-0 bg-[#050505] overflow-hidden">
      
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[url('/purplelaser.png')] bg-top bg-no-repeat bg-[length:100%_auto] opacity-100"></div>
      
      {/* Content Container */}
      <div className="relative z-10 w-full max-w-[1400px] px-6 flex flex-col">
        
        {/* --- Text Content --- */}
        <div className="flex flex-col items-start text-left max-w-[1000px]">
          {/* Badge */}
          <div className="inline-flex items-center px-3 py-1.5 mb-6 rounded-md border border-[#8A53FB]/40 bg-[#8A53FB]/10 backdrop-blur-sm shadow-[0_0_15px_rgba(138,83,251,0.2)]">
            <span className="text-xs font-semibold text-[#A985FC] uppercase tracking-wider">
              New: AI Automation 2.0
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-5 drop-shadow-2xl">
            Manage projects at <br /> the speed of thought
          </h1>

          <p className="text-lg text-[#A1A1AA] max-w-[800px] mb-10 leading-relaxed font-normal">
            The all-in-one workspace for agile teams. Plan sprints, track progress, 
            and ship software faster without the chaos.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
            {/* Primary Button */}
            <a
              href="#"
              className="group relative inline-flex justify-center items-center px-6 py-2.5 text-sm font-medium text-white rounded-lg bg-linear-to-b from-[#A985FC] to-[#8A53FB] border border-[#7240D8] shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_10px_rgba(0,0,0,0.5)] hover:brightness-110 hover:-translate-y-1px transition-all duration-200"
            >
              Start for free
            </a>
            <a
              href="#"
              className="inline-flex justify-center items-center px-6 py-2.5 text-sm font-medium text-[#eeeeee] rounded-lg bg-linear-to-b from-[#323232]/80 to-[#141414]/90 backdrop-blur-sm border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_4px_10px_rgba(0,0,0,0.5)] hover:bg-linear-to-b hover:from-[#464646]/90 hover:to-[#1e1e1e]/90 hover:text-white hover:border-white/30 transition-all duration-200"
            >
              View Demo
            </a>
          </div>
        </div>

        {/* --- Mockup Wrapper --- */}
        {/* Added -mb-[200px] to pull the next section up into the faded area */}
        <div className="w-full mt-[124px] -mb-40">
          
          {/* CSS MASK */}
          <div 
            className="relative w-full"
            style={{
              maskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 40%, transparent 100%)'
            }}
          >
            {/* Gradient Border Wrapper */}
            <div className="relative w-full rounded-t-xl p-1px bg-linear-to-b from-white/20 to-transparent shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] overflow-hidden">
              
              {/* Dashboard UI Container */}
              <div className="relative w-full bg-[#080808] rounded-t-xl flex overflow-hidden min-h-[800px] md:min-h-0">
                
                {/* --- FADE OUT OVERLAY --- */}
                <div className="absolute bottom-0 left-0 right-0 h-[600px] bg-linear-to-t from-[#050505] via-[#050505]/90 to-transparent z-20 pointer-events-none"></div>

                {/* 1. Sidebar */}
                <aside className="hidden lg:flex w-[250px] bg-[#0A0A0A] border-r border-[#1F1F22] flex-col p-6 shrink-0 z-10">
                  <div className="flex items-center gap-2.5 mb-8 font-bold text-white">
                    <div className="w-6 h-6 bg-[#8A53FB] rounded-md flex items-center justify-center">
                      <LayoutGrid size={14} className="text-white" />
                    </div>
                    TaskFlow
                  </div>

                  <nav className="flex flex-col gap-1">
                    <SidebarLink icon={<Inbox size={18} />} label="Inbox" />
                    <SidebarLink icon={<CheckCircle2 size={18} />} label="My Tasks" active />
                    <SidebarLink icon={<Layers size={18} />} label="Projects" />
                    <SidebarLink icon={<Calendar size={18} />} label="Roadmap" />
                    
                    <div className="text-[11px] font-semibold text-[#52525B] uppercase tracking-wider mt-4 mb-2 ml-3">
                      Your Teams
                    </div>
                    <SidebarLink icon={<Users size={18} />} label="Engineering" />
                    <SidebarLink icon={<Flag size={18} />} label="Design" />
                    <SidebarLink icon={<Settings size={18} />} label="Settings" />
                  </nav>

                  <div className="mt-auto pt-5 border-t border-[#1F1F22]">
                    <div className="bg-[#121212] rounded-lg p-3 border border-[#1F1F22] mb-4">
                      <span className="block text-xs text-white font-semibold mb-2">Sprint Progress</span>
                      <div className="w-full h-1 bg-[#27272A] rounded-full mb-1.5">
                        <div className="w-3/4 h-full bg-[#8A53FB] rounded-full"></div>
                      </div>
                      <span className="text-[11px] text-[#A1A1AA]">12 days remaining</span>
                    </div>
                    
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-white">
                        AM
                      </div>
                      <div className="flex flex-col">
                        <div className="text-xs font-semibold text-white">Alex Morgan</div>
                        <div className="text-[10px] text-[#A1A1AA]">Product Lead</div>
                      </div>
                    </div>
                  </div>
                </aside>

                {/* 2. Main Content Area */}
                <main className="flex-1 bg-[#050505] flex flex-col min-w-0 z-10">
                  
                  {/* Header */}
                  <header className="h-[70px] border-b border-[#1F1F22] flex items-center justify-between px-8 bg-[#080808]">
                    <div className="relative w-[300px] hidden sm:block">
                      <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] w-4 h-4" />
                      <input 
                        type="text" 
                        placeholder="Search tasks, projects..." 
                        className="w-full bg-[#0F0F0F] border border-[#1F1F22] rounded-md py-2 pl-9 pr-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#8A53FB]/50 transition-colors"
                      />
                    </div>
                    <div className="flex gap-3 ml-auto">
                      <button className="w-8 h-8 rounded-full border border-[#1F1F22] bg-[#0F0F0F] flex items-center justify-center text-[#A1A1AA] hover:text-white transition-colors">
                        <Bell size={16} />
                      </button>
                      <button className="w-8 h-8 rounded-full border border-[#1F1F22] bg-[#0F0F0F] flex items-center justify-center text-[#A1A1AA] hover:text-white transition-colors">
                        <Settings size={16} />
                      </button>
                    </div>
                  </header>

                  {/* Dashboard Content */}
                  <div className="p-8 flex flex-col gap-6 pb-48">
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                      <StatCard 
                        label="Tasks Completed" 
                        value="1,240" 
                        diff="+12.5%" 
                        positive 
                        icon={<CheckCircle2 size={16} />} 
                      />
                      <StatCard 
                        label="Team Velocity" 
                        value="42 pts" 
                        diff="+5.2%" 
                        positive 
                        icon={<Zap size={16} />} 
                      />
                      <StatCard 
                        label="Overdue Tasks" 
                        value="12" 
                        diff="-2" 
                        positive={true} 
                        icon={<Clock size={16} />} 
                      />
                      <StatCard 
                        label="Project Health" 
                        value="94%" 
                        diff="+1.4%" 
                        positive 
                        icon={<Activity size={16} />} 
                      />
                    </div>

                    {/* Split Grid: Chart + List */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
                      
                      {/* Chart Section */}
                      <div className="lg:col-span-2 bg-[#0A0A0A] border border-[#1F1F22] rounded-xl p-6 flex flex-col h-full">
                        <div className="flex justify-between items-start mb-6">
                          <div>
                            <h3 className="text-base font-semibold text-white">Productivity Trends</h3>
                            <p className="text-xs text-[#A1A1AA]">Story points completed this week</p>
                          </div>
                          <select className="bg-[#18181B] border border-[#1F1F22] text-white text-xs rounded-md px-2.5 py-1.5 outline-none cursor-pointer">
                            <option>Sprint 24</option>
                            <option>Sprint 23</option>
                          </select>
                        </div>

                        {/* CSS Bar Chart */}
                        <div className="flex w-full h-[300px] lg:h-full min-h-[250px]">
                          {/* Y-Axis Labels */}
                          <div className="flex flex-col justify-between pr-3 border-r border-[#1F1F22] text-[11px] text-[#A1A1AA] pb-5">
                            <span>80</span>
                            <span>60</span>
                            <span>40</span>
                            <span>20</span>
                            <span>0</span>
                          </div>
                          
                          {/* Chart Area */}
                          <div className="relative flex-1 flex items-end justify-around pl-3 pb-0">
                            {/* Horizontal Grid Lines */}
                            {[0, 1, 2, 3].map((i) => (
                              <div key={i} className="absolute left-0 right-0 h-1px bg-white/3" style={{ top: `${i * 25}%` }}></div>
                            ))}

                            {/* Bars */}
                            <ChartBar height="45%" label="Mon" />
                            <ChartBar height="65%" label="Tue" />
                            <ChartBar height="85%" label="Wed" active />
                            <ChartBar height="55%" label="Thu" />
                            <ChartBar height="75%" label="Fri" />
                            <ChartBar height="40%" label="Sat" />
                            <ChartBar height="50%" label="Sun" />
                          </div>
                        </div>
                      </div>

                      {/* List Section */}
                      <div className="bg-[#0A0A0A] border border-[#1F1F22] rounded-xl p-6 flex flex-col h-full">
                        <div className="flex justify-between items-center mb-5">
                          <h3 className="text-base font-semibold text-white">Active Priorities</h3>
                          <a href="#" className="text-xs text-[#A985FC] hover:text-white transition-colors">View All</a>
                        </div>
                        
                        <div className="flex flex-col justify-between h-full gap-2">
                          <ListItem initials="OM" bg="bg-blue-500" task="Q3 Roadmap Planning" assignee="Olivia M." priority="High" status="In Progress" />
                          <ListItem initials="JL" bg="bg-violet-500" task="Mobile App Redesign" assignee="Jackson L." priority="Medium" status="Review" />
                          <ListItem initials="IN" bg="bg-pink-500" task="Fix Auth Bug" assignee="Isabella N." priority="High" status="Done" />
                          <ListItem initials="WK" bg="bg-orange-500" task="Update API Docs" assignee="Will Kim" priority="Low" status="Done" />
                          <ListItem initials="AS" bg="bg-emerald-500" task="User Testing" assignee="Anna S." priority="Medium" status="In Progress" />
                          <ListItem initials="MP" bg="bg-indigo-500" task="Database Migration" assignee="Mike P." priority="High" status="Pending" />
                        </div>
                      </div>

                    </div>
                  </div>
                </main>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* --- Sub-Components --- */

function SidebarLink({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <a
      href="#"
      className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
        active
          ? "bg-[rgba(138,83,251,0.2)] text-[#A985FC] border border-[rgba(138,83,251,0.2)]"
          : "text-[#A1A1AA] hover:bg-white/5 hover:text-white border border-transparent"
      }`}
    >
      {icon}
      {label}
    </a>
  );
}

function StatCard({ label, value, diff, positive, icon }: { label: string; value: string; diff: string; positive: boolean; icon: React.ReactNode }) {
  return (
    <div className="relative bg-[#0A0A0A] border border-[#1F1F22] rounded-xl p-5 overflow-hidden group">
      {/* Top Glow */}
      <div className="absolute top-0 left-0 right-0 h-1px bg-linear-to-r from-transparent via-white/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="flex justify-between mb-3">
        <span className="text-xs font-medium text-[#A1A1AA]">{label}</span>
        <div className="text-[#A1A1AA] opacity-50">{icon}</div>
      </div>
      <div className="text-2xl font-bold text-white mb-1">{value}</div>
      <div className={`text-xs font-medium flex items-center gap-1 ${positive ? "text-[#10B981]" : "text-[#EF4444]"}`}>
        {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
        {diff} <span className="text-[#A1A1AA] font-normal">vs last sprint</span>
      </div>
    </div>
  );
}

function ChartBar({ height, label, active = false }: { height: string; label: string; active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2 w-full h-full justify-end z-10 group cursor-pointer">
      <div 
        className={`w-7 rounded-t-sm transition-all duration-500 relative ${
          active 
            ? "bg-linear-to-b from-[#8A53FB] to-[rgba(138,83,251,0.4)] shadow-[0_0_15px_rgba(138,83,251,0.2)]" 
            : "bg-[#27272A] group-hover:bg-[#8A53FB]"
        }`}
        style={{ height }}
      >
        {/* Tooltip Mockup */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          {height}
        </div>
      </div>
      <span className="text-xs text-[#A1A1AA]">{label}</span>
    </div>
  );
}

function ListItem({ initials, bg, task, assignee, priority, status }: { initials: string; bg: string; task: string; assignee: string; priority: string; status: "Done" | "In Progress" | "Review" | "Pending" }) {
  
  // Helper for status colors
  const getStatusColor = (s: string) => {
    switch(s) {
      case "Done": return "text-[#10B981] bg-[rgba(16,185,129,0.15)]";
      case "In Progress": return "text-[#3B82F6] bg-[rgba(59,130,246,0.15)]";
      case "Review": return "text-[#F59E0B] bg-[rgba(245,158,11,0.15)]";
      default: return "text-[#A1A1AA] bg-white/5";
    }
  };

  return (
    <div className="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white ${bg}`}>
          {initials}
        </div>
        <div className="flex flex-col">
          <div className="text-sm font-medium text-white">{task}</div>
          <div className="text-xs text-[#A1A1AA]">{assignee}</div>
        </div>
      </div>
      <div className="text-right flex flex-col items-end gap-1">
        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${getStatusColor(status)}`}>
          {status}
        </span>
        <span className="text-[10px] text-[#A1A1AA] font-medium uppercase tracking-wide">{priority}</span>
      </div>
    </div>
  );
}