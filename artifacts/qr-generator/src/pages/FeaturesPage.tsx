import { RootLayout } from '@/components/layout/RootLayout';
import { Features } from '@/components/home/Features';
import { useSeo } from '@/hooks/useSeo';

export function FeaturesPage() {
  useSeo({
    title: 'Features | NexusQR',
    description: 'Explore the powerful features of NexusQR. Custom designs, high-res exports, and 25+ data types.'
  });

  return (
    <RootLayout>
      <div className="pt-24 pb-12 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Built for Professionals</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          We built the features that other generators charge $20/month for, and made them completely free.
        </p>
      </div>
      <Features />
    </RootLayout>
  );
}
