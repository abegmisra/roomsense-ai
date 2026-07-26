import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sparkles, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="h-5 w-5" />
              </div>
              <span className="font-semibold text-lg tracking-tight">RoomSense AI</span>
            </Link>
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
              <Link href="/upload" className="hover:text-foreground transition-colors">Upload Room</Link>
              <Link href="/analysis" className="hover:text-foreground transition-colors">AI Analysis</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/profile" className={buttonVariants({ variant: "ghost", className: "hidden sm:inline-flex items-center gap-2" })}>
              <img src="https://api.dicebear.com/9.x/initials/svg?seed=SM&backgroundColor=0f172a&textColor=ffffff" alt="Avatar" className="w-5 h-5 rounded-full" />
              <span className="font-medium">Swapnadeep Misra</span>
            </Link>
            <Link href="/dashboard" className={buttonVariants({ className: "gap-2 rounded-full" })}>
              <LayoutDashboard className="h-4 w-4" />
              <span>Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
