"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, Activity, Plus, ArrowRight, LayoutTemplate, Sparkles, TrendingUp, Calendar, Wallet } from "lucide-react";
import Link from "next/link";
import * as motion from "framer-motion/client";

const savedProjects = [
  {
    id: 1,
    name: "Master Bedroom Redesign",
    style: "Minimalist Scandinavian",
    budget: "$2,450",
    score: 94,
    date: "Oct 24, 2026",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    name: "Downtown Loft Living Room",
    style: "Modern Industrial",
    budget: "$4,100",
    score: 88,
    date: "Oct 18, 2026",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 3,
    name: "Guest Bathroom",
    style: "Luxury Spa",
    budget: "$1,850",
    score: 92,
    date: "Oct 05, 2026",
    image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 4,
    name: "Home Office Setup",
    style: "Mid-Century Modern",
    budget: "$1,200",
    score: 96,
    date: "Sep 28, 2026",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=600"
  }
];

export default function Dashboard() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-lg">Welcome back. Here's an overview of your interior design projects.</p>
        </div>
        <Link href="/upload">
          <Button size="lg" className="gap-2 rounded-full px-6 shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
            <Plus className="w-5 h-5" />
            New Project
          </Button>
        </Link>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10"
      >
        {/* Main Action Card */}
        <motion.div variants={itemVariants} className="md:col-span-2">
          <Card className="h-full border-primary/20 bg-primary/5 overflow-hidden relative group shadow-sm hover:shadow-md transition-all">
            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-125 duration-1000" />
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-primary" />
                Ready to transform another space?
              </CardTitle>
              <CardDescription className="text-base text-foreground/70 max-w-md">
                Upload a photo of any room and let RoomSense AI generate beautiful, photorealistic interior concepts in seconds.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/upload">
                <Button size="lg" className="mt-2 gap-2 rounded-full shadow-md">
                  <Upload className="w-4 h-4" />
                  Upload Room Photo
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>

        {/* Usage Stats */}
        <motion.div variants={itemVariants}>
          <Card className="h-full group hover:border-primary/50 transition-colors shadow-sm hover:shadow-md">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center justify-between uppercase tracking-wider">
                <span>Monthly AI Limits</span>
                <Activity className="w-4 h-4 text-muted-foreground" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-3 tracking-tighter">12 <span className="text-xl font-medium text-muted-foreground">/ 50</span></div>
              <Progress value={24} className="h-2 mb-3 bg-muted" />
              <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-foreground font-medium">38 generations</span> remaining
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Saved Projects Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-6">
           <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
             <LayoutTemplate className="w-6 h-6 text-primary" />
             Saved Projects
           </h2>
           <Button variant="ghost" className="gap-2 rounded-full hover:bg-muted">
             View All <ArrowRight className="w-4 h-4" />
           </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProjects.map((project) => (
            <Link href="/recommendations" key={project.id}>
              <Card className="overflow-hidden group cursor-pointer border-border/50 hover:border-primary/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  {/* Overlay Badges */}
                  <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 text-white text-xs font-medium">
                    <Sparkles className="w-3 h-3 text-yellow-400" />
                    Score: {project.score}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 text-black px-2 py-1 rounded-md text-xs font-bold shadow-sm">
                    {project.budget}
                  </div>
                </div>
                
                <CardContent className="p-4 bg-card">
                  <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">{project.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1 mb-3">{project.style}</p>
                  
                  <div className="flex items-center justify-between border-t border-border/50 pt-3 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {project.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Wallet className="w-3.5 h-3.5" />
                      Est. Budget
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
