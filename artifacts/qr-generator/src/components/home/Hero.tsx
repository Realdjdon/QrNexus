import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'wouter';
import { useState, useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { Input } from '@/components/ui/input';

export function Hero() {
  const [url, setUrl] = useState('https://nexusqr.com');
  const qrRef = useRef<HTMLDivElement>(null);
  const qrCode = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    qrCode.current = new QRCodeStyling({
      width: 200,
      height: 200,
      data: url,
      margin: 0,
      dotsOptions: { color: '#6d28d9', type: 'rounded' },
      backgroundOptions: { color: 'transparent' },
      cornersSquareOptions: { type: 'extra-rounded' },
      cornersDotOptions: { type: 'dot' },
    });
    
    if (qrRef.current) {
      qrRef.current.innerHTML = '';
      qrCode.current.append(qrRef.current);
    }
  }, []);

  useEffect(() => {
    if (qrCode.current) {
      qrCode.current.update({ data: url || 'https://nexusqr.com' });
    }
  }, [url]);

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Abstract Background image placeholder */}
      <div 
        className="absolute inset-0 z-[-2] opacity-30 dark:opacity-40 mix-blend-screen"
        style={{
          backgroundImage: 'url(/images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(20px)'
        }}
      />
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          
          <div className="flex-1 text-center lg:text-left animate-in slide-in-from-bottom-8 duration-700 fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>Premium Generator, 100% Free</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-foreground leading-[1.1]">
              Create Beautiful <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">QR Codes</span> Instantly.
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto lg:mx-0">
              Stop paying monthly subscriptions just to generate codes. NexusQR gives you unlimited, deeply customizable, privacy-first QR codes forever.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link href="/generator">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full glow-violet">
                  Generate QR Code <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-border bg-card/50 hover:bg-card">
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-md animate-in slide-in-from-bottom-12 duration-1000 fade-in delay-200">
            <div className="glass p-6 md:p-8 rounded-3xl border border-border/50 shadow-2xl relative">
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <h3 className="text-lg font-medium mb-4 text-foreground">Try it right now</h3>
                <Input 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="Enter any URL..."
                  className="mb-8 h-12 bg-background/50 border-border/50 focus-visible:ring-primary focus-visible:ring-1"
                />
                
                <div className="flex items-center justify-center bg-white p-6 rounded-2xl mx-auto w-fit shadow-inner">
                  <div ref={qrRef} className="transition-transform duration-300 hover:scale-105" />
                </div>
                
                <div className="mt-8 text-center">
                  <p className="text-sm text-muted-foreground">Scan with your phone to test</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
