import { RootLayout } from '@/components/layout/RootLayout';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { useSeo } from '@/hooks/useSeo';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  useSeo({
    title: '404 - Page Not Found | NexusQR',
    description: 'The page you are looking for does not exist.'
  });

  return (
    <RootLayout>
      <div className="flex-1 flex flex-col items-center justify-center p-4 text-center min-h-[60vh]">
        <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8">
          <AlertCircle className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-6xl font-bold mb-4 text-foreground tracking-tight">404</h1>
        <h2 className="text-2xl font-semibold mb-6 text-foreground">Page not found</h2>
        <p className="text-lg text-muted-foreground max-w-md mx-auto mb-10">
          The page you're looking for doesn't exist or has been moved. Check the URL or head back home.
        </p>
        <div className="flex gap-4">
          <Link href="/">
            <Button size="lg" className="glow-violet rounded-full px-8">Return Home</Button>
          </Link>
          <Link href="/generator">
            <Button variant="outline" size="lg" className="rounded-full px-8 bg-card/50">Open Generator</Button>
          </Link>
        </div>
      </div>
    </RootLayout>
  );
}
