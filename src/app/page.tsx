
"use client"

import { Navbar } from "@/components/navbar"
import { Chatbot } from "@/components/chatbot"
import { ServiceCard } from "@/components/service-card"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Search, Code, TrendingUp, ArrowRight } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Chatbot />

      {/* Hero Section */}
      <section className="relative pt-20 pb-20 md:pt-32 md:pb-40 overflow-hidden px-4 flex items-center justify-center">
        <div className="max-w-7xl mx-auto text-center z-10 space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-1000">
          <div className="inline-flex items-center gap-2 bg-accent/15 text-accent-foreground px-6 py-3 rounded-full text-sm font-bold tracking-widest border border-accent/20">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            PRODESK IT DIGITAL AGENCY
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-headline font-bold leading-tight tracking-tighter">
            We Build Digital Experiences
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
            Empowering brands through cutting-edge technology and strategic digital marketing. Your success is our code.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 pt-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-12 h-16 text-xl group shadow-2xl shadow-primary/30 transition-all duration-300 hover:scale-105 active:scale-95">
              Get Started
              <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-12 h-16 text-xl border-2 hover:bg-accent/10 transition-all duration-300 hover:scale-105 active:scale-95">
              Our Work
            </Button>
          </div>
          
          {/* Subtle Background Glows */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse" />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-muted/20 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
            <h2 className="text-accent uppercase tracking-[0.2em] font-bold text-sm">Services We Provide</h2>
            <h3 className="text-3xl md:text-5xl font-headline font-bold tracking-tight">Expertise That Drives Growth</h3>
            <p className="text-muted-foreground text-lg leading-relaxed font-medium">
              We leverage data, creativity, and technology to deliver measurable impact for our clients globally.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              title="SEO Optimization" 
              icon={Search} 
              keywords={["Rankings", "Organic Growth", "Analytics", "Performance"]} 
            />
            <ServiceCard 
              title="Web Development" 
              icon={Code} 
              keywords={["Next.js", "React", "Cloud Native", "UI/UX"]} 
            />
            <ServiceCard 
              title="Digital Marketing" 
              icon={TrendingUp} 
              keywords={["Paid Ads", "Social Strategy", "Content", "Email"]} 
            />
          </div>
        </div>
      </section>

      <AboutSection />

      {/* Stats Section */}
      <section className="py-20 border-y border-border px-4 bg-primary/5">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: "Successful Projects", value: "340+" },
            { label: "Awards Won", value: "24" },
            { label: "Happy Clients", value: "120+" },
            { label: "Expert Team", value: "15+" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2">
              <div className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tighter tabular-nums">{stat.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-[0.2em] font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto bg-primary text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden group shadow-2xl shadow-primary/30">
          <div className="relative z-10 space-y-8 animate-in fade-in slide-in-from-bottom-10">
            <h2 className="text-4xl md:text-6xl font-headline font-bold leading-[0.9] tracking-tighter">
              Ready to Scale <br />Your Presence?
            </h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto leading-relaxed font-medium">
              Join the hundred-plus businesses that trust Prodesk IT to deliver cutting-edge digital experiences.
            </p>
            <Button size="lg" className="bg-white text-primary hover:bg-accent hover:text-black rounded-full px-12 h-16 text-xl font-bold transition-all duration-300 shadow-2xl hover:scale-110 active:scale-95">
              Let's Connect
            </Button>
          </div>
          <div className="absolute top-0 right-0 h-[300px] w-[300px] bg-white/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform duration-1000" />
        </div>
      </section>

      <Footer />
    </div>
  )
}
