'use client';

import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          🌍 Tourism Guide
        </Link>

        <div className="flex gap-4 items-center">
          <Link href="/" className="text-gray-600 hover:text-blue-600">
            Home
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-blue-600">
            About
          </Link>

          {session?.user?.role === 'ADMIN' && (
            <Link href="/admin/dashboard" className="text-gray-600 hover:text-blue-600">
              Admin
            </Link>
          )}

          {session ? (
            <div className="flex items-center gap-2">
              <img
                src={session.user?.image || ''}
                alt="Profile"
                className="w-8 h-8 rounded-full"
              />
              <button
                onClick={() => signOut()}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn('google')}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}