export default function TemplateCard({ template, onFavorite, favorited }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <img src={template.thumbnail_url} alt={template.name} className="h-48 w-full object-cover" />
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{template.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{template.category}</p>
          </div>
          <button
            onClick={() => onFavorite(template.id)}
            className={`rounded-full px-3 py-2 text-sm font-semibold ${favorited ? 'bg-rose-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            {favorited ? 'Favorited' : 'Favorite'}
          </button>
        </div>
        <p className="text-sm leading-6 text-slate-600">{template.description}</p>
      </div>
    </article>
  );
}
