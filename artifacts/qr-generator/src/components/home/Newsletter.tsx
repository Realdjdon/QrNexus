import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Newsletter() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 z-[-1]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto glass p-10 md:p-16 rounded-[2.5rem] border border-border/50 text-center relative overflow-hidden">
          {/* Subtle grid pattern inside */}
          <div className="absolute inset-0 bg-grid-black dark:bg-grid-white bg-[size:20px_20px] opacity-5" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground tracking-tight">Stay ahead of the curve.</h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
              Join 50,000+ marketers and developers receiving our monthly insights on digital bridging, QR trends, and design.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <Input 
                type="email" 
                placeholder="Enter your email address" 
                className="h-14 rounded-full bg-background/80 border-border px-6 text-base"
                required
              />
              <Button type="submit" size="lg" className="h-14 rounded-full px-8 glow-violet shrink-0">
                Subscribe <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-4">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
