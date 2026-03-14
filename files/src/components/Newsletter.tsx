'use client';

import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // API call to subscribe
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h2>
      <p className="text-lg opacity-90 mb-6">
        Get travel tips, hidden gems, and recommendations delivered to your inbox.
      </p>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto flex gap-2">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 px-4 py-3 rounded-lg text-gray-800"
        />
        <button
          type="submit"
          className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
        >
          Subscribe
        </button>
      </form>

      {submitted && (
        <p className="text-green-200 mt-4">✓ Thank you for subscribing!</p>
      )}
    </div>
  );
}