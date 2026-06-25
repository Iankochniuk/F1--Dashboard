import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import StandingsTable from "../components/StandingsTable";
import SeasonSelector from "../components/SeasonSelector";
import { getConstructorStandings } from "../services/f1Api";

function Constructors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSeason = searchParams.get("season") || "current";

  const [season, setSeason] = useState(initialSeason);
  const [constructors, setConstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSearchParams({ season });
  }, [season, setSearchParams]);

  useEffect(() => {
    const loadConstructors = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getConstructorStandings(season);
        setConstructors(data);
      } catch {
        setError("No se pudieron cargar las posiciones de constructores.");
      } finally {
        setLoading(false);
      }
    };

    loadConstructors();
  }, [season]);

  if (loading) {
    return (
      <p className="text-center text-lg text-slate-700">
        Cargando constructores...
      </p>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
        {error}
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900">
            Clasificación de Constructores
          </h2>
          <p className="mt-2 text-slate-600">
            Tabla de escuderías de la temporada{" "}
            {season === "current" ? "actual" : season}.
          </p>
        </div>

        <SeasonSelector season={season} setSeason={setSeason} />
      </div>

      <StandingsTable
        columns={["Pos", "Escudería", "Puntos", "Victorias"]}
        rows={constructors}
        renderRow={(constructor) => (
          <tr key={constructor.position} className="hover:bg-slate-50">
            <td className="px-4 py-3">
              <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-700">
                #{constructor.position}
              </span>
            </td>

            <td className="px-4 py-3 font-semibold text-slate-900">
              <Link
                to={`/constructors/${constructor.Constructor.constructorId}?season=${season}`}
                className="transition hover:text-red-600"
              >
                {constructor.Constructor.name}
              </Link>
            </td>

            <td className="px-4 py-3 font-medium text-slate-800">
              {constructor.points}
            </td>

            <td className="px-4 py-3 text-slate-800">{constructor.wins}</td>
          </tr>
        )}
      />
    </section>
  );
}

export default Constructors;
