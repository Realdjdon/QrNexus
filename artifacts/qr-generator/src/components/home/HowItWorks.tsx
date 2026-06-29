import { Card } from '@/components/ui/card';

const steps = [
  {
    num: '01',
    title: 'Choose Your Data Type',
    description: 'Select from 15+ data types including URLs, vCards, WiFi networks, Crypto wallets, and Social Media profiles.',
  },
  {
    num: '02',
    title: 'Customize the Design',
    description: 'Adjust colors, upload your logo, modify the dot patterns, and change the corner styles to match your brand.',
  },
  {
    num: '03',
    title: 'Download & Deploy',
    description: 'Export instantly in high-resolution PNG, JPG, vector SVG, or PDF. No watermark, no signup required.',
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-background relative border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">As Simple As 1-2-3</h2>
          <p className="text-lg text-muted-foreground">
            We removed the friction so you can go from idea to deployable asset in less than 60 seconds.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 z-0" />
          
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full glass border-2 border-primary/20 flex items-center justify-center mb-6 text-2xl font-bold text-primary shadow-[0_0_30px_-5px_rgba(var(--primary),0.3)] bg-background">
                {step.num}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{step.title}</h3>
              <p className="text-muted-foreground max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
