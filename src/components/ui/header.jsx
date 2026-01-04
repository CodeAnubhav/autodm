"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Bot, X, Menu } from "lucide-react";
import { useScroll } from "./use-scroll";

export function Header() {
  const scrolled = useScroll(10);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-[88px]">
      <div
        className={`
          mx-auto flex items-center justify-between
          transition-all duration-350 ease-out will-change-transform
          backdrop-blur-xl border border-zinc-200/50
          ${
            scrolled
              ? "max-w-5xl w-[90%] rounded-full bg-white/80 shadow-lg translate-y-2 scale-[0.97]"
              : "max-w-none w-full bg-white/60 border-b shadow-none translate-y-0 scale-100"
          }
          px-6 md:px-12 h-[64px]
        `}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-zinc-900">
          <Bot className="h-6 w-6" />
          <span>AutoGram</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-600">
          <Link href="#how-it-works" className="hover:text-black transition-colors">
            How it Works
          </Link>
          <Link href="#features" className="hover:text-black transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="hover:text-black transition-colors">
            Pricing
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium text-zinc-600 hover:text-black px-3">
            Sign In
          </Link>
          <Button className="rounded-full bg-black text-white hover:bg-zinc-800 shadow-md hover:shadow-lg transition-all">
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-zinc-600"
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-zinc-100 p-6 flex flex-col gap-4 shadow-xl md:hidden animate-in slide-in-from-top-4">
          <Link href="#features" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">
            Features
          </Link>
          <Link href="#pricing" onClick={() => setMobileMenuOpen(false)} className="text-lg font-medium">
            Pricing
          </Link>
          <Button className="w-full bg-black">Get Started</Button>
        </div>
      )}
    </header>
  );
}
