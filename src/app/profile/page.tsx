"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Camera, Save, Star, Award, History, LayoutTemplate, Activity } from "lucide-react";
import Link from "next/link";
import * as motion from "framer-motion/client";

const profileFormSchema = z.object({
  username: z.string().min(2).max(30),
  name: z.string().min(2).max(50),
  email: z.string().email(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export default function ProfilePage() {
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      username: "swapnadeep_misra",
      name: "Swapnadeep Misra",
      email: "misra123swapno@gmail.com",
    },
  });

  const onSubmit = (data: ProfileFormValues) => console.log(data);

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Account Profile</h1>
        <p className="text-muted-foreground mt-1">Manage your identity and view your design journey.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar */}
        <aside className="lg:w-1/4">
          <nav className="flex space-x-2 overflow-x-auto lg:flex-col lg:space-x-0 lg:space-y-1 pb-4 lg:pb-0">
            <Link href="/profile" className="bg-muted px-4 py-2.5 rounded-lg font-medium text-sm text-foreground shrink-0">
              Profile & Stats
            </Link>
            <Link href="/settings" className="hover:bg-muted/50 px-4 py-2.5 rounded-lg font-medium text-sm text-muted-foreground transition-colors shrink-0">
              Preferences
            </Link>
            <Link href="#" className="hover:bg-muted/50 px-4 py-2.5 rounded-lg font-medium text-sm text-muted-foreground transition-colors shrink-0">
              Subscription
            </Link>
          </nav>
        </aside>

        <div className="lg:w-3/4 space-y-8">
          
          {/* Dashboard-lite Stats Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
             <Card className="bg-primary/5 border-primary/20">
               <CardContent className="p-4 flex flex-col items-center text-center">
                 <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                   <Activity className="w-5 h-5 text-primary" />
                 </div>
                 <p className="text-2xl font-bold">142</p>
                 <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Generations</p>
               </CardContent>
             </Card>
             <Card>
               <CardContent className="p-4 flex flex-col items-center text-center">
                 <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center mb-2">
                   <LayoutTemplate className="w-5 h-5 text-foreground" />
                 </div>
                 <p className="text-2xl font-bold">34</p>
                 <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Saved Projects</p>
               </CardContent>
             </Card>
             <Card>
               <CardContent className="p-4 flex flex-col items-center text-center">
                 <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                   <Star className="w-5 h-5 text-accent" />
                 </div>
                 <p className="text-lg font-bold mt-1">Minimalist</p>
                 <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-1">Top Style</p>
               </CardContent>
             </Card>
             <Card className="bg-amber-500/5 border-amber-500/20">
               <CardContent className="p-4 flex flex-col items-center text-center">
                 <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center mb-2">
                   <Award className="w-5 h-5 text-amber-500" />
                 </div>
                 <p className="text-2xl font-bold">Pro</p>
                 <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Tier</p>
               </CardContent>
             </Card>
          </motion.div>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle>Public Profile</CardTitle>
              <CardDescription>
                This information will be displayed publicly on your shared designs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <div className="flex flex-col sm:flex-row gap-8 items-start">
                  
                  {/* Realistic Avatar */}
                  <div className="relative group cursor-pointer shrink-0">
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background shadow-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src="https://api.dicebear.com/9.x/initials/svg?seed=SM&backgroundColor=0f172a&textColor=ffffff" 
                        alt="Profile Avatar" 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-6 w-full">
                    <div className="space-y-2">
                      <Label htmlFor="name">Display Name</Label>
                      <Input id="name" {...register("name")} className="max-w-md" />
                      {errors.name && <p className="text-[0.8rem] font-medium text-destructive">{errors.name.message}</p>}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input id="username" {...register("username")} className="max-w-md" />
                      {errors.username && <p className="text-[0.8rem] font-medium text-destructive">{errors.username.message}</p>}
                    </div>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="flex gap-2 max-w-md">
                    <Input id="email" {...register("email")} className="flex-1" />
                    <Button type="button" variant="outline">Verify</Button>
                  </div>
                  {errors.email && <p className="text-[0.8rem] font-medium text-destructive">{errors.email.message}</p>}
                </div>

                <Button type="submit" className="gap-2 rounded-full px-8 shadow-md">
                  <Save className="w-4 h-4" />
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
          
          {/* Recent Activity */}
          <Card className="shadow-sm">
             <CardHeader>
               <CardTitle className="flex items-center gap-2">
                 <History className="w-5 h-5 text-muted-foreground" />
                 Recent Activity
               </CardTitle>
             </CardHeader>
             <CardContent>
               <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                  {[
                    { title: "Generated Master Bedroom", time: "2 hours ago", desc: "Applied Scandinavian style to 3 photos." },
                    { title: "Saved Design to Gallery", time: "1 day ago", desc: "Added 'Industrial Loft' concept to favorites." },
                    { title: "Downloaded Shopping List", time: "3 days ago", desc: "Exported PDF for 'Guest Bathroom' project." }
                  ].map((item, i) => (
                     <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                        <div className="flex items-center justify-center w-10 h-10 rounded-full border border-background bg-muted text-muted-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                          <Activity className="w-4 h-4" />
                        </div>
                        <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border/50 bg-background shadow-sm">
                           <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-sm">{item.title}</h4>
                              <span className="text-xs text-muted-foreground">{item.time}</span>
                           </div>
                           <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                     </div>
                  ))}
               </div>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
