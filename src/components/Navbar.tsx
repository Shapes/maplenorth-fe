'use client';

import Link from 'next/link';
import { useAuth } from '../lib/auth';
import { LogOut, LayoutDashboard, Loader2 } from 'lucide-react';

export default function Navbar() {
  const { user, loading, signInWithGoogle, signOut } = useAuth();

  return (
    <nav className="w-full border-b border-border bg-cream/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="text-lg font-bold tracking-tight">
          MapleNorth
        </Link>

        <div className="flex items-center gap-4">
          <Link href="/blog" className="text-sm text-muted hover:text-ink transition-colors">
            Blog
          </Link>

          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin text-muted" />
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                className="text-sm text-muted hover:text-ink transition-colors flex items-center gap-1.5"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                Dashboard
              </Link>
              <button
                onClick={signOut}
                className="text-sm text-muted hover:text-ink transition-colors flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign out
              </button>
            </>
          ) : (
            <button
              onClick={signInWithGoogle}
              className="px-4 py-1.5 bg-ink text-white text-sm font-medium rounded-lg hover:bg-ink/80 transition-colors cursor-pointer"
            >
              Sign in
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
