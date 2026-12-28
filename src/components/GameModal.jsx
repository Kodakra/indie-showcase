import { useEffect } from "react";

export default function GameModal({ game, onClose }) {
  useEffect(() => {
    if (!game) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-20 flex items-center justify-center bg-black/75 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-700 bg-slate-900 p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-indigo-400">
              {game.genre} · {game.year}
            </span>
            <h3 id="modal-title" className="mt-1 text-2xl font-bold text-white">
              {game.title}
            </h3>
          </div>
          <span className="font-mono text-lg font-semibold text-emerald-400">
            {game.price}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {game.summary}
        </p>

        <div className="mt-4 rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm">
          <p className="mb-2 font-semibold text-white">Системные требования</p>
          <dl className="grid grid-cols-2 gap-y-1.5 text-slate-300">
            <dt className="text-slate-400">ОС:</dt><dd>{game.req.os}</dd>
            <dt className="text-slate-400">Процессор:</dt><dd>{game.req.cpu}</dd>
            <dt className="text-slate-400">ОЗУ:</dt><dd>{game.req.ram}</dd>
            <dt className="text-slate-400">Видеокарта:</dt><dd>{game.req.gpu}</dd>
            <dt className="text-slate-400">Место:</dt><dd>{game.req.storage}</dd>
          </dl>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
