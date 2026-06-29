import { RootLayout } from '@/components/layout/RootLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { useSeo } from '@/hooks/useSeo';

export function PricingPage() {
  useSeo({
    title: 'Pricing | NexusQR',
    description: 'Simple, transparent pricing. Free forever for individuals, with advanced tools coming soon for teams.'
  });

  return (
    <RootLayout>
      <div className="pt-24 pb-24 px-4 container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Simple, Transparent Pricing</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need is free. Always will be. We're building advanced analytics for teams, but the core tool remains open.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier */}
          <Card className="p-8 border-primary/50 relative overflow-hidden bg-card/50 glass">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-accent" />
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2">Community Free</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-extrabold">$0</span>
                <span className="text-muted-foreground font-medium">/ forever</span>
              </div>
              <p className="text-muted-foreground mt-4">Perfect for individuals and small businesses.</p>
            </div>
            
            <ul className="space-y-4 mb-8">
              {['Unlimited Generation', '25+ QR Types', 'Custom Colors & Shapes', 'Logo Uploads', 'High-Res PNG, JPG, SVG, PDF', 'No Watermarks', 'No Expiration'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-primary" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button className="w-full h-12 text-lg rounded-xl glow-violet" onClick={() => window.location.href = '/generator'}>
              Start Generating Free
            </Button>
          </Card>

          {/* Pro Tier */}
          <Card className="p-8 border-border relative overflow-hidden bg-card/20 opacity-80 pointer-events-none">
            <div className="absolute top-4 right-4 bg-muted px-3 py-1 rounded-full text-xs font-semibold">
              Coming Soon
            </div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-2 text-muted-foreground">Pro Teams</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-muted-foreground">TBA</span>
              </div>
              <p className="text-muted-foreground mt-4">For agencies managing hundreds of dynamic links.</p>
            </div>
            
            <ul className="space-y-4 mb-8 text-muted-foreground">
              {['Everything in Free', 'Dynamic QR Routing', 'Scan Analytics & Geography', 'API Access', 'Bulk Generation via CSV', 'Custom Domains', 'Team Workspaces'].map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-border flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3 text-muted-foreground" />
                  </div>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button variant="outline" className="w-full h-12 text-lg rounded-xl" disabled>
              Join Waitlist
            </Button>
          </Card>
        </div>
      </div>
    </RootLayout>
  );
}
