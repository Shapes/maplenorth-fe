import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'Privacy Policy',
  description: 'MapleNorth privacy policy.',
};

export default function LegalPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1 max-w-3xl mx-auto px-6 py-10 w-full">
        <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
        <p className="text-xs text-muted mb-8">Last updated: March 25, 2026</p>

        <div className="space-y-6 text-sm text-ink/80 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-ink mb-2">1. Introduction</h2>
            <p>
              MapleNorth (&ldquo;we&rdquo;, &ldquo;our&rdquo;, &ldquo;us&rdquo;) is operated by Shape d.o.o. This privacy policy explains how we collect, use, and protect your personal information when you use our AI brand identity generator at maplenorth.org.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink mb-2">2. Information We Collect</h2>
            <p><strong>Account information:</strong> When you sign in with Google, we receive your name, email address, and profile picture from Google OAuth.</p>
            <p className="mt-2"><strong>Brand brief data:</strong> Information you provide about your business, industry, target audience, and brand preferences. This is used solely to generate your brand identity package.</p>
            <p className="mt-2"><strong>Usage data:</strong> We track feature usage (projects created, sections regenerated, exports downloaded) to enforce free tier limits and improve the product.</p>
            <p className="mt-2"><strong>Analytics:</strong> We use PostHog to collect anonymized analytics data about how you use the site.</p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink mb-2">3. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To generate your brand identity package using AI</li>
              <li>To save your projects and allow you to return to them</li>
              <li>To enforce usage limits on our free tier</li>
              <li>To improve our product and services</li>
              <li>To communicate with you about your account (if needed)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink mb-2">4. Third-Party Services</h2>
            <p>We use the following third-party services:</p>
            <ul className="list-disc pl-5 space-y-1 mt-2">
              <li><strong>Supabase:</strong> Authentication and database hosting</li>
              <li><strong>Anthropic (Claude):</strong> AI text generation for brand names, copy, and color theory</li>
              <li><strong>ProductAI:</strong> AI image generation for logos and illustrations</li>
              <li><strong>PostHog:</strong> Product analytics</li>
              <li><strong>Vercel:</strong> Frontend hosting</li>
              <li><strong>DigitalOcean:</strong> Backend hosting</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink mb-2">5. Data Storage and Security</h2>
            <p>
              Your data is stored securely in Supabase (PostgreSQL) with row-level security enabled. Generated images are stored in Supabase Storage. We use HTTPS for all data transmission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink mb-2">6. Your Rights</h2>
            <p>
              You can request deletion of your account and all associated data at any time by contacting us at hello@shape-labs.com. Under GDPR, you also have the right to access, correct, and port your data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-ink mb-2">7. Contact</h2>
            <p>
              For privacy inquiries, contact us at: hello@shape-labs.com
            </p>
            <p className="mt-2">
              Shape d.o.o., Slovenia
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
