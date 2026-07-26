"use client";

import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { UploadCloud, Image as ImageIcon, ArrowRight, ArrowLeft, Wand2, Home, Building, Armchair, Bath, Briefcase, Coffee, Droplets } from "lucide-react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import * as motion from "framer-motion/client";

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

// Mocks
const ROOM_TYPES = [
  { id: "Living Room", name: "Living Room", icon: Armchair },
  { id: "Bedroom", name: "Bedroom", icon: Home },
  { id: "Kitchen", name: "Kitchen", icon: Coffee },
  { id: "Office", name: "Office", icon: Briefcase },
  { id: "Bathroom", name: "Bathroom", icon: Bath },
  { id: "Dining Room", name: "Dining Room", icon: Building },
];

const STYLES = [
  { id: "Modern", name: "Modern", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=300" },
  { id: "Luxury", name: "Luxury", image: "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=300" },
  { id: "Minimalist", name: "Minimalist", image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=300" },
  { id: "Japandi", name: "Japandi", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=300" },
  { id: "Scandinavian", name: "Scandinavian", image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=300" },
  { id: "Industrial", name: "Industrial", image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&q=80&w=300" },
];

const BUDGETS = [
  { id: "Budget-Friendly (Under $1k)", name: "Budget-Friendly", desc: "Under $1,000", icon: Droplets },
  { id: "Mid-Range ($1k - $5k)", name: "Mid-Range", desc: "$1,000 - $5,000", icon: Wand2 },
  { id: "Premium ($5k+)", name: "Premium / Luxury", desc: "$5,000+", icon: SparklesIcon },
];

function SparklesIcon(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
}

export default function UploadWizard() {
  const router = useRouter();
  const setUploadData = useAnalysisStore((state) => state.setUploadData);
  const [step, setStep] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [base64, setBase64] = useState<string | null>(null);
  
  // Selections
  const [roomType, setRoomType] = useState<string>("");
  const [style, setStyle] = useState<string>("");
  const [budget, setBudget] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const totalSteps = 5;
  const progress = (step / totalSteps) * 100;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (selectedFile: File) => {
    if (selectedFile.type.startsWith("image/")) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);

      const reader = new FileReader();
      reader.onloadend = () => {
        setBase64(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);

      setStep(2); // Auto advance to preview
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleGenerate = () => {
    if (base64) {
      setUploadData(base64, roomType, style, budget);
      router.push("/analysis");
    }
  };

  const nextStep = () => setStep(s => Math.min(s + 1, totalSteps));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const wizardVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl min-h-[calc(100vh-140px)] flex flex-col relative">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Header & Progress */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-4">Start New Project</h1>
        <div className="flex items-center gap-4">
          <Progress value={progress} className="h-2 flex-1 bg-muted" />
          <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">Step {step} of {totalSteps}</span>
        </div>
      </div>

      <div className="flex-1 relative">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: Upload */}
          {step === 1 && (
            <motion.div key="step1" variants={wizardVariants} initial="initial" animate="animate" exit="exit" className="h-full flex flex-col items-center justify-center py-10">
              <div 
                className={`w-full max-w-2xl aspect-video md:aspect-[21/9] rounded-3xl border-2 border-dashed flex flex-col items-center justify-center p-12 text-center cursor-pointer transition-all duration-300 ease-out shadow-sm bg-background/50 backdrop-blur-sm
                  ${isDragging ? "border-primary bg-primary/5 scale-[1.02] shadow-primary/20 shadow-xl" : "border-border/60 hover:border-primary/50 hover:bg-muted/30"}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors duration-300 ${isDragging ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"}`}>
                  <UploadCloud className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">Upload your room photo</h3>
                <p className="text-muted-foreground max-w-sm mb-8 text-lg">
                  Drag and drop your image here, or click to browse files.
                </p>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground bg-muted px-3 py-1.5 rounded-full">
                  <ImageIcon className="w-4 h-4" />
                  Supports JPG, PNG, HEIC (Max 10MB)
                </div>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
              </div>
            </motion.div>
          )}

          {/* STEP 2: Preview */}
          {step === 2 && (
            <motion.div key="step2" variants={wizardVariants} initial="initial" animate="animate" exit="exit" className="space-y-6">
              <div className="text-center mb-8">
                 <h2 className="text-2xl font-semibold mb-2">Review your photo</h2>
                 <p className="text-muted-foreground">Make sure the room is well-lit and the layout is visible.</p>
              </div>
              <div className="relative w-full max-w-3xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl border border-border bg-black/5">
                {previewUrl && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                )}
                <div className="absolute bottom-4 right-4 flex gap-2">
                   <Button variant="secondary" className="bg-black/50 text-white hover:bg-black/70 backdrop-blur-md rounded-full shadow-lg" onClick={() => setStep(1)}>
                     Change Photo
                   </Button>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Room Type */}
          {step === 3 && (
            <motion.div key="step3" variants={wizardVariants} initial="initial" animate="animate" exit="exit">
              <div className="text-center mb-10">
                 <h2 className="text-2xl font-semibold mb-2">What type of room is this?</h2>
                 <p className="text-muted-foreground">This helps our AI understand the context of the space.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                {ROOM_TYPES.map(type => (
                  <Card 
                    key={type.id} 
                    className={`cursor-pointer transition-all duration-200 hover:-translate-y-1 ${roomType === type.id ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary/20" : "border-border/50 hover:border-primary/50"}`}
                    onClick={() => { setRoomType(type.id); setTimeout(nextStep, 300); }}
                  >
                    <CardContent className="p-6 flex flex-col items-center text-center gap-3">
                       <div className={`p-3 rounded-full ${roomType === type.id ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                         <type.icon className="w-6 h-6" />
                       </div>
                       <span className="font-medium">{type.name}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 4: Style */}
          {step === 4 && (
            <motion.div key="step4" variants={wizardVariants} initial="initial" animate="animate" exit="exit">
              <div className="text-center mb-10">
                 <h2 className="text-2xl font-semibold mb-2">Choose your design style</h2>
                 <p className="text-muted-foreground">Select the aesthetic you want to apply to your room.</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 max-w-4xl mx-auto">
                {STYLES.map(s => (
                  <Card 
                    key={s.id} 
                    className={`cursor-pointer overflow-hidden group transition-all duration-300 ${style === s.id ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-background" : "border-border/50 hover:border-primary/50"}`}
                    onClick={() => { setStyle(s.id); setTimeout(nextStep, 300); }}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                       {/* eslint-disable-next-line @next/next/no-img-element */}
                       <img src={s.image} alt={s.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                       <div className="absolute bottom-4 left-4 text-white font-semibold flex items-center gap-2">
                         {style === s.id && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                         {s.name}
                       </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 5: Budget */}
          {step === 5 && (
            <motion.div key="step5" variants={wizardVariants} initial="initial" animate="animate" exit="exit">
              <div className="text-center mb-10">
                 <h2 className="text-2xl font-semibold mb-2">What is your estimated budget?</h2>
                 <p className="text-muted-foreground">We'll tailor furniture recommendations to fit your budget.</p>
              </div>
              <div className="flex flex-col gap-4 max-w-2xl mx-auto">
                {BUDGETS.map(b => (
                  <Card 
                    key={b.id} 
                    className={`cursor-pointer transition-all duration-200 hover:-translate-x-1 ${budget === b.id ? "border-primary bg-primary/5 shadow-md ring-1 ring-primary/20" : "border-border/50 hover:border-primary/50"}`}
                    onClick={() => setBudget(b.id)}
                  >
                    <CardContent className="p-6 flex items-center gap-6">
                       <div className={`p-4 rounded-full shrink-0 ${budget === b.id ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}>
                         <b.icon className="w-8 h-8" />
                       </div>
                       <div>
                         <h3 className="text-xl font-bold mb-1">{b.name}</h3>
                         <p className="text-muted-foreground">{b.desc}</p>
                       </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Navigation Footer */}
      {step > 1 && (
        <div className="mt-12 flex items-center justify-between pt-6 border-t border-border/50">
          <Button variant="ghost" onClick={prevStep} className="gap-2 rounded-full">
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          
          {step < totalSteps && (
            <Button 
              onClick={nextStep} 
              className="gap-2 rounded-full px-8 shadow-md"
              disabled={
                (step === 3 && !roomType) ||
                (step === 4 && !style)
              }
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
          
          {step === totalSteps && (
            <Button 
              onClick={handleGenerate}
              disabled={!budget}
              className="gap-2 rounded-full px-8 bg-gradient-to-r from-primary to-accent hover:opacity-90 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all text-white border-0"
            >
              <Wand2 className="w-4 h-4" />
              Generate Design
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
