'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';
import CategoryTabs from '@components/CategoryTabs';
import ListingGrid from '@components/ListingGrid';
import ReviewSection from '@components/ReviewSection';
import AdBanner from '@components/AdBanner';

export default function CountryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [activeCategory, setActiveCategory] = useState('all');

  // Mock data - replace with API call
  const country = {
    id: '1',
    name: 'Japan',
    slug: 'japan',
    description: 'Discover the land of rising sun with beautiful traditions and modern technology.',
    image: 'https://via.placeholder.com/1200x400?text=Japan',
  };

  const categories = [
    { id: '1', name: 'All', slug: 'all' },
    { id: '2', name: 'Restaurants', slug: 'restaurants' },
    { id: '3', name: 'Activities', slug: 'activities' },
    { id: '4', name: 'Hidden Gems', slug: 'hidden-gems' },
    { id: '5', name: 'Apps', slug: 'apps' },
  ];

  const listings = [
    {
      id: '1',
      title: 'Senso-ji Temple',
      category: 'activities',
      image: 'https://via.placeholder.com/300x200?text=Senso-ji',
      rating: 4.8,
      reviews: 324,
    },
    {
      id: '2',
      title: 'Tsukiji Fish Market',
      category: 'restaurants',
      image: 'https://via.placeholder.com/300x200?text=Fish+Market',
      rating: 4.6,
      reviews: 156,
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96">
        <img
          src={country.image}
          alt={country.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center">
          <div className="container mx-auto px-4">
            <h1 className="text-5xl font-bold text-white">{country.name}</h1>
            <p className="text-xl text-gray-200 mt-4">{country.description}</p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Ads */}
        <AdBanner countryId={country.id} />

        {/* Categories */}
        <CategoryTabs
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Listings Grid */}
        <ListingGrid listings={listings} />

        {/* Reviews Section */}
        <ReviewSection countryId={country.id} />
      </div>
    </div>
  );
}