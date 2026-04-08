import React, { useState } from 'react';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setSubmitted(true);
        setEmail('');
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to subscribe. Please try again.');
      }
    } catch {
      setError('Failed to subscribe. Please try again.');
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-red-900 via-red-800 to-black text-white">
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl font-extrabold mb-6 leading-tight">
          Rare Hot Sauces from Around the World
        </h1>
        <p className="text-lg mb-8">
          Join <span className="font-semibold">Scoville Atlas</span> — the premium global discovery subscription box for rare, hard-to-find hot sauces curated with story, heat, and giftability.
        </p>
        <p className="mb-10 text-yellow-300 font-semibold">
          Get the first box preview + exclusive sourcing story delivered to your inbox.
        </p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex max-w-md mx-auto">
            <input
              type="email"
              aria-label="Email address"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow rounded-l-md px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 rounded-r-md transition"
            >
              Join Now
            </button>
          </form>
        ) : (
          <p className="text-green-400 font-semibold mt-4">
            Thank you for joining! Check your email for the exclusive preview.
          </p>
        )}
        {error && <p className="text-red-400 mt-2">{error}</p>}
      </section>

      {/* Repeated CTA near the bottom */}
      <section className="max-w-3xl mx-auto px-6 pb-20 text-center">
        <p className="text-lg mb-6">
          Be first to discover rare global hot sauces and get exclusive stories.
        </p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex max-w-md mx-auto">
            <input
              type="email"
              aria-label="Email address"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow rounded-l-md px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
            <button
              type="submit"
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 rounded-r-md transition"
            >
              Join Now
            </button>
          </form>
        ) : (
          <p className="text-green-400 font-semibold mt-4">
            You're signed up! Stay tuned for the next update.
          </p>
        )}
        {error && <p className="text-red-400 mt-2">{error}</p>}
      </section>
    </main>
  );
}
