
"use client"

import * as React from "react"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Footer() {
  const logo = PlaceHolderImages.find(img => img.id === 'app-logo')

  return (
    <footer className="bg-background pt-24 pb-12 border-t px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 space-y-8">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="relative h-32 w-32 md:h-40 md:w-40 overflow-hidden rounded-xl transition-all duration-500 group-hover:scale-110">
                <Image 
                  src={logo?.imageUrl || "https://picsum.photos/seed/logo/160/160"}
                  alt="Prodesk IT & Engineering Services Logo"
                  fill
                  className="object-contain"
                  data-ai-hint="company logo"
                />
              </div>
              <span className="font-headline text-3xl font-bold tracking-tight">
                Prodesk <span className="text-primary transition-colors group-hover:text-accent">IT</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-sm text-lg leading-relaxed font-medium">
              Elevating brands through strategic digital experiences. We build the future of the web, one pixel at a time.
            </p>
            <div className="flex items-center gap-5">
              {[
                { Icon: Facebook, href: "#" },
                { Icon: Instagram, href: "#" },
                { Icon: Linkedin, href: "#" },
                { Icon: Twitter, href: "#" },
                { Icon: Youtube, href: "#" }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  aria-label="Social Media"
                  className="h-12 w-12 flex items-center justify-center rounded-full border border-border hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 transform hover:-translate-y-2 shadow-sm"
                >
                  <social.Icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-headline font-bold text-xl">Quick Links</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors font-semibold">Home</Link></li>
              <li><Link href="#about" className="hover:text-primary transition-colors font-semibold">About Us</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors font-semibold">Services</Link></li>
              <li><Link href="#contact" className="hover:text-primary transition-colors font-semibold">Contact</Link></li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-headline font-bold text-xl">Services</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li><Link href="#services" className="hover:text-primary transition-colors font-semibold">SEO Optimization</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors font-semibold">Web Development</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors font-semibold">Digital Marketing</Link></li>
              <li><Link href="#services" className="hover:text-primary transition-colors font-semibold">UI/UX Design</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-muted-foreground font-semibold">
          <p>© {new Date().getFullYear()} Prodesk IT Digital Agency. All rights reserved.</p>
          <div className="flex gap-10">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
