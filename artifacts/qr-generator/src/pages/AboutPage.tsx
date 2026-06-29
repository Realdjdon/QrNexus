import { RootLayout } from '@/components/layout/RootLayout';
import { useSeo } from '@/hooks/useSeo';

export function AboutPage() {
  useSeo({
    title: 'About Us | NexusQR',
    description: 'Learn about the team behind NexusQR and our mission to provide the best free QR tools.'
  });

  return (
    <RootLayout>
      <div className="pt-24 pb-24 px-4 container mx-auto max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold mb-8 text-center">About NexusQR</h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead text-xl text-muted-foreground mb-8 text-center">
            We built the tool we wished existed: a beautifully designed, completely free, privacy-first QR code generator.
          </p>

          <h2 className="text-2xl font-bold mt-12 mb-4">The Problem</h2>
          <p>
            For years, the QR code generation space has been dominated by predatory SaaS companies. They offer "free" generation, but encode the data dynamically behind their own URL shorteners. A week later, your printed materials stop working, and they demand $20/month to reactivate your code.
          </p>
          <p>
            We think that's wrong. Basic utility tools shouldn't hold your real-world links hostage.
          </p>

          <h2 className="text-2xl font-bold mt-12 mb-4">Our Solution</h2>
          <p>
            NexusQR generates static codes entirely in your browser. When you enter a URL, it is mathematically encoded directly into the pattern. It doesn't pass through our servers, we don't save it in a database, and we couldn't turn it off even if we wanted to.
          </p>
          
          <h2 className="text-2xl font-bold mt-12 mb-4">Privacy by Design</h2>
          <p>
            Because we use client-side generation libraries, your data never leaves your device. This is especially important for enterprise users generating vCards, WiFi passwords, or internal operational links.
          </p>

          <div className="bg-card p-8 rounded-2xl border border-border mt-12 text-center">
            <h3 className="text-xl font-bold mb-4">Join the Community</h3>
            <p className="mb-6">NexusQR is 100% free to use. Create your first code today.</p>
            <a href="/generator" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90">
              Open Generator
            </a>
          </div>
        </div>
      </div>
    </RootLayout>
  );
}
