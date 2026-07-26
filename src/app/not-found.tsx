import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="text-[150px] font-bold text-primary/10 leading-none">404</div>
      <h2 className="text-3xl font-bold tracking-tight mt-4 mb-2">Page Not Found</h2>
      <p className="text-muted-foreground max-w-md mb-8">
        We couldn't find the room you were looking for. It might have been demolished, remodeled, or never existed in the first place.
      </p>
      <Link href="/">
        <Button size="lg" className="rounded-full gap-2 px-8">
          <Home className="w-4 h-4" />
          Return Home
        </Button>
      </Link>
    </div>
  );
}
