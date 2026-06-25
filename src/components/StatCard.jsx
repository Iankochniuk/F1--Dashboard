function StatCard({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <h2 className="mb-4 text-lg font-bold text-slate-800">{title}</h2>
      <div className="text-slate-700">{children}</div>
    </div>
  );
}

export default StatCard;
