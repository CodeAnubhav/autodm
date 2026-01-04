"use client";
import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Twitter, Instagram, Linkedin, Github, Send } from "lucide-react";

export const Footer = () => {
  return (
    <section className="relative w-full bg-zinc-50 py-12 px-4 md:py-15 overflow-hidden">
      
      {/* 1. BACKGROUND WATERMARK */}
      <div className="absolute inset-x-0 bottom-[-2%] flex justify-center pointer-events-none z-0">
        <h1 className="text-[12vw] md:text-[22vw] font-bold text-zinc-200/80 tracking-tighter leading-none select-none">
          AUTOGRAM
        </h1>
      </div>

      {/* 2. THE FLOATING CARD */}
      <div className="relative z-10 max-w-5xl mx-auto bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-zinc-200/50 border border-zinc-100/80 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-20">
          
          {/* LEFT: BRANDING & MISSION */}
          <div className="flex flex-col max-w-md space-y-6">
            <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight text-black">
              <Bot className="h-6 w-6" />
              <span>AutoGram</span>
            </Link>
            <p className="text-zinc-500 leading-relaxed text-base font-medium">
              The automation tool for creators who value their sleep. 
              Turn comments into conversations and likes into leads.
            </p>
            
            {/* Social Icons - Clean & Minimal */}
            <div className="flex items-center gap-3 mt-2">
               <SocialIcon href="#" icon={<Twitter className="w-5 h-5" />} />
               <SocialIcon href="#" icon={<Instagram className="w-5 h-5" />} />
               <SocialIcon href="#" icon={<Linkedin className="w-5 h-5" />} />
            </div>
          </div>

          {/* RIGHT: NEWSLETTER / ACTION AREA (Replaces the empty links) */}
          <div className="flex flex-col w-full md:w-auto md:min-w-[300px] space-y-4">
            <h4 className="font-bold text-zinc-900 text-lg">Stay in the loop</h4>
            <p className="text-zinc-500 text-sm">
              Get the latest automation tips and product updates.
            </p>
            
            <div className="flex gap-2 w-full max-w-sm">
                <Input 
                  placeholder="Enter your email" 
                  className="bg-zinc-50 border-zinc-200 rounded-xl h-11 focus-visible:ring-black" 
                />
                <Button size="icon" className="h-11 w-11 rounded-xl bg-black hover:bg-zinc-800 shrink-0">
                    <Send className="h-4 w-4 text-white" />
                </Button>
            </div>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent my-10"></div>

        {/* BOTTOM: COPYRIGHT & SIMPLE NAV */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium text-zinc-400">
          <p>© {new Date().getFullYear()} AutoGram Inc.</p>
          
          {/* Simple One-Row Navigation for the pages you DO have */}
          <div className="flex gap-6 md:gap-8">
            <Link href="#features" className="hover:text-black transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-black transition-colors">Pricing</Link>
            <Link href="mailto:hello@autogram.com" className="hover:text-black transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

// Helper Component
const SocialIcon = ({ href, icon }) => (
  <Link 
    href={href} 
    className="text-zinc-400 hover:text-white hover:bg-black p-2.5 rounded-full transition-all duration-300 border border-transparent hover:border-black hover:shadow-lg"
  >
    {icon}
  </Link>
);