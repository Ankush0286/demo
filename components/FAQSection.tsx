"use client";

import React, { useState } from "react";
import { Plus, Minus, HelpCircle, ArrowRight } from "lucide-react";

export default function FAQSection() {
  const faqs = [
    {
      question: "Is there a free trial available?",
      answer: "Yes, we offer a 14-day free trial with full access to all Pro features. No credit card is required to start, and you can cancel anytime."
    },
    {
      question: "Can I migrate my data from Jira or Asana?",
      answer: "Absolutely. We provide one-click import tools for Jira, Asana, Trello, and Linear. Your history, comments, and attachments will be preserved during the migration."
    },
    {
      question: "How does the AI automation pricing work?",
      answer: "AI features are included in all paid plans. We use a token-based system that refreshes monthly. For heavy usage, we offer add-on packs so you never run out of automation capacity."
    },
    {
      question: "Is TaskFlow secure for enterprise use?",
      answer: "Security is our top priority. We are SOC2 Type II compliant, encrypt data at rest and in transit, and offer SSO (Single Sign-On) for Enterprise plans."
    },
    {
      question: "Do you offer discounts for non-profits?",
      answer: "Yes! We offer a 50% discount for registered non-profit organizations and educational institutions. Contact our support team with your documentation to apply."
    },
    {
      question: "Can I invite guests to my projects?",
      answer: "Yes, you can invite unlimited guest users (clients, freelancers) to specific projects for free. They can view tasks and leave comments but cannot create new projects."
    }
  ];

  return (
    <section className="w-full bg-[#050505] py-24 border-t border-[#1F1F22]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          
          {/* --- LEFT COLUMN: Header (Normal Scroll) --- */}
          <div className="lg:col-span-5">
            {/* Removed 'sticky top-24' class here */}
            <div>
              
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-[#8A53FB]/30 bg-[#8A53FB]/10 text-[#A985FC] text-xs font-bold uppercase tracking-wider">
                <HelpCircle size={12} />
                Support
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                Frequently asked questions
              </h2>
              
              <p className="text-[#A1A1AA] text-lg leading-relaxed mb-8">
                Everything you need to know about TaskFlow, billing, and our features. Can&apos;t find the answer you&apos;re looking for?
              </p>

              {/* Simple CTA Link */}
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-white font-medium hover:text-[#8A53FB] transition-colors group"
              >
                Chat with our support team
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>

            </div>
          </div>

          {/* --- RIGHT COLUMN: Accordion --- */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

/* --- Accordion Item Component --- */

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className={`border rounded-xl transition-all duration-300 ${
        isOpen 
          ? "bg-[#0A0A0A] border-[#8A53FB]/50 shadow-[0_0_15px_rgba(138,83,251,0.1)]" 
          : "bg-transparent border-[#1F1F22] hover:border-[#27272A]"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left group"
      >
        <span className={`text-[15px] font-medium transition-colors ${isOpen ? "text-white" : "text-[#E4E4E7] group-hover:text-white"}`}>
          {question}
        </span>
        <div className={`p-1 rounded-md transition-all duration-300 ${
          isOpen 
            ? "bg-[#8A53FB] text-white rotate-180" 
            : "bg-[#18181B] text-[#A1A1AA] group-hover:text-white"
        }`}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>

      {/* Smooth Height Animation using Grid */}
      <div 
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 text-[14px] leading-relaxed text-[#A1A1AA]">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}