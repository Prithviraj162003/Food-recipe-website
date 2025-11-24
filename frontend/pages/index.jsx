import Link from 'next/link';
import api from '../utils/api';
import useSWR from 'swr';
import Loader from '../components/Loader';

const fetcher = url => api.get(url).then(res => res.data);

export default function Home() {
  const { data: recipes, error } = useSWR('/recipes', fetcher);

  if (error) return <div className="p-8">Failed to load</div>;
  if (!recipes) return <Loader text="Loading featured dishes..." />;

  const featured = recipes.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">

      {/* Hero Section */}
      <section className="grid gap-12 md:grid-cols-2 items-center mb-16">
        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold text-slate-800 leading-tight">
            Discover, Share & Enjoy <span className="text-pink-500">Delicious Recipes</span>
          </h1>
          <p className="text-slate-600 text-lg">
            Explore dishes from around the world. Publish your own recipes, manage your collection,
            and get inspired by the taste of creativity.
          </p>
          <div className="mt-6 flex gap-4">
            <Link
              href="/recipes"
              className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-500 text-white shadow-lg hover:scale-105 transition"
            >
              Explore Recipes
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 rounded-full border-2 border-slate-800 text-slate-800 hover:bg-slate-800 hover:text-white transition"
            >
              Learn More
            </Link>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1551218808-94e220e084d2?w=900&q=80"
            alt="Delicious food"
            className="rounded-2xl shadow-xl w-full h-80 object-cover hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute -bottom-6 left-6 bg-white py-3 px-6 rounded-full shadow-md text-sm font-semibold text-slate-700">
            🍽️ Over 150+ Recipes Shared
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section>
        <h2 className="text-3xl font-bold mb-6 text-slate-800 text-center">Featured Dishes</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {featured.map(r => (
            <div
              key={r.dishId}
              className="rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 bg-white"
            >
              <img src={r.imageUrl} alt={r.title} className="w-full h-52 object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-semibold">{r.title}</h3>
                <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                  {r.description || '—'}
                </p>
                <div className="mt-4 flex justify-between items-center">
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      r.isPublished
                        ? 'bg-green-100 text-green-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {r.isPublished ? 'Published' : 'Draft'}
                  </span>
                  <Link
                    href={`/recipes/${r.dishId}`}
                    className="text-pink-600 hover:underline text-sm font-medium"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call To Action */}
      <section className="text-center mt-20 bg-gradient-to-r from-pink-100 to-yellow-100 py-12 rounded-2xl shadow-md">
        <h2 className="text-3xl font-bold text-slate-800">
          Have a Recipe to Share?
        </h2>
        <p className="text-slate-600 mt-2">
          Join our community of food lovers and share your own delicious creation.
        </p>
        <Link
          href="/recipes/new"
          className="mt-6 inline-block px-6 py-3 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition shadow-lg"
        >
          Add Your Recipe
        </Link>
      </section>
    </div>
  );
}
