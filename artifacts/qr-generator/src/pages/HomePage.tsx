import { RootLayout } from '@/components/layout/RootLayout';
import { Hero } from '@/components/home/Hero';
import { Stats } from '@/components/home/Stats';
import { Features } from '@/components/home/Features';
import { HowItWorks } from '@/components/home/HowItWorks';
import { QRCategories } from '@/components/home/QRCategories';
import { Testimonials } from '@/components/home/Testimonials';
import { FAQ } from '@/components/home/FAQ';
import { BlogPreview } from '@/components/home/BlogPreview';
import { Newsletter } from '@/components/home/Newsletter';
import { useSeo } from '@/hooks/useSeo';

export function HomePage() {
  useSeo({
    title: 'NexusQR | Premium Free QR Code Generator',
    description: 'Create beautifully customized, high-quality QR codes instantly. 100% free, no sign-up required. Choose from 25+ types and export to PNG, SVG, or PDF.'
  });

  return (
    <RootLayout>
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <QRCategories />
      <Testimonials />
      <FAQ />
      <BlogPreview />
      <Newsletter />
    </RootLayout>
  );
}
