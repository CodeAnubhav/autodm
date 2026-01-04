"use client"; 

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

import { Header } from "@/components/ui/header";
import { Button } from "@/components/ui/button";
import { InfiniteGridBg } from "@/components/ui/infinite-grid-bg";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { Footer } from "@/components/ui/animated-footer";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

import { 
  Bot, Zap, BarChart3, ArrowRight, CheckCircle2, Twitter, Instagram, Linkedin, Github, MessageSquare, Sparkles, TrendingUp, Link2, AtSign, Mail, DollarSign, Bell
} from "lucide-react";

export default function LandingPage() {
  
  // Footer Data
  const footerNavs = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Affiliates", href: "#" },
    { label: "Terms", href: "#" },
  ];
  const footerSocials = [
    { icon: <Twitter />, href: "#", label: "Twitter" },
    { icon: <Instagram />, href: "#", label: "Instagram" },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-950 selection:bg-zinc-900 selection:text-white font-sans">
      <Header />
      <main className="flex flex-col items-center overflow-hidden">
        
        {/* HERO SECTION (Unchanged) */}
        <section className="w-full relative pt-20 pb-10">
          <InfiniteGridBg className="z-0" />
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent z-10" />
          <div className="relative z-20">
            <ContainerScroll
              titleComponent={
                <>
                  <div className="flex items-center justify-center mb-8 animate-fade-in-up">
                      <span className="rounded-full border border-zinc-200 bg-white/80 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-zinc-600 shadow-sm flex items-center gap-2">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                          </span>
                          Verified by Meta APIs
                      </span>
                  </div>
                  <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-black mb-6 leading-[0.9]">
                    Automate your <br />
                    <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                       Instagram DMs.
                    </span>
                  </h1>
                  <p className="max-w-xl mx-auto text-lg md:text-xl text-zinc-500 mb-8 leading-relaxed font-medium">
                     Trigger auto-replies from comments, mentions, and stories. The #1 growth tool for creators who value their sleep.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
                      <Button size="lg" className="rounded-full h-14 px-8 text-lg bg-black hover:bg-zinc-800 text-white shadow-xl shadow-zinc-950/10 transition-all hover:scale-105">
                          Start Free Trial <ArrowRight className="ml-2 h-5 w-5"/>
                      </Button>
                      <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg border-zinc-200 text-zinc-900 hover:bg-zinc-50 bg-white">
                          Watch Demo
                      </Button>
                  </div>
                </>
              }
            >
              <div className="relative w-full h-full bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
                 <Image
                  src="/background.png"
                  alt="Dashboard"
                  fill
                  className="object-cover opacity-90"
                 />
                 <div className="absolute bottom-6 right-6 bg-green-500/90 backdrop-blur text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg">
                   +420 Leads Today
                 </div>
              </div>
            </ContainerScroll>
          </div>
        </section>

        {/* -----------------------------------------------------------
           HOW IT WORKS (Parallax with Abstract UI Visuals)
        ------------------------------------------------------------ */}
        <section id="how-it-works" className="w-full py-32 bg-zinc-50 border-y border-zinc-200 overflow-hidden">
           <div className="container mx-auto px-6 max-w-6xl">
              <div className="text-center mb-24">
                 <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">Built for scale.</h2>
                 <p className="text-zinc-500 text-xl max-w-2xl mx-auto">
                    We replaced the complex setups with a simple 3-step workflow.
                 </p>
              </div>

              {/* Step 1: Connect */}
              <ParallaxSection 
                title="1. Connect & Sync"
                desc="Securely link your Instagram account. We import your posts and reels instantly via the official API."
                reversed={false}
              >
                 <VisualConnect />
              </ParallaxSection>

              {/* Step 2: Triggers */}
              <ParallaxSection 
                title="2. Define Triggers"
                desc="Tell our AI what to look for. 'Send price', 'DM me', or any emoji. We listen to everything 24/7."
                reversed={true}
              >
                 <VisualTriggers />
              </ParallaxSection>

              {/* Step 3: Profit */}
              <ParallaxSection 
                title="3. Watch Profit Grow"
                desc="Our bot slides into their DMs with your link, coupon, or lead magnet. You watch the sales roll in."
                reversed={false}
              >
                 <VisualProfit />
              </ParallaxSection>
           </div>
        </section>

        {/* -----------------------------------------------------------
           FEATURES (Bento Grid with Mini Visuals)
        ------------------------------------------------------------ */}
        <section id="features" className="container mx-auto py-32 px-6 max-w-7xl">
            <div className="text-center mb-20">
               <h2 className="text-4xl font-bold tracking-tight mb-4">Everything you need</h2>
               <p className="text-zinc-500 text-lg">Packed with features, not clutter.</p>
            </div>

            <BentoGrid>
              {featuresData.map((item, i) => (
                <BentoGridItem
                  key={i}
                  title={item.title}
                  description={item.description}
                  header={item.header}
                  icon={item.icon}
                  className={i === 0 || i === 3 ? "md:col-span-2" : ""}
                />
              ))}
            </BentoGrid>
        </section>

        {/* -----------------------------------------------------------
           PRICING (Glassmorphism)
        ------------------------------------------------------------ */}
        <section id="pricing" className="w-full py-32 relative overflow-hidden">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[120px] -z-10" />
           <div className="container mx-auto px-6 max-w-5xl">
              <div className="text-center mb-20">
                 <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Simple, transparent pricing</h2>
                 <p className="text-zinc-500 text-lg">Start free. Upgrade as you grow.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8">
                 <GlassPricingCard title="Starter" price="$0" desc="For testing the waters" features={['1 Instagram Account', '50 Automations/mo', 'Basic Analytics']} />
                 <GlassPricingCard title="Pro" price="$29" desc="For growing creators" highlight features={['3 Instagram Accounts', 'Unlimited Automations', 'Remove Branding', 'Priority Support']} />
                 <GlassPricingCard title="Agency" price="$99" desc="For serious businesses" features={['Unlimited Accounts', 'Team Seats', 'Dedicated Manager', 'API Access']} />
              </div>
           </div>
        </section>

        <Footer brandName="AutoGram" brandDescription="The #1 Automation Tool for Instagram Creators." brandIcon={<Bot className="text-white w-10 h-10" />} navLinks={footerNavs} socialLinks={footerSocials} creatorName="AutoGram Team" creatorUrl="#" />

      </main>
    </div>
  );
}

/* --------------------------------------------------------------------------
   HELPER COMPONENTS & VISUALIZATIONS
   -------------------------------------------------------------------------- */

// Parallax Section Wrapper (Updated to accept children instead of image URL)
function ParallaxSection({ title, desc, children, reversed }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]); // Gentle parallax movement

  return (
    <div ref={ref} className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-24 mb-32`}>
       <div className="flex-1 space-y-6">
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight">{title}</h3>
          <p className="text-xl text-zinc-500 leading-relaxed">{desc}</p>
          <Button variant="outline" className="rounded-full border-zinc-300">Learn more</Button>
       </div>
       {/* The container for the visual visualization */}
       <div className="flex-1 w-full relative h-[350px] md:h-[450px] rounded-[2.5rem] bg-zinc-100 border border-zinc-200 overflow-hidden flex items-center justify-center p-8">
          <motion.div style={{ y }} className="w-full">
             {children}
          </motion.div>
       </div>
    </div>
  )
}

// --- VISUALIZATION 1: CONNECT ---
const VisualConnect = () => (
    <div className="flex items-center justify-center gap-4 relative">
        {/* Instagram Card */}
        <div className="w-32 h-32 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-2xl shadow-lg flex items-center justify-center rotate-[-6deg] z-10">
            <Instagram className="text-white w-12 h-12" />
        </div>
        {/* Connector Icon */}
        <div className="z-20 bg-white rounded-full p-3 shadow-xl border border-zinc-100">
            <Link2 className="text-zinc-900 w-6 h-6" />
        </div>
        {/* AutoGram Card */}
        <div className="w-32 h-32 bg-black rounded-2xl shadow-lg flex items-center justify-center rotate-[6deg] z-10">
            <Bot className="text-white w-12 h-12" />
        </div>
         {/* Background Decorative Circles */}
        <div className="absolute bg-zinc-200/50 w-64 h-64 rounded-full -z-10 blur-2xl"></div>
    </div>
);

// --- VISUALIZATION 2: TRIGGERS (Logic Block UI) ---
const VisualTriggers = () => (
    <div className="flex flex-col gap-3 w-full max-w-md mx-auto shadow-sm">
        {/* "IF" Block */}
        <div className="bg-white border border-zinc-200 rounded-xl p-4 flex items-center gap-3">
            <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md text-sm">IF</span>
            <MessageSquare className="w-4 h-4 text-zinc-400" />
            <span className="text-zinc-600 text-sm">Comment contains:</span>
            <span className="font-mono text-xs bg-zinc-100 px-2 py-1 rounded">"link"</span>
        </div>
        {/* Connector Line */}
        <div className="h-6 w-0.5 bg-zinc-200 ml-8"></div>
        {/* "THEN" Block */}
        <div className="bg-white border border-zinc-200 rounded-xl p-4 flex items-center gap-3">
            <span className="font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md text-sm">THEN</span>
            <Mail className="w-4 h-4 text-zinc-400" />
            <span className="text-zinc-600 text-sm">Send DM:</span>
            <span className="font-mono text-xs bg-zinc-100 px-2 py-1 rounded overflow-hidden text-ellipsis whitespace-nowrap max-w-[120px]">"Hey! Here is the link..."</span>
        </div>
    </div>
);

// --- VISUALIZATION 3: PROFIT (Notification Feed) ---
const VisualProfit = () => (
    <div className="relative w-full max-w-sm mx-auto h-64 bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden p-4">
        {/* Background Graph */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-green-50 to-transparent opacity-50">
            <TrendingUp className="absolute bottom-4 right-4 text-green-200 w-16 h-16" />
        </div>
        
        {/* Notifications Stack */}
        <div className="flex flex-col gap-3 relative z-10">
            <div className="bg-black text-white p-3 rounded-xl shadow-lg flex items-center gap-3 animate-in slide-in-from-bottom-4 fade-in duration-700">
                <div className="bg-green-500 rounded-full p-1.5"><DollarSign className="w-4 h-4 text-white" /></div>
                <div><p className="font-bold text-sm">$29.00 Sale</p><p className="text-xs text-zinc-400">Just now via AutoDM</p></div>
            </div>
             <div className="bg-white border border-zinc-100 p-3 rounded-xl shadow-md flex items-center gap-3 opacity-80 animate-in slide-in-from-bottom-3 fade-in duration-700 delay-300">
                <div className="bg-blue-500 rounded-full p-1.5"><Bell className="w-4 h-4 text-white" /></div>
                <div><p className="font-bold text-sm text-zinc-900">New Lead Collected</p><p className="text-xs text-zinc-500">@john_doe requested ebook</p></div>
            </div>
        </div>
    </div>
);


// --- BENTO GRID VISUALS (Mini Headers) ---
const BentoVisualReplies = () => (
    <div className="flex flex-col gap-2 p-4 bg-gradient-to-br from-indigo-50 to-white h-full rounded-xl justify-end">
        <div className="bg-white p-2 rounded-lg rounded-bl-none border border-zinc-100 shadow-sm text-xs text-zinc-500 w-2/3 self-start animate-pulse">Link please?</div>
        <div className="bg-indigo-600 text-white p-2 rounded-lg rounded-br-none shadow-sm text-xs w-2/3 self-end">Sent! Check DMs ⚡️</div>
    </div>
);

const BentoVisualSentiment = () => (
    <div className="flex gap-2 p-4 bg-gradient-to-br from-green-50 to-white h-full rounded-xl items-center justify-center">
        <div className="bg-white border border-green-100 p-2 rounded-lg flex flex-col items-center shadow-sm">
            <Sparkles className="w-5 h-5 text-green-500 mb-1" /><span className="text-xs font-bold text-green-700">Pos</span><span className="text-[10px] text-zinc-400">98%</span>
        </div>
        <div className="bg-white border border-red-50 p-2 rounded-lg flex flex-col items-center shadow-sm opacity-50">
             <span className="text-xs font-bold text-red-700 mt-6">Neg</span><span className="text-[10px] text-zinc-400">2%</span>
        </div>
    </div>
);

const BentoVisualAnalytics = () => (
    <div className="relative p-4 bg-gradient-to-tl from-zinc-100 to-white h-full rounded-xl overflow-hidden">
        <TrendingUp className="absolute bottom-2 right-2 w-8 h-8 text-zinc-200" />
        <div className="flex items-end gap-1 h-16 w-full mt-auto">
            <div className="bg-indigo-200 w-1/5 h-[30%] rounded-t-sm"></div>
            <div className="bg-indigo-300 w-1/5 h-[50%] rounded-t-sm"></div>
            <div className="bg-indigo-400 w-1/5 h-[40%] rounded-t-sm"></div>
            <div className="bg-indigo-500 w-1/5 h-[80%] rounded-t-sm"></div>
            <div className="bg-indigo-600 w-1/5 h-[100%] rounded-t-sm"></div>
        </div>
    </div>
);

const BentoVisualMentions = () => (
    <div className="flex items-center justify-center p-4 bg-gradient-to-br from-pink-50 to-orange-50 h-full rounded-xl">
        <div className="relative">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px]">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <AtSign className="w-6 h-6 text-zinc-400" />
                </div>
            </div>
             <div className="absolute -bottom-1 -right-1 bg-indigo-600 rounded-full p-1 border-2 border-white">
                <MessageSquare className="w-3 h-3 text-white" />
            </div>
        </div>
    </div>
);


// Bento Grid Data Source
const featuresData = [
  {
    title: "Instant Auto-Replies",
    description: "Respond to common comments in under 2 seconds.",
    header: <BentoVisualReplies />,
    icon: <Zap className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "AI Sentiment Analysis",
    description: "Prioritize positive engagement automatically.",
    header: <BentoVisualSentiment />,
    icon: <Sparkles className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Growth Analytics",
    description: "Track DMs sent and leads collected daily.",
    header: <BentoVisualAnalytics />,
    icon: <BarChart3 className="h-4 w-4 text-neutral-500" />,
  },
  {
    title: "Story Mention Replies",
    description: "Instantly thank users who tag you in stories.",
    header: <BentoVisualMentions />,
    icon: <Instagram className="h-4 w-4 text-neutral-500" />,
  },
];

// Glass Pricing Card (Unchanged)
function GlassPricingCard({ title, price, desc, features, highlight = false }) {
   return (
      <div className={`relative p-8 rounded-[2rem] border transition-all duration-300 hover:-translate-y-2 ${highlight ? 'bg-black text-white border-black shadow-2xl' : 'bg-white/50 backdrop-blur-xl border-zinc-200 hover:border-zinc-300 hover:shadow-xl'}`}>
         {highlight && <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">MOST POPULAR</div>}
         <h3 className={`font-semibold text-lg mb-2 ${highlight ? 'text-zinc-300' : 'text-zinc-500'}`}>{title}</h3>
         <div className="flex items-baseline gap-1 mb-1"><span className="text-4xl font-bold tracking-tight">{price}</span><span className={`text-sm ${highlight ? 'text-zinc-400' : 'text-zinc-500'}`}>/month</span></div>
         <p className={`text-sm mb-8 ${highlight ? 'text-zinc-400' : 'text-zinc-500'}`}>{desc}</p>
         <ul className="space-y-4 mb-8">{features.map((f, i) => (<li key={i} className="flex items-center gap-3 text-sm"><CheckCircle2 className={`h-4 w-4 ${highlight ? 'text-green-400' : 'text-black'}`} /><span className={highlight ? 'text-zinc-300' : 'text-zinc-700'}>{f}</span></li>))}</ul>
         <Button className={`w-full h-12 rounded-full font-semibold ${highlight ? 'bg-white text-black hover:bg-zinc-200' : 'bg-black text-white hover:bg-zinc-800'}`}>Get Started</Button>
      </div>
   )
}