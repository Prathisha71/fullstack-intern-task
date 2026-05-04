import { useEffect, useMemo, useState } from 'react';
import api from '../services/api.js';
import TemplateCard from '../components/TemplateCard.jsx';

const categories = ['All', 'Landing Page', 'Dashboard', 'E-commerce', 'Portfolio', 'Blog'];

export default function TemplatesPage() {
  const [templates, setTemplates] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('');

  useEffect(() => {
    fetchTemplates();
    fetchFavorites();
  }, []);

  const fetchTemplates = async () => {
    try {
      const response = await api.get('/templates');
      setTemplates(response.data.templates);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await api.get('/favorites');
      setFavorites(response.data.favorites.map((item) => item.id));
    } catch (error) {
      setFavorites([]);
    }
  };

  const handleFavorite = async (templateId) => {
    setStatus('Saving favorite...');
    try {
      await api.post(`/favorites/${templateId}`);
      setFavorites((prev) => [...new Set([...prev, templateId])]);
      setStatus('Template added to favorites!');
    } catch (error) {
      setStatus(error.response?.data?.message || 'Unable to add favorite');
    }
    setTimeout(() => setStatus(''), 3000);
  };

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const matchesSearch = template.name.toLowerCase().includes(search.toLowerCase()) || template.description.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = category === 'All' || template.category === category;
      return matchesSearch && matchesCategory;
    });
  }, [templates, search, category]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Templates</h1>
            <p className="mt-2 text-slate-600">Browse ready-made SaaS templates and favorite the ones you love.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search templates"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:border-slate-400"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
            >
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {status && <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white shadow-sm">{status}</div>}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredTemplates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onFavorite={handleFavorite}
            favorited={favorites.includes(template.id)}
          />
        ))}
      </div>
      {filteredTemplates.length === 0 && <p className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600">No templates found.</p>}
    </div>
  );
}
