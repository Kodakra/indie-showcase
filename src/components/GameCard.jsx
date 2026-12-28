export default function GameCard({ game, onSelect }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-900 transition hover:border-indigo-500">
      <div className="aspect-video w-full overflow-hidden bg-slate-800">
        <picture>
          <source srcSet={game.coverWebp} type="image/webp" />
          <img
            src={game.coverFallback}
            alt={`Обложка игры ${game.title}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </picture>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
          <span className="rounded bg-slate-800 px-2 py-0.5 text-indigo-300">{game.genre}</span>
          <span>{game.year} · ★ {game.rating}</span>
        </div>
        <h3 className="text-lg font-semibold text-white">{game.title}</h3>
        <p className="mt-1 flex-1 text-sm text-slate-300">{game.summary}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono font-semibold text-emerald-400">{game.price}</span>
          <button
            type="button"
            onClick={() => onSelect(game)}
            className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Подробнее
          </button>
        </div>
      </div>
    </article>
  );
}
