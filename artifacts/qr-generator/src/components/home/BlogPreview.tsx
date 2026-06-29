import { blogPosts } from '@/data/blog-posts';
import { Card } from '@/components/ui/card';
import { Link } from 'wouter';
import { ArrowRight } from 'lucide-react';

export function BlogPreview() {
  // Get 3 most recent posts
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <section className="py-24 bg-background border-y border-border/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Resources & Guides</h2>
            <p className="text-lg text-muted-foreground">
              Learn how to leverage QR codes for marketing, business operations, and personal networking.
            </p>
          </div>
          <Link href="/blog" className="text-primary hover:text-primary/80 font-medium whitespace-nowrap flex items-center">
            View All Articles <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentPosts.map((post) => (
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
                  <h3 className="text-xl font-bold mb-3 text-foreground line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground mb-6 line-clamp-2 text-sm flex-1">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
