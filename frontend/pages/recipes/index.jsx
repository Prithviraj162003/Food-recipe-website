import { useContext } from 'react';
import useSWR from 'swr';
import api from '../../utils/api';
import RecipeCard from '../../components/RecipeCard';
import Loader from '../../components/Loader';
import { AuthContext } from '../../context/AuthContext';

const fetcher = url => api.get(url).then(res => res.data);

export default function Recipes() {
  const { data: recipes, mutate, error } = useSWR('/recipes', fetcher);
  const { user } = useContext(AuthContext);

  const onToggle = async (id) => {
    try {
      const token = localStorage.getItem('token');
      await api.put(`/recipes/${id}/toggle`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // simple revalidate
      mutate();
    } catch (err) {
      alert('Action failed. Ensure you are logged in.');
    }
  };

  if (error) return <div className="p-8">Failed to load</div>;
  if (!recipes) return <Loader text="Loading recipes..." />;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <header className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">All Recipes</h2>
      </header>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map(r => (
          <RecipeCard key={r.dishId} recipe={{ ...r, _id: r.dishId }} onToggle={onToggle} />
        ))}
      </div>
    </div>
  );
}
