'use client';

import { useState } from 'react';
import { useSession, signIn } from 'next-auth/react';

export default function ReviewSection({ countryId }: { countryId: string }) {
  const { data: session } = useSession();
  const [showForm, setShowForm] = useState(false);

  if (!session) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
        <p className="text-gray-700 mb-4">Sign in with Google to leave a review</p>
        <button
          onClick={() => signIn('google')}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Sign In with Google
        </button>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-2xl font-bold mb-6">Reviews</h3>

      <button
        onClick={() => setShowForm(!showForm)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 mb-6"
      >
        {showForm ? 'Cancel' : 'Write a Review'}
      </button>

      {showForm && (
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button key={star} type="button" className="text-3xl hover:text-yellow-500">
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Comment</label>
              <textarea
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                rows={4}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Upload Photos</label>
              <input type="file" multiple accept="image/*" className="block" />
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Submit Review
            </button>
          </form>
        </div>
      )}

      {/* Existing Reviews */}
      <div className="space-y-4">
        {/* Mock reviews */}
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-3 mb-2">
            <img src="https://via.placeholder.com/40" alt="User" className="w-10 h-10 rounded-full" />
            <div>
              <p className="font-semibold">John Doe</p>
              <p className="text-sm text-gray-500">★★★★★</p>
            </div>
          </div>
          <p className="text-gray-700">Amazing experience! Highly recommended.</p>
        </div>
      </div>
    </div>
  );
}