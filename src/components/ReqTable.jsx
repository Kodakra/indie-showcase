export default function ReqTable({ games }) {
  return (
    <section id="requirements" className="mt-12">
      <h2 className="mb-4 font-bold text-white">Системные требования</h2>

      <div className="hidden overflow-x-auto rounded-xl border border-slate-800 md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-900 text-xs uppercase text-slate-400">
            <tr>
              <th className="px-4 py-3">Игра</th>
              <th className="px-4 py-3">ОС</th>
              <th className="px-4 py-3">Процессор</th>
              <th className="px-4 py-3">ОЗУ</th>
              <th className="px-4 py-3">Видеокарта</th>
              <th className="px-4 py-3">Место</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 bg-slate-950">
            {games.map((g) => (
              <tr key={g.id} className="hover:bg-slate-900/60">
                <td className="px-4 py-3 font-medium text-white">{g.title}</td>
                <td className="px-4 py-3 text-slate-300">{g.req.os}</td>
                <td className="px-4 py-3 text-slate-300">{g.req.cpu}</td>
                <td className="px-4 py-3 text-slate-300">{g.req.ram}</td>
                <td className="px-4 py-3 text-slate-300">{g.req.gpu}</td>
                <td className="px-4 py-3 text-slate-300">{g.req.storage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 md:hidden">
        {games.map((g) => (
          <div key={g.id} className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-sm">
            <h3 className="mb-2 font-semibold text-white">{g.title}</h3>
            <dl className="grid grid-cols-2 gap-y-1 text-slate-300">
              <dt className="text-slate-400">ОС:</dt><dd>{g.req.os}</dd>
              <dt className="text-slate-400">CPU:</dt><dd>{g.req.cpu}</dd>
              <dt className="text-slate-400">ОЗУ:</dt><dd>{g.req.ram}</dd>
              <dt className="text-slate-400">GPU:</dt><dd>{g.req.gpu}</dd>
              <dt className="text-slate-400">Место:</dt><dd>{g.req.storage}</dd>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
