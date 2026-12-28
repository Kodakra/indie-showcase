import { useState } from "react";
import { games } from "./data/games";
import Header from "./components/Header";
import GameCard from "./components/GameCard";
import ReqTable from "./components/ReqTable";
import ReviewForm from "./components/ReviewForm";
import Footer from "./components/Footer";
import GameModal from "./components/GameModal";

const genres = ["Все", "Roguelike", "RPG", "Horror"];

export default function App() {
  const [genre, setGenre] = useState("Все");
  const [selected, setSelected] = useState(null);

  const filtered = genre === "Все" ? games : games.filter((g) => g.genre === genre);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <section className="mb-8">
          <h1 className="font-extrabold text-white">Витрина независимых инди-игр</h1>
          <p className="mt-2 max-w-2xl text-slate-300">
            Подборка свежих релизов с фильтрацией по жанрам, таблицей системных требований и формой отзыва.
          </p>
        </section>

        <section id="catalog">
          <div className="mb-5 flex flex-wrap gap-2">
            {genres.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(g)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  genre === g ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((game) => (
              <GameCard key={game.id} game={game} onSelect={setSelected} />
            ))}
          </div>
        </section>

        <ReqTable games={filtered} />
        <ReviewForm games={games} />
      </main>

      <Footer />
      <GameModal game={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
