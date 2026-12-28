import { useState } from "react";

export default function ReviewForm({ games }) {
  const [form, setForm] = useState({ name: "", email: "", gameId: games[0]?.id || "", rating: 5, text: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = "Минимум 2 символа.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Введите корректный email.";
    if (form.text.trim().length < 15) e.text = "Отзыв должен быть не короче 15 символов.";
    return e;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setSubmitted(true);
      setForm({ name: "", email: "", gameId: games[0]?.id || "", rating: 5, text: "" });
    }
  };

  return (
    <section id="review" className="mt-12 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="mb-4 font-bold text-white">Оставить отзыв</h2>
      {submitted && (
        <div role="status" className="mb-4 rounded-lg border border-emerald-700 bg-emerald-950/60 p-3 text-sm text-emerald-300">
          Отзыв успешно отправлен (демо-режим).
        </div>
      )}
      <form onSubmit={handleSubmit} noValidate className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm text-slate-300">Имя *</label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={!!errors.name}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm text-slate-300">Email *</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={!!errors.email}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="game" className="mb-1 block text-sm text-slate-300">Игра</label>
          <select
            id="game"
            value={form.gameId}
            onChange={(e) => setForm({ ...form, gameId: e.target.value })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
          >
            {games.map((g) => <option key={g.id} value={g.id}>{g.title}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="rating" className="mb-1 block text-sm text-slate-300">Оценка (1–5)</label>
          <input
            id="rating"
            type="number"
            min="1"
            max="5"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="text" className="mb-1 block text-sm text-slate-300">Текст отзыва *</label>
          <textarea
            id="text"
            rows="4"
            value={form.text}
            onChange={(e) => setForm({ ...form, text: e.target.value })}
            aria-invalid={!!errors.text}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-indigo-500 focus:outline-none"
          />
          {errors.text && <p className="mt-1 text-xs text-rose-400">{errors.text}</p>}
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400 sm:w-auto"
          >
            Отправить отзыв
          </button>
        </div>
      </form>
    </section>
  );
}
