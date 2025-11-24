import Link from 'next/link';

export default function RecipeCard({ recipe, onToggle }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={recipe.imageUrl || '/sample_dish.jpg'}
          alt={recipe.title}
          className="w-full h-full object-cover transform hover:scale-105 transition"
        />
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between">
          <h3 className="text-lg font-semibold">{recipe.title}</h3>
          <span
            className={`px-2 py-1 rounded-full text-sm font-medium ${
              recipe.isPublished ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
            }`}
          >
            {recipe.isPublished ? 'Published' : 'Draft'}
          </span>
        </div>
        <p className="text-sm text-slate-600 mt-2 flex-1">{recipe.description || 'No description provided.'}</p>

        <div className="mt-4 flex items-center justify-between">
          <Link href={`/recipes/${recipe._id}`} className="text-sm font-medium text-slate-700 hover:underline">
            View
          </Link>

          <button
            onClick={() => onToggle(recipe._id)}
            className="px-3 py-2 rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 text-white text-sm"
          >
            {recipe.isPublished ? 'Unpublish' : 'Publish'}
          </button>
        </div>
      </div>
    </div>
  );
}
