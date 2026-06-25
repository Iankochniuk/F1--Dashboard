function SeasonSelector({ season, setSeason }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="text-sm font-semibold text-slate-700">Temporada:</label>

      <select
        value={season}
        onChange={(e) => setSeason(e.target.value)}
        className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 shadow-sm outline-none transition focus:border-red-500 focus:ring-2 focus:ring-red-200"
      >
        <option value="current">Actual</option>
        <option value="2025">2025</option>
        <option value="2024">2024</option>
        <option value="2023">2023</option>
      </select>
    </div>
  );
}

export default SeasonSelector;
