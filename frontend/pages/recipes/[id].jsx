import { useRouter } from 'next/router';
import useSWR from 'swr';
import api from '../../utils/api';
import Loader from '../../components/Loader';

const fetcher = url => api.get(url).then(res => res.data);

export default function RecipeDetails() {
  const router = useRouter();
  const { id } = router.query;
  const { data: recipe, error } = useSWR(() => id ? `/recipes/${id}` : null, fetcher);

  if (error) return <div className="p-8">Failed to load</div>;
  if (!recipe) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <div className="rounded-xl overflow-hidden shadow">
        <img src={recipe.imageUrl || '/sample_dish.jpg'} alt={recipe.title} className="w-full h-72 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold">{recipe.title}</h1>
          <p className="mt-4 text-slate-700">{recipe.description || 'No description.'}</p>
          <div className="mt-6 text-sm text-slate-600">
            Status: <span className={`ml-2 ${recipe.isPublished ? 'text-green-700' : 'text-amber-700'}`}>{recipe.isPublished ? 'Published' : 'Draft'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
