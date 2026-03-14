'use client';

import { useState, useMemo } from 'react';
import CountrySelector from '@components/CountrySelector';
import FeaturedCountries from '@components/FeaturedCountries';
import Newsletter from '@components/Newsletter';
import AdCarousel from '@components/AdCarousel';

const mockCountries = [
  { id: '1', name: 'Japan', slug: 'japan', continent: 'Asia', image: 'https://via.placeholder.com/400x300?text=Japan' },
  { id: '2', name: 'France', slug: 'france', continent: 'Europe', image: 'https://via.placeholder.com/400x300?text=France' },
  { id: '3', name: 'Thailand', slug: 'thailand', continent: 'Asia', image: 'https://via.placeholder.com/400x300?text=Thailand' },
  { id: '4', name: 'Italy', slug: 'italy', continent: 'Europe', image: 'https://via.placeholder.com/400x300?text=Italy' },
  { id: '5', name: 'Brazil', slug: 'brazil', continent: 'South America', image: 'https://via.placeholder.com/400x300?text=Brazil' },
];

export default function Home() {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCountries = useMemo(() => {
    return mockCountries.filter(country =>
      country.name.toLowerCase().startsWith(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">Explore The World</h1>
          <p className="text-xl opacity-90">
            Discover hidden gems, top attractions, and local recommendations from around the globe.
          </p>
        </div>
      </section>

      {/* Country Selector */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <CountrySelector
            countries={filteredCountries}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onCountrySelect={setSelectedCountry}
          />
        </div>
      </section>

      {/* Ad Carousel */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <AdCarousel />
        </div>
      </section>

      {/* Featured Countries */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <FeaturedCountries />
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-12 bg-indigo-600 text-white">
        <div className="container mx-auto px-4">
          <Newsletter />
        </div>
      </section>
    </div>
  );
}