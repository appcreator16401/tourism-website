export default function CategoryTabs({
  categories,
  activeCategory,
  onCategoryChange,
}: {
  categories: any[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}) {
  return (
    <div className="flex gap-2 mb-8 border-b">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.slug)}
          className={`px-4 py-3 font-semibold transition-colors ${
            activeCategory === category.slug
              ? 'text-blue-600 border-b-2 border-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}