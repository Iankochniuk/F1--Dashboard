import { NavLink } from "react-router-dom";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-2 text-sm font-semibold transition ${
      isActive ? "bg-red-600 text-white" : "text-slate-200 hover:bg-slate-700"
    }`;

  return (
    <header className="border-b border-slate-700 bg-slate-900 text-white shadow-lg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            🏎️ F1 Dashboard
          </h1>
          <p className="text-sm text-slate-300">
            Fórmula 1 stats con React + Tailwind
          </p>
        </div>

        <nav className="flex flex-wrap gap-2">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/calendar" className={navLinkClass}>
            Calendario
          </NavLink>
          <NavLink to="/drivers" className={navLinkClass}>
            Pilotos
          </NavLink>
          <NavLink to="/Constructors" className={navLinkClass}>
            Constructores
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
