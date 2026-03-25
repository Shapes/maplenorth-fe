'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getPublishedBlogs, calculateReadTime, type BlogPost } from '../../lib/blog';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Loader2 } from 'lucide-react';

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublishedBlogs(1, 20)
      .then(result => setPosts(result.posts))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-6 py-10 w-full">
        <h1 className="text-3xl font-bold mb-8">Blog</h1>

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-5 h-5 animate-spin text-muted" />
          </div>
        ) : posts.length === 0 ? (
          <p className="text-muted text-sm">No posts yet. Check back soon!</p>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="block p-6 bg-white border border-border rounded-xl hover:shadow-sm hover:border-accent/30 transition-all"
              >
                <div className="flex items-center gap-2 text-xs text-muted mb-2">
                  {post.categoryName && (
                    <span className="text-accent font-medium">{post.categoryName}</span>
                  )}
                  <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  <span>&middot;</span>
                  <span>{calculateReadTime(post.content)} min read</span>
                </div>
                <h2 className="text-lg font-bold mb-1">{post.title}</h2>
                <p className="text-sm text-muted leading-relaxed">{post.shortDescription}</p>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
