import { Link } from "react-router-dom";

function Home() {
  const sections = [
    {
      title: "Pilotos",
      description:
        "Consultá la clasificación de pilotos, sus puntos, victorias y detalle individual por temporada.",
      path: "/drivers",
      button: "Ver pilotos",
    },
    {
      title: "Constructores",
      description:
        "Explorá la tabla de escuderías con puntos, victorias y el detalle de cada constructor.",
      path: "/Constructors",
      button: "Ver constructores",
    },
    {
      title: "Calendario",
      description:
        "Revisá todas las carreras del calendario, sus circuitos y el detalle completo de cada Gran Premio.",
      path: "/calendar",
      button: "Ver calendario",
    },
  ];

  return (
    <section className="space-y-10">
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-red-700 px-6 py-12 text-white shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-200">
          Formula 1 Dashboard
        </p>

        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
          Todo el mundo de la F1 en un solo lugar
        </h1>

        <p className="mt-4 max-w-3xl text-base text-slate-200 md:text-lg">
          Seguimiento de pilotos, escuderías, carreras, resultados y calendario
          de temporada con una interfaz moderna construida en React.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/drivers"
            className="rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100"
          >
            Ver pilotos
          </Link>

          <Link
            to="/calendar"
            className="rounded-2xl border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            Ver calendario
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {sections.map((section) => (
          <article
            key={section.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h2 className="text-2xl font-extrabold text-slate-900">
              {section.title}
            </h2>

            <p className="mt-3 text-slate-600">{section.description}</p>

            <Link
              to={section.path}
              className="mt-6 inline-flex rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              {section.button}
            </Link>
          </article>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">
            Qué incluye el proyecto
          </h3>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li>• React Router con rutas dinámicas</li>
            <li>• Consumo de API externa</li>
            <li>• Componentes reutilizables</li>
            <li>• Estados de loading y error</li>
            <li>• Navegación entre pilotos, carreras y constructores</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">Stack utilizado</h3>
          <ul className="mt-4 space-y-2 text-slate-700">
            <li>• React</li>
            <li>• Vite</li>
            <li>• Tailwind CSS</li>
            <li>• React Router DOM</li>
            <li>• Jolpica F1 API</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">
            Objetivo del proyecto
          </h3>
          <p className="mt-4 text-slate-700">
            Practicar consumo de APIs, manejo de rutas, estructura de proyecto,
            diseño responsive y construcción de una app tipo dashboard lista
            para portfolio.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Home;
