import { Layers, Image as ImageIcon, Download, Box, ShieldCheck, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';

const features = [
  {
    title: 'Custom Styles',
    description: 'Break away from boring squares. Choose rounded dots, custom eyes, fluid corners, and perfect brand colors.',
    icon: Layers,
  },
  {
    title: 'Logo Upload',
    description: 'Embed your company logo straight into the center of the QR code without sacrificing scannability.',
    icon: ImageIcon,
  },
  {
    title: 'Instant Download',
    description: 'Export your high-resolution QR codes in PNG, JPG, SVG, or vector PDF for professional printing.',
    icon: Download,
  },
  {
    title: '25+ QR Types',
    description: 'Generate codes for URLs, WiFi networks, vCards, crypto wallets, App stores, SMS, and much more.',
    icon: Box,
  },
  {
    title: 'No Account Needed',
    description: 'We don\'t gatekeep your creations. Generate as many codes as you want without handing over your email.',
    icon: ShieldCheck,
  },
  {
    title: 'Always Free',
    description: 'Built as a gift to the community. You\'ll never hit a paywall, and your links will never expire.',
    icon: Zap,
  },
];

export function Features() {
  return (
    <section className="py-24 bg-card relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Everything You Need. <br/> Nothing You Don't.</h2>
          <p className="text-lg text-muted-foreground">
            A professional suite of tools disguised as a simple generator. We process everything client-side for maximum speed and privacy.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <Card key={i} className="p-8 glass border-border/50 hover:-translate-y-1 transition-transform duration-300">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
