import { RootLayout } from '@/components/layout/RootLayout';
import { blogPosts } from '@/data/blog-posts';
import { useRoute } from 'wouter';
import NotFound from './not-found';
import { useSeo } from '@/hooks/useSeo';
import { ArrowLeft, Share2 } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import ReactMarkdown from 'react-markdown';

export function BlogPostPage() {
  const [, params] = useRoute('/blog/:slug');
  const slug = params?.slug;
  const post = blogPosts.find((p) => p.slug === slug);

  // Always call hooks unconditionally — then handle the not-found case
  useSeo({
    title: post ? `${post.title} | NexusQR Blog` : 'Post Not Found | NexusQR',
    description: post?.excerpt ?? 'This blog post could not be found.',
    image: post?.coverImage,
    type: 'article',
  });

  if (!post) {
    return <NotFound />;
  }

  return (
    <RootLayout>
      <article className="pb-24">
        {/* Header Hero */}
        <div className="pt-24 pb-12 px-4 container mx-auto max-w-4xl text-center">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
          </Link>

          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
              {post.category}
            </span>
            <span className="text-muted-foreground text-sm flex items-center gap-2">
              &bull; {post.readTime}
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight tracking-tight">
            {post.title}
          </h1>

          <div className="flex items-center justify-center gap-4 text-muted-foreground">
            <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center font-bold text-foreground">
              {post.author.charAt(0)}
            </div>
            <div className="text-left">
              <p className="font-medium text-foreground">{post.author}</p>
              <p className="text-sm">{post.date}</p>
            </div>
          </div>
        </div>

        {/* Cover Image */}
        <div className="container mx-auto px-4 max-w-5xl mb-16">
          <div className="aspect-[21/9] w-full rounded-3xl overflow-hidden shadow-2xl border border-border/50">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-lg dark:prose-invert prose-headings:font-bold prose-a:text-primary prose-a:no-underline hover:prose-a:underline max-w-none">
            <ReactMarkdown>{post.fullContent}</ReactMarkdown>
          </div>

          {/* Share */}
          <div className="mt-16 pt-8 border-t border-border flex items-center justify-between">
            <p className="font-medium">Share this article</p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={() => navigator.clipboard.writeText(window.location.href)}
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </article>
    </RootLayout>
  );
}
