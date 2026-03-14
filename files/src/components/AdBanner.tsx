export default function AdBanner({ countryId }: { countryId: string }) {
  return (
    <div className="mb-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg p-6 text-white">
      <h3 className="text-2xl font-bold mb-2">Exclusive Offers for Your Trip</h3>
      <p className="mb-4">Get special deals on hotels, flights, and activities</p>
      <button className="bg-white text-orange-500 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100">
        View Deals
      </button>
    </div>
  );
}