import { useEffect, useState } from 'react';
import api from '../services/api.js';
import TemplateCard from '../components/TemplateCard.jsx';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const response = await api.get('/favorites');
      setFavorites(response.data.favorites);
    } catch (error) {
      setStatus('Unable to load favorites');
    }
  };

  const handleFavorite = async (templateId) => {
    setStatus('Saving favorite...');
    try {
      await api.post(`/favorites/${templateId}`);
      await fetchFavorites();
      setStatus('Template added to favorites');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to add favorite');
    }
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold text-slate-900">My Favorites</h1>
        <p className="mt-2 text-slate-600">Your saved templates are stored here for easy access.</p>
      </div>
      {status && <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-sm">{status}</div>}
      {favorites.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((template) => (
            <TemplateCard key={template.id} template={template} onFavorite={handleFavorite} favorited />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">
          No favorited templates yet. Visit the Templates page and add your first favorite.
        </div>
      )}
    </div>
  );
}
