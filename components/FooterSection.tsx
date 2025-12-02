"use client";

import React from "react";
import Link from "next/link";
import { 
  Twitter, 
  Github, 
  Linkedin, 
  Youtube, 
  LayoutGrid, 
  ArrowRight 
} from "lucide-react";

export default function FooterSection() {
  return (
    <footer className="w-full bg-[#050505] border-t border-[#1F1F22] pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* --- Top Section: Brand & Links --- */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 mb-16">
          
          {/* Column 1: Brand (Spans 2 cols on desktop) */}
          <div className="col-span-2 pr-8">
            <Link href="/" className="flex items-center gap-2.5 font-bold text-white text-xl mb-4">
              <div className="w-7 h-7 bg-[#8A53FB] rounded-md flex items-center justify-center">
                <LayoutGrid size={16} className="text-white" />
              </div>
              TaskFlow
            </Link>
            <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6 max-w-[300px]">
              The all-in-one workspace for agile teams. Plan sprints, track progress, and ship software faster without the chaos.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <SocialLink href="#" icon={<Twitter size={18} />} />
              <SocialLink href="#" icon={<Github size={18} />} />
              <SocialLink href="#" icon={<Linkedin size={18} />} />
              <SocialLink href="#" icon={<Youtube size={18} />} />
            </div>
          </div>

          {/* Column 2: Product */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold text-sm">Product</h4>
            <FooterLink href="#">Features</FooterLink>
            <FooterLink href="#">Integrations</FooterLink>
            <FooterLink href="#">Pricing</FooterLink>
            <FooterLink href="#">Changelog</FooterLink>
            <FooterLink href="#">Docs</FooterLink>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold text-sm">Company</h4>
            <FooterLink href="#">About</FooterLink>
            <FooterLink href="#">Careers</FooterLink>
            <FooterLink href="#">Blog</FooterLink>
            <FooterLink href="#">Contact</FooterLink>
            <FooterLink href="#">Partners</FooterLink>
          </div>

          {/* Column 4: Resources */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold text-sm">Resources</h4>
            <FooterLink href="#">Community</FooterLink>
            <FooterLink href="#">Help Center</FooterLink>
            <FooterLink href="#">API Reference</FooterLink>
            <FooterLink href="#">Status</FooterLink>
          </div>

          {/* Column 5: Legal */}
          <div className="flex flex-col gap-4">
            <h4 className="text-white font-semibold text-sm">Legal</h4>
            <FooterLink href="#">Privacy Policy</FooterLink>
            <FooterLink href="#">Terms of Service</FooterLink>
            <FooterLink href="#">Cookie Policy</FooterLink>
            <FooterLink href="#">Security</FooterLink>
          </div>
        </div>

        {/* --- Bottom Section: Newsletter & Copyright --- */}
        <div className="border-t border-[#1F1F22] pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Left: Copyright & Status */}
          <div className="flex flex-col md:flex-row items-center gap-6">
            <span className="text-[#52525B] text-sm">
              © {new Date().getFullYear()} TaskFlow Inc. All rights reserved.
            </span>
            
            {/* System Status Indicator */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#1F1F22] border border-[#27272A]">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-xs font-medium text-[#A1A1AA]">All systems normal</span>
            </div>
          </div>

          {/* Right: Newsletter Input */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative w-full md:w-[280px]">
              <input 
                type="email" 
                placeholder="Subscribe to newsletter" 
                className="w-full bg-[#0A0A0A] border border-[#1F1F22] rounded-lg py-2 pl-4 pr-10 text-sm text-white placeholder:text-[#52525B] focus:outline-none focus:border-[#8A53FB]/50 transition-colors"
              />
              <button className="absolute right-1.5 top-1.5 p-1 bg-[#1F1F22] rounded hover:bg-[#8A53FB] text-[#A1A1AA] hover:text-white transition-all">
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

/* --- Helper Components --- */

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className="text-[#A1A1AA] text-sm hover:text-white transition-colors duration-200"
    >
      {children}
    </Link>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a 
      href={href} 
      className="w-9 h-9 rounded-lg bg-[#121212] border border-[#1F1F22] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#8A53FB]/50 hover:bg-[#8A53FB]/10 transition-all duration-200"
    >
      {icon}
    </a>
  );
}