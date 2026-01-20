import { useState } from 'react';

export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate API call
    setStatus('success');
    setEmail('');

    setTimeout(() => {
      setStatus('idle');
    }, 3000);
  };

  return (
    <section className="bg-eco-ink text-eco-cream py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-eco-cream/70 mb-4">
            Stay Connected
          </p>
          <h2 className="font-display text-3xl md:text-4xl mb-4">
            Get the Latest Eco-Tech News
          </h2>
          <p className="text-eco-cream/70 mb-8">
            Subscribe for exclusive offers, installation tips, and the latest in green energy innovation.
            No spam, just valuable content.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-full bg-white/10 border border-white/20 text-eco-cream placeholder-eco-cream/50 focus:outline-none focus:border-eco-lime focus:bg-white/15 transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-eco-lime text-eco-ink font-medium hover:bg-eco-lime/90 transition-colors shrink-0"
            >
              Subscribe
            </button>
          </form>

          {status === 'success' && (
            <p className="mt-4 text-eco-lime text-sm">
              Thanks for subscribing! Check your inbox for a welcome email.
            </p>
          )}

          <p className="mt-6 text-xs text-eco-cream/50">
            By subscribing, you agree to our Privacy Policy and consent to receive marketing emails.
          </p>
        </div>
      </div>
    </section>
  );
}
