"use client"

import * as React from "react"
import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Shield, Zap, Eye, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'service-web')
  const fallbackImage = "https://images.unsplash.com/photo-1510511459019-5dee99c43dbf?q=80&w=1200"

  return (
    <section id="about" className="py-24 px-4 overflow-hidden space-y-24">
      {/* Introduction */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src={aboutImage?.imageUrl || fallbackImage}
              alt="About Prodesk IT"
              width={600}
              height={600}
              className="object-cover w-full h-full aspect-square"
              data-ai-hint="particle wave"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-primary text-white p-8 rounded-2xl shadow-xl z-20 hidden md:block border-4 border-background">
            <p className="text-4xl font-headline font-bold">12+</p>
            <p className="text-sm font-medium opacity-90">Years of Engineering</p>
          </div>
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-0" />
        </div>
        
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-accent uppercase tracking-[0.2em] font-bold text-sm">Beyond Consulting. We Are Engineering Partners.</h2>
            <h3 className="text-4xl md:text-5xl font-headline font-bold leading-tight">
              We don't just write code; we build the digital backbone of global enterprises.
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Since 2012, Prodesk IT has evolved from a boutique engineering firm into a global technology powerhouse. We exist to solve the problems others can't—tackling complex legacy migrations, building AI-driven infrastructure, and securing mission-critical data.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              In a world of "off-the-shelf" solutions, we are the architects of custom advantage. We work alongside our clients as one team with a shared ambition: to achieve extraordinary results, outperform the competition, and redefine industries.
            </p>
          </div>
        </div>
      </div>

      {/* Philosophy */}
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h3 className="text-accent uppercase tracking-[0.2em] font-bold text-sm">Our Philosophy</h3>
          <h4 className="text-3xl md:text-5xl font-headline font-bold">The Prodesk Standard</h4>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">In a world of hype, we believe in the code. We adhere to three core principles that define every project we deliver.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "PRECISION",
              desc: "We measure twice, cut once. In enterprise software, 'good enough' is a failure. We adhere to rigorous engineering standards that prioritize stability, security, and scalability from the very first line of code.",
              icon: Shield
            },
            {
              title: "VELOCITY",
              desc: "Speed matters, but direction matters more. Our agile workflows are designed to pivot instantly as markets shift, ensuring you launch products that are relevant today, not yesterday.",
              icon: Zap
            },
            {
              title: "TRANSPARENCY",
              desc: "We believe in radical honesty. No black boxes, no hidden costs, and no technical jargon designed to confuse. You see what we see, ensuring total alignment at every stage of the lifecycle.",
              icon: Eye
            }
          ].map((item, i) => (
            <Card key={i} className="border-primary/10 hover:border-primary/30 transition-colors bg-muted/30">
              <CardContent className="pt-8 space-y-4 text-center md:text-left">
                <div className="inline-flex p-3 rounded-xl bg-primary/10 text-primary">
                  <item.icon className="h-8 w-8" />
                </div>
                <h5 className="text-xl font-bold font-headline">{item.title}</h5>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Leadership Vision */}
      <div className="max-w-5xl mx-auto bg-primary/5 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
        <div className="relative z-10 space-y-8">
          <h3 className="text-accent uppercase tracking-[0.2em] font-bold text-sm">Leadership Vision</h3>
          <blockquote className="space-y-6">
            <h4 className="text-xl font-bold font-headline text-primary">A Message From Our Founder</h4>
            <p className="text-2xl md:text-3xl font-headline font-medium leading-relaxed text-foreground italic">
              "Technology is the great equalizer. In the modern economy, the size of your company matters less than the speed of your innovation. At Prodesk, our job is not just to build software; it is to provide you with the engine that drives that speed. We are committed to your success because your growth is our growth."
            </p>
            <footer className="pt-6 border-t border-primary/20">
              <p className="text-xl font-bold font-headline text-primary">— Dr. Amit Maheshwari</p>
              <p className="text-muted-foreground font-medium">Founder & CEO</p>
            </footer>
          </blockquote>
        </div>
        <div className="absolute top-0 right-0 h-64 w-64 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      </div>

      {/* Global Capabilities */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 order-2 md:order-1">
          <div className="space-y-4">
            <h3 className="text-accent uppercase tracking-[0.2em] font-bold text-sm">Global Capabilities</h3>
            <h4 className="text-3xl md:text-5xl font-headline font-bold leading-tight">
              A Partner That Never Sleeps
            </h4>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We operate around the clock and around the globe. With our headquarters in Noida and strategic delivery capabilities across the US, Europe, and APAC, our "Follow the Sun" model ensures that your project never sleeps. When your team logs off, ours logs on.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {["Noida (HQ)", "US", "Europe", "APAC"].map((location) => (
              <div key={location} className="flex items-center gap-3">
                <Globe className="text-primary h-5 w-5" />
                <span className="font-bold text-foreground">{location}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative order-1 md:order-2">
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-video bg-muted flex items-center justify-center">
            <Image 
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800"
              alt="Global Operations"
              fill
              className="object-cover"
              data-ai-hint="digital network"
            />
            <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
          </div>
        </div>
      </div>
    </section>
  )
}
