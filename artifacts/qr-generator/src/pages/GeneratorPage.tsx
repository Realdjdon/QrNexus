import { RootLayout } from '@/components/layout/RootLayout';
import { QRGenerator } from '@/components/qr/QRGenerator';
import { useSeo } from '@/hooks/useSeo';

export function GeneratorPage() {
  useSeo({
    title: 'QR Code Generator | NexusQR',
    description: 'Create and customize your QR codes. Add logos, change colors, and export to PNG, SVG, or PDF.'
  });

  return (
    <RootLayout>
      <div className="bg-background min-h-screen">
        <div className="pt-24 pb-8 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Create Your QR Code</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Select a data type, enter your content, and customize the design. Everything is generated instantly on your device.
          </p>
        </div>
        <QRGenerator />
      </div>
    </RootLayout>
  );
}
