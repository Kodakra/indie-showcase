import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#" className="text-lg font-bold tracking-tight text-white">
          IndieShelf
        </a>

        <nav className="hidden gap-6 text-sm text-slate-300 md:flex">
          <a href="#catalog" className="hover:text-white">Каталог</a>
          <a href="#requirements" className="hover:text-white">Требования</a>
          <a href="#review" className="hover:text-white">Отзыв</a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Открыть меню"
          className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 md:hidden"
        >
          {open ? "Закрыть" : "Меню"}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-2 border-t border-slate-800 bg-slate-950 px-4 py-3 text-sm text-slate-300 md:hidden">
          <a href="#catalog" onClick={() => setOpen(false)} className="py-1 hover:text-white">Каталог</a>
          <a href="#requirements" onClick={() => setOpen(false)} className="py-1 hover:text-white">Требования</a>
          <a href="#review" onClick={() => setOpen(false)} className="py-1 hover:text-white">Отзыв</a>
        </nav>
      )}
    </header>
  );
}
