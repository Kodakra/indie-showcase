export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-800 bg-slate-950 py-6 text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
        <p>IndieShelf · Витрина независимых инди-игр (Тема №18)</p>
        <div className="flex gap-4">
          <a href="#catalog" className="hover:text-white">Каталог</a>
          <a href="#requirements" className="hover:text-white">Требования</a>
          <a href="#review" className="hover:text-white">Отзыв</a>
        </div>
      </div>
    </footer>
  );
}
