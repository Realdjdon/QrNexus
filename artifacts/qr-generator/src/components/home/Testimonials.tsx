import { Card } from '@/components/ui/card';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Finally, a generator that doesn't try to upsell me or hijack my links after 14 days. The vector SVG exports are perfect for our packaging designs.",
    author: "Sarah Jenkins",
    role: "Art Director, Koda Design",
    initials: "SJ"
  },
  {
    quote: "The interface is incredibly slick. Being able to customize the error correction level meant we could finally put our full logo inside the code and have it scan reliably.",
    author: "Marcus Rivera",
    role: "Event Coordinator",
    initials: "MR"
  },
  {
    quote: "We generated over 5,000 vCards for our enterprise networking event using NexusQR. Flawless execution and the dark mode UI is a joy to use.",
    author: "Emily Chen",
    role: "VP Marketing, TechFlow",
    initials: "EC"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-background border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Loved by Creators</h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Join thousands of professionals who trust NexusQR for their assets.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card key={i} className="p-8 glass border-border/50 flex flex-col">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-lg text-foreground mb-8 flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {t.initials}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{t.author}</h4>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
