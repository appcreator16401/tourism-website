'use client';

export default function FeaturedCountries() {
  const featured = [
    {
      id: '1',
      name: 'Japan',
      description: 'Experience ancient temples and modern cities',
      image: 'https://via.placeholder.com/500x300?text=Japan',
    },
    {
      id: '2',
      name: 'France',
      description: 'Romance, art, and world-class cuisine',
      image: 'https://via.placeholder.com/500x300?text=France',
    },
    {
      id: '3',
      name: 'Thailand',
      description: 'Beaches, temples, and vibrant street life',
      image: 'https://via.placeholder.com/500x300?text=Thailand',
    },
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">Recommended Countries</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featured.map((country) => (
          <div
            key={country.id}
            className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
          >
            <img
              src={country.image}
              alt={country.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {country.name}
              </h3>
              <p className="text-gray-600">{country.description}</p>
              <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}