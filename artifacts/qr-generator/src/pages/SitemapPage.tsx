import { RootLayout } from '@/components/layout/RootLayout';
import { useSeo } from '@/hooks/useSeo';
import { Link } from 'wouter';
import { blogPosts } from '@/data/blog-posts';

export function SitemapPage() {
  useSeo({
    title: 'Sitemap | NexusQR',
    description: 'A complete index of all pages on the NexusQR website.'
  });

  return (
    <RootLayout>
      <div className="pt-24 pb-24 px-4 container mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold mb-12">Site Map</h1>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6 pb-2 border-b border-border">Main Pages</h2>
            <ul className="space-y-4">
              <li><Link href="/" className="text-lg text-muted-foreground hover:text-primary transition-colors">Homepage</Link></li>
              <li><Link href="/generator" className="text-lg text-muted-foreground hover:text-primary transition-colors">QR Code Generator</Link></li>
              <li><Link href="/features" className="text-lg text-muted-foreground hover:text-primary transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="text-lg text-muted-foreground hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="text-lg text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-lg text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>

            <h2 className="text-2xl font-bold mt-12 mb-6 pb-2 border-b border-border">Legal</h2>
            <ul className="space-y-4">
              <li><Link href="/privacy" className="text-lg text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-lg text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6 pb-2 border-b border-border">Blog Posts</h2>
            <ul className="space-y-4">
              <li><Link href="/blog" className="text-lg font-medium text-foreground hover:text-primary transition-colors">Blog Home</Link></li>
              {blogPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="text-muted-foreground hover:text-primary transition-colors block">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </RootLayout>
  );
}
