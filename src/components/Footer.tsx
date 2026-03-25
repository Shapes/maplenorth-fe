import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-cream">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div>
            <h3 className="font-bold text-sm mb-2">MapleNorth</h3>
            <p className="text-xs text-muted max-w-xs">
              AI-powered brand identity generator. Describe your brand, get a complete identity package in minutes.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <h4 className="text-xs font-medium mb-2 text-muted uppercase tracking-wider">Product</h4>
              <div className="flex flex-col gap-1.5">
                <Link href="/create" className="text-sm text-ink hover:text-accent transition-colors">Create brand</Link>
                <Link href="/dashboard" className="text-sm text-ink hover:text-accent transition-colors">Dashboard</Link>
                <Link href="/blog" className="text-sm text-ink hover:text-accent transition-colors">Blog</Link>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-medium mb-2 text-muted uppercase tracking-wider">Company</h4>
              <div className="flex flex-col gap-1.5">
                <a href="https://shape-labs.com" target="_blank" rel="noopener noreferrer" className="text-sm text-ink hover:text-accent transition-colors">Shape</a>
                <Link href="/legal" className="text-sm text-ink hover:text-accent transition-colors">Privacy</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border text-xs text-muted">
          &copy; {new Date().getFullYear()} Shape d.o.o. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
