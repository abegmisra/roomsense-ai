"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import * as motion from "framer-motion/client";
import { Sparkles, CheckCircle2, Loader2, ScanSearch, AlertTriangle, RefreshCcw } from "lucide-react";
import { useAnalysisStore } from "@/lib/store";

const steps = [
  "Uploading image to secure server...",
  "Analyzing room dimensions and lighting...",
  "Detecting existing furniture and layout...",
  "Applying selected interior design style...",
  "Rendering 4K photorealistic concepts...",
  "Estimating renovation budget...",
  "Generating final design recommendations...",
];

export default function AnalysisPage() {
  const router = useRouter();
  const { imageBase64, roomType, style, budgetOption, setAIResult } = useAnalysisStore();
  
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(15);
  const [error, setError] = useState<string | null>(null);
  
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (!imageBase64 || fetchedRef.current) return;
    fetchedRef.current = true;

    // Progress bar simulation (maxes at 95% until complete)
    const interval = setInterval(() => {
      setProgress((prev) => Math.min(prev + 1, 95));
      setTimeRemaining((prev) => Math.max(0, prev - 0.1));
    }, 150);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 2));
    }, 2500);

    const runAnalysis = async () => {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64, roomType, style, budgetOption }),
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "Failed to analyze image");
        }

        setProgress(100);
        setCurrentStep(steps.length - 1);
        setAIResult(data);
        
        // Wait a tiny bit for the UI to show 100%
        setTimeout(() => {
          router.push("/recommendations");
        }, 500);

      } catch (err: any) {
        setError(err.message || "An unexpected error occurred.");
      } finally {
        clearInterval(interval);
        clearInterval(stepInterval);
      }
    };

    runAnalysis();

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, [imageBase64, roomType, style, budgetOption, router, setAIResult]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-lg bg-card border border-destructive/50 shadow-2xl rounded-3xl p-8 text-center"
        >
          <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
            <AlertTriangle className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-2xl font-bold mb-2 text-destructive">Analysis Failed</h1>
          <p className="text-muted-foreground mb-8">{error}</p>
          <Button onClick={() => window.location.reload()} className="gap-2 rounded-full px-8">
            <RefreshCcw className="w-4 h-4" />
            Try Again
          </Button>
        </motion.div>
      </div>
    );
  }

  if (!imageBase64) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] container mx-auto px-4">
        <p>Redirecting to upload...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-140px)] container mx-auto px-4 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-background/50 backdrop-blur-3xl z-[-1]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] pointer-events-none z-[-2]" />
      <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px] pointer-events-none z-[-2]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl bg-card border border-border/50 shadow-2xl rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-grid-slate-100/50 [mask-image:linear-gradient(0deg,transparent,black)] dark:bg-grid-slate-700/25 pointer-events-none" />

        <div className="relative z-10">
          <div className="mx-auto w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-8 relative">
            <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin" style={{ animationDuration: '2s' }} />
            <div className="absolute inset-0 rounded-full border-r-2 border-accent animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
            <ScanSearch className="w-10 h-10 text-primary animate-pulse" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight mb-2">Gemini AI is analyzing...</h1>
          <p className="text-muted-foreground mb-10 text-lg">Please wait while we redesign your space using Google Generative AI.</p>

          <div className="space-y-6 bg-background/80 backdrop-blur-sm p-6 rounded-2xl border border-border/50">
            <div className="flex justify-between items-end mb-2">
              <div className="text-left">
                <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1 block">Current Task</span>
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-medium text-foreground flex items-center gap-2"
                >
                  <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  {steps[currentStep]}
                </motion.div>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold text-foreground tabular-nums">{progress === 100 ? 0 : Math.ceil(timeRemaining)}</span>
                <span className="text-sm text-muted-foreground ml-1">sec</span>
              </div>
            </div>

            <div className="relative">
              <Progress value={progress} className="h-3 bg-muted" />
              <div 
                className="absolute top-0 bottom-0 left-0 bg-white/20 blur-sm transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-sm text-muted-foreground max-w-sm mx-auto text-left">
             {steps.slice(0, currentStep).map((step, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  <span className="truncate">{step}</span>
                </motion.div>
             ))}
          </div>
        </div>
      </motion.div>
      
      <div className="mt-8 text-sm text-muted-foreground flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-yellow-500" />
        Fun fact: Gemini 1.5 analyzes room dimensions, lighting, and style cohesiveness simultaneously.
      </div>
    </div>
  );
}
