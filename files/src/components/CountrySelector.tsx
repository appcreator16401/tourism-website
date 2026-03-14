'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Country {
  id: string;
  name: string;
  slug: string;
  continent: string;
  image?: string;
}

interface Props {
  countries: Country[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onCountrySelect: (slug: string) => void;
}

export default function CountrySelector({
  countries,
  searchQuery,
  onSearchChange,
  onCountrySelect,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative">
        <input
          type="text"
          placeholder="Search countries... (e.g., Japan, France)"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onFocus={() => setIsOpen(true)}
          className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-600"
        />

        {/* Dropdown */}
        {isOpen && countries.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10 max-h-96 overflow-y-auto">
            {countries.map((country) => (
              <Link
                key={country.id}
                href={`/countries/${country.slug}`}
                onClick={() => {
                  onCountrySelect(country.slug);
                  setIsOpen(false);
                }}
                className="block px-4 py-3 hover:bg-blue-50 border-b last:border-b-0 cursor-pointer"
              >
                <div className="font-semibold text-gray-800">{country.name}</div>
                <div className="text-sm text-gray-500">{country.continent}</div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Grid View (when not searching) */}
      {!searchQuery && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-8">
          {countries.slice(0, 10).map((country) => (
            <Link
              key={country.id}
              href={`/countries/${country.slug}`}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                {country.image && (
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform"
                  />
                )}
                <div className="p-3">
                  <h3 className="font-semibold text-gray-800">{country.name}</h3>
                  <p className="text-sm text-gray-500">{country.continent}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}