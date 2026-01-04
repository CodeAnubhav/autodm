"use client";
import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { NotepadTextDashed } from "lucide-react"; // Default icon fallback

export const Footer = ({
  brandName = "YourBrand",
  brandDescription = "Your description here",
  socialLinks = [],
  navLinks = [],
  creatorName,
  creatorUrl,
  brandIcon,
  className,
}) => {
  return (
    <section className={cn("relative w-full mt-0 overflow-hidden", className)}>
      <footer className="border-t border-zinc-200 bg-zinc-50/50 mt-20 relative">
        <div className="max-w-7xl flex flex-col justify-between mx-auto min-h-[30rem] sm:min-h-[35rem] md:min-h-[40rem] relative p-4 py-10">
          
          {/* Top Section: Brand & Links */}
          <div className="flex flex-col mb-12 sm:mb-20 md:mb-0 w-full">
            <div className="w-full flex flex-col items-center">
              <div className="space-y-2 flex flex-col items-center flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-zinc-900 text-3xl font-bold tracking-tighter">
                    {brandName}
                  </span>
                </div>
                <p className="text-zinc-500 font-medium text-center w-full max-w-sm sm:w-96 px-4 sm:px-0 leading-relaxed">
                  {brandDescription}
                </p>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex mb-8 mt-6 gap-6">
                  {socialLinks.map((link, index) => (
                    <Link
                      key={index}
                      href={link.href}
                      className="text-zinc-400 hover:text-black transition-all duration-300 hover:scale-110"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <div className="w-6 h-6">
                        {link.icon}
                      </div>
                      <span className="sr-only">{link.label}</span>
                    </Link>
                  ))}
                </div>
              )}

              {navLinks.length > 0 && (
                <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-zinc-500 max-w-full px-4">
                  {navLinks.map((link, index) => (
                    <Link
                      key={index}
                      className="hover:text-black transition-colors duration-300"
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Section: Copyright & Creator */}
          <div className="mt-20 md:mt-24 flex flex-col gap-2 md:gap-1 items-center justify-center md:flex-row md:items-center md:justify-between px-4 md:px-0 relative z-20">
            <p className="text-sm text-zinc-400 text-center md:text-left">
              © {new Date().getFullYear()} {brandName}. All rights reserved.
            </p>
            {creatorName && creatorUrl && (
              <nav className="flex gap-4">
                <Link
                  href={creatorUrl}
                  target="_blank"
                  className="text-sm text-zinc-400 hover:text-black transition-colors duration-300"
                >
                  Crafted by {creatorName}
                </Link>
              </nav>
            )}
          </div>
        </div>

        {/* 1. Large Background Text (The "Watermark" Effect) */}
        <div 
          className="bg-gradient-to-b from-zinc-200/50 via-zinc-100/20 to-transparent bg-clip-text text-transparent leading-none absolute left-1/2 -translate-x-1/2 bottom-32 md:bottom-24 font-extrabold tracking-tighter pointer-events-none select-none text-center px-4 z-0"
          style={{
            fontSize: 'clamp(3rem, 15vw, 12rem)',
            maxWidth: '95vw'
          }}
        >
          {brandName.toUpperCase()}
        </div>

        {/* 2. Floating Glass Logo Box */}
        <div className="absolute bottom-20 md:bottom-16 left-1/2 -translate-x-1/2 z-10">
           <div className="backdrop-blur-md bg-white/30 border border-white/40 rounded-3xl p-3 shadow-2xl shadow-zinc-200/50">
             <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-zinc-900 to-black rounded-2xl flex items-center justify-center shadow-inner">
               {brandIcon || <NotepadTextDashed className="text-white w-8 h-8" />}
             </div>
           </div>
        </div>

        {/* 3. Bottom Gradient Fade for depth */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none"></div>
      </footer>
    </section>
  );
};