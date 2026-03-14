export default function ListingGrid({ listings }: { listings: any[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {listings.map((listing) => (
        <div
          key={listing.id}
          className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition-shadow cursor-pointer"
        >
          <img
            src={listing.image}
            alt={listing.title}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {listing.title}
            </h3>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">★</span>
                <span className="font-semibold">{listing.rating}</span>
                <span className="text-gray-500 text-sm">({listing.reviews})</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}