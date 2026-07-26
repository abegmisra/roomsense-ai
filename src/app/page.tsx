"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Sparkles, Upload, Wand2, Paintbrush } from "lucide-react";
import * as motion from "framer-motion/client";
import { ImageComparison } from "@/components/image-comparison";

export default function Home() {
  const galleryImages = [
    { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800", style: "Minimalist Living Room" },
    { url: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800", style: "Scandinavian Bedroom" },
    { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800", style: "Modern Bathroom" },
    { url: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=800", style: "Luxury Kitchen" },
    { url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800", style: "Mid-Century Office" },
    { url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800", style: "Japandi Dining" },
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full relative overflow-hidden bg-background pt-24 pb-32">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary mb-8 text-sm font-medium"
          >
            <Sparkles className="w-4 h-4" />
            <span>RoomSense AI 2.0 is now live</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 max-w-4xl mx-auto leading-tight"
          >
            Transform any room into your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">dream space</span> using AI.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            Upload a photo of your room, choose a style, and let our AI generate stunning, photorealistic interior design concepts in seconds.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/upload">
              <Button size="lg" className="rounded-full px-8 h-14 text-base gap-2 w-full sm:w-auto shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-105 transition-all">
                <Upload className="w-5 h-5" />
                Redesign Your Room
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base w-full sm:w-auto hover:bg-muted transition-all">
                View Gallery
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="w-full py-12 border-y border-border/50 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-widest">Trusted by top interior designers at</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-bold font-serif tracking-tighter hover:text-primary transition-colors cursor-default">LIVSPACE</span>
            <span className="text-2xl font-bold tracking-tight hover:text-[#ff5a5f] transition-colors cursor-default">airbnb</span>
            <span className="text-2xl font-bold font-serif italic hover:text-[#73ba37] transition-colors cursor-default">Houzz</span>
            <span className="text-2xl font-bold tracking-widest hover:text-black dark:hover:text-white transition-colors cursor-default">WEST ELM</span>
          </div>
        </div>
      </section>

      {/* Interactive Before & After */}
      <section className="w-full py-24 bg-background border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">See the magic in action</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Drag the slider to see how RoomSense AI transforms an empty space into a fully furnished room.</p>
          </div>
          
          <div className="max-w-5xl mx-auto h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl border border-border/50">
             <ImageComparison 
                beforeImage="https://images.unsplash.com/photo-1598928506311-c55dd1b31bb1?auto=format&fit=crop&q=80&w=1600"
                afterImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600"
                beforeLabel="Empty Room"
                afterLabel="AI Designed (Minimalist)"
             />
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="w-full py-24 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Three simple steps to your completely redesigned living space.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Upload, title: "1. Upload Photo", desc: "Take a picture of your current room or upload an existing photo from your gallery." },
              { icon: Paintbrush, title: "2. Choose Style", desc: "Select from over 30+ premium interior design styles including Minimalist, Modern, and Bohemian." },
              { icon: Wand2, title: "3. Generate Design", desc: "Our AI completely redesigns your space in seconds, providing photorealistic renders and a shopping list." }
            ].map((step, i) => (
              <Card key={i} className="border-none shadow-sm bg-background hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                <CardContent className="pt-8 pb-8 px-6 text-center">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-muted shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <step.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Gallery */}
      <section className="w-full py-24 bg-background border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Endless Inspiration</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Explore some of the stunning rooms generated by our community.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
             {galleryImages.map((image, i) => (
               <div key={i} className="group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={image.url} 
                    alt={image.style} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <h3 className="text-white font-medium text-lg mb-1">{image.style}</h3>
                      <p className="text-white/70 text-sm flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> AI Generated
                      </p>
                    </div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="w-full py-24 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Professional interior design, minus the expensive price tag.</h2>
              <p className="text-lg text-muted-foreground mb-8">
                RoomSense AI analyzes your room's dimensions, lighting, and existing layout to generate designs that aren't just beautiful—they're actually possible to build.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Photorealistic 4K renders",
                  "Automated furniture detection",
                  "Shoppable item recommendations",
                  "Accurate lighting physics",
                  "Structural awareness (doors/windows preserved)"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success" />
                    <span className="font-medium text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/upload">
                <Button className="mt-10 rounded-full gap-2" variant="outline">
                  Explore all features
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-border/50 bg-background flex items-center justify-center group">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img 
                 src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" 
                 alt="UI Preview"
                 className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to transform your space?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">Join thousands of homeowners and designers who use RoomSense AI to visualize their dream rooms.</p>
          <Link href="/upload">
            <Button size="lg" className="rounded-full px-10 h-16 text-lg gap-2 shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-1 transition-all">
              <Sparkles className="w-5 h-5" />
              Start Designing for Free
            </Button>
          </Link>
          <p className="mt-6 text-sm text-muted-foreground">No credit card required. 3 free generations included.</p>
        </div>
      </section>
    </div>
  );
}
