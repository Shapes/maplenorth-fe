'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getBlogBySlug, calculateReadTime, type BlogPost } from '../../../lib/blog';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import { ArrowLeft, Loader2 } from 'lucide-react';

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    getBlogBySlug(slug)
      .then(setPost)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-accent" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-muted">Post not found.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const readTime = calculateReadTime(post.content);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto px-6 py-10 w-full">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 text-sm text-muted hover:text-ink transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to blog
        </Link>

        <article>
          <div className="mb-6">
            <div className="flex items-center gap-2 text-xs text-muted mb-3">
              {post.categoryName && (
                <span className="text-accent font-medium">{post.categoryName}</span>
              )}
              <span>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </span>
              <span>&middot;</span>
              <span>{readTime} min read</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black leading-tight">{post.title}</h1>
            {post.shortDescription && (
              <p className="mt-3 text-lg text-muted">{post.shortDescription}</p>
            )}
          </div>

          {post.heroImageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.heroImageUrl}
              alt={post.title}
              className="w-full rounded-xl mb-8"
            />
          )}

          <div
            className="prose prose-sm max-w-none
              [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:mt-8 [&_h1]:mb-4
              [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-3
              [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-5 [&_h3]:mb-2
              [&_p]:text-sm [&_p]:leading-relaxed [&_p]:mb-4 [&_p]:text-ink/80
              [&_a]:text-accent [&_a]:underline
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-4
              [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-4
              [&_li]:text-sm [&_li]:mb-1 [&_li]:text-ink/80
              [&_blockquote]:border-l-2 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-muted
              [&_img]:rounded-lg [&_img]:my-6
              [&_code]:bg-surface [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-xs
              [&_pre]:bg-surface [&_pre]:p-4 [&_pre]:rounded-lg [&_pre]:overflow-x-auto
              [&_table]:w-full [&_th]:text-left [&_th]:font-medium [&_th]:text-sm [&_th]:pb-2
              [&_td]:text-sm [&_td]:py-2 [&_td]:border-t [&_td]:border-border"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      </main>

      <Footer />
    </div>
  );
}
