import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import StandingsTable from "../components/StandingsTable";
import SeasonSelector from "../components/SeasonSelector";
import { getDriverStandings } from "../services/f1Api";

function Drivers() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSeason = searchParams.get("season") || "current";

  const [season, setSeason] = useState(initialSeason);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSearchParams({ season });
  }, [season, setSearchParams]);

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDriverStandings(season);
        setDrivers(data);
      } catch {
        setError("No se pudieron cargar las posiciones de pilotos.");
      } finally {
        setLoading(false);
      }
    };

    loadDrivers();
  }, [season]);

  if (loading) {
    return (
      <p className="text-center text-lg text-slate-700">Cargando pilotos...</p>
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
            Clasificación de Pilotos
          </h2>
          <p className="mt-2 text-slate-600">
            Tabla de pilotos de la temporada{" "}
            {season === "current" ? "actual" : season}.
          </p>
        </div>

        <SeasonSelector season={season} setSeason={setSeason} />
      </div>

      <StandingsTable
        columns={["Pos", "Piloto", "Equipo", "Puntos", "Victorias"]}
        rows={drivers}
        renderRow={(driver) => (
          <tr key={driver.position} className="hover:bg-slate-50">
            <td className="px-4 py-3">
              <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-700">
                #{driver.position}
              </span>
            </td>

            <td className="px-4 py-3 font-semibold text-slate-900">
              <Link
                to={`/drivers/${driver.Driver.driverId}?season=${season}`}
                className="transition hover:text-red-600"
              >
                {driver.Driver.givenName} {driver.Driver.familyName}
              </Link>
            </td>

            <td className="px-4 py-3 text-slate-700">
              {driver.Constructors?.[0]?.name || "N/A"}
            </td>

            <td className="px-4 py-3 font-medium text-slate-800">
              {driver.points}
            </td>

            <td className="px-4 py-3 text-slate-800">{driver.wins}</td>
          </tr>
        )}
      />
    </section>
  );
}

export default Drivers;
