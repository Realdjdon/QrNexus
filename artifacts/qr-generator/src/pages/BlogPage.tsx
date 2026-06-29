import { RootLayout } from '@/components/layout/RootLayout';
import { blogPosts } from '@/data/blog-posts';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';
import { useSeo } from '@/hooks/useSeo';

export function BlogPage() {
  useSeo({
    title: 'Blog | NexusQR',
    description: 'Read the latest guides, tutorials, and insights on using QR codes effectively.'
  });

  return (
    <RootLayout>
      <div className="pt-24 pb-24 px-4 container mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Resources & Guides</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Learn how to leverage QR codes for marketing, business operations, and networking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <Card className="h-full overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 bg-card group">
                <div className="aspect-[16/9] w-full relative overflow-hidden bg-muted">
                  <img 
                    src={post.coverImage} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-background/80 backdrop-blur-md px-3 py-1 text-xs font-medium rounded-full text-foreground">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 flex flex-col h-[calc(100%-56.25%)]">
                  <h2 className="text-xl font-bold mb-3 text-foreground line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h2>
                  <p className="text-muted-foreground mb-6 line-clamp-3 text-sm flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto pt-4 border-t border-border/50">
                    <span className="font-medium text-foreground">{post.author}</span>
                    <div className="flex items-center gap-3">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </RootLayout>
  );
}
