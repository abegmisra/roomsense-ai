"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Download, Share2, Info, TrendingUp, Check, Lightbulb, ThumbsUp, AlertCircle, ScanSearch, Map, ShoppingCart, IndianRupee } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAnalysisStore } from "@/lib/store";
import { InspirationGallery } from "@/components/inspiration-gallery";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";

export default function RecommendationsPage() {
  const router = useRouter();
  const { aiResult, imageBase64, style } = useAnalysisStore();
  const [downloading, setDownloading] = useState(false);
  const pdfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aiResult || !imageBase64) {
      router.push("/upload");
    }
  }, [aiResult, imageBase64, router]);

  if (!aiResult || !imageBase64) return null;

  const handleDownload = async () => {
    if (!pdfRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(pdfRef.current, { 
        quality: 0.95, 
        pixelRatio: 2,
        backgroundColor: '#ffffff'
      });
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (pdfRef.current.offsetHeight * pdfWidth) / pdfRef.current.offsetWidth;
      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("RoomSense-AI-Report.pdf");
    } catch (e) {
      console.error("Failed to generate PDF", e);
    }
    setDownloading(false);
  };

  const { analysis, implementationPlan, budget, shoppingList } = aiResult;
  const originalScore = Math.max(10, analysis.designScore - 30);
  const improvement = `+${analysis.designScore - originalScore}`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">Analysis Complete</span>
            <span className="text-muted-foreground text-sm font-medium">{analysis.roomType}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{style || analysis.currentStyle} Redesign</h1>
        </div>
        <div className="flex gap-3">
          <Button onClick={handleDownload} disabled={downloading} className="gap-2 rounded-full shadow-md bg-foreground text-background hover:bg-foreground/90 transition-all">
            {downloading ? <Check className="w-4 h-4 text-success" /> : <Download className="w-4 h-4" />}
            {downloading ? "Saving PDF..." : "Download PDF"}
          </Button>
        </div>
      </div>

      <div ref={pdfRef} className="bg-background p-4 sm:p-0 rounded-2xl">
        {/* Uploaded Image & High-level Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 aspect-[4/3] md:aspect-[16/9] w-full rounded-3xl overflow-hidden shadow-2xl border border-border bg-muted relative">
            <img src={imageBase64} alt="Original Room" className="w-full h-full object-cover" />
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-semibold tracking-wider">
              Original Upload
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                <p className="text-xs text-primary font-bold uppercase tracking-wider mb-2">AI Design Score</p>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-primary" />
                  <span className="text-4xl font-black text-primary">{analysis.designScore}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-success/5 border-success/20">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                <p className="text-xs text-success font-bold uppercase tracking-wider mb-2">Est. Improvement</p>
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-success" />
                  <span className="text-4xl font-black text-success">{improvement}</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-muted/50">
              <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-2">Est. Total Budget</p>
                <div className="flex items-center gap-1">
                  <span className="text-3xl font-black">₹{budget.total.toLocaleString("en-IN")}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Gemini Deep Dive */}
        <Card className="shadow-md border-border/50 overflow-hidden mb-12">
          <CardHeader className="bg-muted/30 border-b border-border/50">
            <CardTitle className="text-xl flex items-center gap-2">
              <ScanSearch className="w-5 h-5 text-primary" />
              Comprehensive Spatial Analysis
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 text-sm">
              <div><span className="font-semibold text-muted-foreground block mb-1">Detected Style</span>{analysis.currentStyle}</div>
              <div><span className="font-semibold text-muted-foreground block mb-1">Layout</span>{analysis.layout}</div>
              <div><span className="font-semibold text-muted-foreground block mb-1">Lighting</span>{analysis.lighting}</div>
              <div><span className="font-semibold text-muted-foreground block mb-1">Storage</span>{analysis.storageQuality}</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="flex items-center gap-2 font-semibold text-success mb-3">
                  <ThumbsUp className="w-4 h-4" /> Design Strengths
                </h4>
                <ul className="space-y-2">
                  {analysis.strengths?.map((s, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2"><span className="text-success">•</span> {s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="flex items-center gap-2 font-semibold text-destructive mb-3">
                  <AlertCircle className="w-4 h-4" /> Design Weaknesses
                </h4>
                <ul className="space-y-2">
                  {analysis.weaknesses?.map((w, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-2"><span className="text-destructive">•</span> {w}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Implementation Plan */}
          <Card className="shadow-lg border-border/50 overflow-hidden h-full flex flex-col">
            <div className="bg-primary/5 p-6 border-b border-border/50 flex justify-between items-center">
              <div>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Map className="w-5 h-5 text-primary" />
                  Implementation Roadmap
                </CardTitle>
                <CardDescription className="mt-2 text-sm">Actionable steps to achieve {style}</CardDescription>
              </div>
              <div className="text-right">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{implementationPlan.metadata?.difficulty}</div>
                <div className="text-sm font-bold">{implementationPlan.metadata?.estimatedTime}</div>
              </div>
            </div>
            <CardContent className="p-0 flex-1 overflow-auto max-h-[600px]">
              <div className="divide-y divide-border/50">
                {["paint", "furniture", "lighting", "decor", "storage"].map((cat, idx) => {
                  const items = (implementationPlan as any)[cat];
                  if (!items || items.length === 0) return null;
                  return (
                    <div key={cat} className="p-6 hover:bg-muted/30 transition-colors">
                      <h4 className="font-bold text-base mb-3 capitalize text-foreground">{cat}</h4>
                      <ul className="space-y-2">
                        {items.map((item: string, i: number) => (
                          <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                            <span className="text-primary mt-0.5">•</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Shopping List & Budget */}
          <Card className="shadow-lg border-border/50 overflow-hidden h-full flex flex-col">
            <div className="bg-primary/5 p-6 border-b border-border/50">
              <CardTitle className="text-xl flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-primary" />
                Shopping List & Budget
              </CardTitle>
              <CardDescription className="mt-2 text-sm">Curated items based on Indian market prices.</CardDescription>
            </div>
            <CardContent className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-center mb-6 p-4 bg-muted rounded-xl">
                <div className="text-center">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Low</p>
                  <p className="font-bold text-sm">₹{budget.low.toLocaleString("en-IN")}</p>
                </div>
                <div className="text-center border-x border-border/50 px-4">
                  <p className="text-xs font-semibold text-primary uppercase">Medium</p>
                  <p className="font-bold text-lg text-primary">₹{budget.medium.toLocaleString("en-IN")}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs font-semibold text-muted-foreground uppercase">Premium</p>
                  <p className="font-bold text-sm">₹{budget.premium.toLocaleString("en-IN")}</p>
                </div>
              </div>

              <div className="flex-1 overflow-auto space-y-4 pr-2">
                {shoppingList?.map((item, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={idx} 
                    className="p-4 border rounded-xl hover:border-primary/50 hover:shadow-sm transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-sm">{item.product}</h4>
                      <span className="font-bold text-sm text-primary flex items-center">
                        ₹{item.approxPriceINR.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex gap-2 mb-2">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted font-semibold uppercase">{item.category}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-semibold uppercase">{item.priority}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.reason}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inspiration Gallery */}
        <div className="mb-12">
          <InspirationGallery detectedRoomType={analysis.roomType} />
        </div>
      </div>

      <div className="mt-16 text-center">
         <h2 className="text-2xl font-bold mb-4">Want to try a different room?</h2>
         <div className="flex justify-center gap-4">
           <Link href="/upload">
             <Button size="lg" className="rounded-full shadow-md gap-2">
                Start New Redesign
             </Button>
           </Link>
         </div>
      </div>
    </div>
  );
}
