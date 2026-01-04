import Link from "next/link";
import Image from "next/image";
import { Header } from "@/components/ui/header";
import { Button } from "@/components/ui/button";
import { InfiniteGridBg } from "@/components/ui/infinite-grid-bg";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { Footer } from "@/components/ui/animated-footer"; // Import the new footer
import { 
  Bot, // We use this as the brand icon
  Zap, 
  BarChart3, 
  ArrowRight, 
  CheckCircle2, 
  Twitter,
  Instagram,
  Linkedin,
  Github
} from "lucide-react";

export default function LandingPage() {
  
  // Footer Data configuration
  const footerNavs = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Affiliates", href: "#" },
    { label: "Terms", href: "#" },
    { label: "Privacy", href: "#" },
  ];

  const footerSocials = [
    { icon: <Twitter />, href: "#", label: "Twitter" },
    { icon: <Instagram />, href: "#", label: "Instagram" },
    { icon: <Github />, href: "#", label: "GitHub" },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-950 selection:bg-zinc-900 selection:text-white font-sans">
      
      <Header />

      <main className="flex flex-col items-center overflow-hidden">
        
        {/* ... [KEEP YOUR HERO SECTION EXACTLY AS IS] ... */}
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

        {/* ... [KEEP HOW IT WORKS SECTION] ... */}
        <section id="how-it-works" className="w-full py-24 bg-zinc-50 border-y border-zinc-200">
           {/* ... [Your existing StepCards code] ... */}
           <div className="container mx-auto px-6 max-w-6xl">
              <div className="text-center mb-16">
                 <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">How it works</h2>
                 <p className="text-zinc-500 text-lg">Set it up once, run it forever.</p>
              </div>
              <div className="grid md:grid-cols-3 gap-8 relative">
                 <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-zinc-300 to-transparent -z-10"></div>
                 <StepCard number="1" title="Connect Account" desc="Securely link your Instagram account via the official Meta API in 30 seconds." />
                 <StepCard number="2" title="Set Triggers" desc="Choose keywords. Example: If user comments 'ebook', send them the link via DM." />
                 <StepCard number="3" title="Watch Sales Grow" desc="AutoGram handles the conversations 24/7 while you focus on creating content." />
              </div>
           </div>
        </section>

        {/* ... [KEEP FEATURES SECTION] ... */}
        <section id="features" className="container mx-auto py-24 px-6 max-w-6xl">
           {/* ... [Your existing Feature code] ... */}
           <div className="grid md:grid-cols-2 gap-16 items-center">
               <div className="space-y-8">
                  <h2 className="text-4xl font-bold tracking-tight">Turn Comments into <br/><span className="text-indigo-600">Cash Flow.</span></h2>
                  <p className="text-lg text-zinc-500 leading-relaxed">
                     Manually replying to "Link please" is a waste of time. AutoGram detects intent and delivers your product immediately.
                  </p>
                  <ul className="space-y-4">
                     <FeatureItem text="Auto-reply to comments on Posts & Reels" />
                     <FeatureItem text="Reply to Story Mentions instantly" />
                     <FeatureItem text="Drip campaigns in DMs" />
                     <FeatureItem text="Export leads to CSV or Zapier" />
                  </ul>
               </div>
               <div className="bg-zinc-100 rounded-3xl p-8 border border-zinc-200 relative aspect-square flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
                  <div className="w-64 bg-white rounded-2xl shadow-xl border border-zinc-100 p-4 space-y-3 z-10">
                     <div className="flex items-center gap-3 border-b border-zinc-50 pb-2">
                        <div className="w-8 h-8 bg-pink-500 rounded-full"></div>
                        <div className="text-xs font-bold text-zinc-800">User123</div>
                     </div>
                     <div className="bg-zinc-100 p-2 rounded-lg rounded-tl-none text-xs text-zinc-600 w-fit">Send me the link! 🔥</div>
                     <div className="bg-indigo-600 p-2 rounded-lg rounded-tr-none text-xs text-white w-fit ml-auto">Sent! Check your DMs 🚀</div>
                  </div>
               </div>
            </div>
        </section>

        {/* ... [KEEP PRICING SECTION] ... */}
        <section id="pricing" className="w-full py-24 bg-black text-white">
           {/* ... [Your existing Pricing code] ... */}
           <div className="container mx-auto px-6 max-w-5xl text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple Pricing</h2>
              <p className="text-zinc-400 mb-16 text-lg">Start for free. Upgrade when you go viral.</p>
              <div className="grid md:grid-cols-3 gap-8 text-left">
                 <PricingCard title="Starter" price="$0" features={['1 Instagram Account', '100 Automations/mo', 'Basic Analytics', 'Community Support']} />
                 <PricingCard title="Creator" price="$29" highlight features={['3 Instagram Accounts', 'Unlimited Automations', 'Remove Branding', 'Priority Support', 'AI Chatbot']} />
                 <PricingCard title="Agency" price="$99" features={['10 Instagram Accounts', 'Unlimited Automations', 'Team Seats', 'Dedicated Manager', 'API Access']} />
              </div>
           </div>
        </section>

        {/* --- REPLACED OLD FOOTER WITH NEW ANIMATED FOOTER --- */}
        <Footer 
          brandName="AutoGram"
          brandDescription="The #1 Automation Tool for Instagram Creators."
          brandIcon={<Bot className="text-white w-10 h-10" />}
          navLinks={footerNavs}
          socialLinks={footerSocials}
          creatorName="YourName"
          creatorUrl="#"
        />

      </main>
    </div>
  );
}

// ... [KEEP YOUR HELPER COMPONENTS: StepCard, FeatureItem, PricingCard] ...
function StepCard({ number, title, desc }) {
   return (
      <div className="bg-white p-8 rounded-2xl border border-zinc-200 shadow-sm relative z-10 hover:-translate-y-1 transition-transform duration-300">
         <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg shadow-zinc-200">{number}</div>
         <h3 className="text-xl font-bold mb-3">{title}</h3>
         <p className="text-zinc-500 leading-relaxed text-sm">{desc}</p>
      </div>
   )
}
function FeatureItem({ text }) {
   return <div className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" /><span className="text-zinc-700 font-medium">{text}</span></div>
}
function PricingCard({ title, price, features, highlight = false }) {
   return (
      <div className={`p-8 rounded-3xl border ${highlight ? 'border-indigo-500 bg-zinc-900 relative overflow-hidden' : 'border-zinc-800 bg-black'}`}>
         {highlight && <div className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>}
         <h3 className="text-zinc-400 font-medium mb-2">{title}</h3>
         <div className="text-4xl font-bold mb-6">{price}<span className="text-lg text-zinc-500 font-normal">/mo</span></div>
         <ul className="space-y-4 mb-8">{features.map((f, i) => (<li key={i} className="flex items-center gap-3 text-sm text-zinc-300"><CheckCircle2 className={`h-4 w-4 ${highlight ? 'text-indigo-400' : 'text-zinc-600'}`} />{f}</li>))}</ul>
         <Button className={`w-full rounded-full ${highlight ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-zinc-800 hover:bg-zinc-700'}`}>Choose {title}</Button>
      </div>
   )
}