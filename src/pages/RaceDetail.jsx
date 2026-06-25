import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getRaceByRound, getRaceResults } from "../services/f1Api";

function RaceDetail() {
  const { round } = useParams();
  const [searchParams] = useSearchParams();
  const season = searchParams.get("season") || "current";

  const [race, setRace] = useState(null);
  const [results, setResults] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRace = async () => {
      try {
        setLoading(true);
        setError("");

        const [raceData, resultsData] = await Promise.all([
          getRaceByRound(season, round),
          getRaceResults(season, round),
        ]);

        setRace(raceData);
        setResults(resultsData);
      } catch {
        setError("No se pudo cargar el detalle de la carrera.");
      } finally {
        setLoading(false);
      }
    };

    loadRace();
  }, [season, round]);

  if (loading) {
    return (
      <p className="text-center text-lg text-slate-700">
        Cargando detalle de carrera...
      </p>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          {error}
        </div>

        <Link
          to="/calendar"
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          ← Volver al calendario
        </Link>
      </div>
    );
  }

  if (!race) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm">
          No se encontró la carrera.
        </div>

        <Link
          to="/calendar"
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          ← Volver al calendario
        </Link>
      </div>
    );
  }

  const podium = results.slice(0, 3);

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4">
        <Link
          to={`/calendar?season=${season}`}
          className="inline-flex w-fit rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          ← Volver al calendario
        </Link>

        <div>
          <p className="text-sm font-semibold text-red-600">
            Temporada {season === "current" ? "actual" : season} · Round{" "}
            {race.round}
          </p>
          <h2 className="text-3xl font-extrabold text-slate-900">
            {race.raceName}
          </h2>
          <p className="mt-2 text-slate-600">
            Detalle completo de la carrera y sus resultados.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Información de la carrera
          </h3>

          <div className="space-y-3 text-slate-700">
            <p>
              <span className="font-semibold">Gran Premio:</span>{" "}
              {race.raceName}
            </p>
            <p>
              <span className="font-semibold">Fecha:</span> {race.date}
            </p>
            <p>
              <span className="font-semibold">Hora:</span>{" "}
              {race.time || "No disponible"}
            </p>
            <p>
              <span className="font-semibold">Round:</span> {race.round}
            </p>
            <p>
              <span className="font-semibold">Temporada:</span>{" "}
              {season === "current" ? "Actual" : season}
            </p>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Información del circuito
          </h3>

          <div className="space-y-3 text-slate-700">
            <p>
              <span className="font-semibold">Circuito:</span>{" "}
              {race.Circuit.circuitName}
            </p>
            <p>
              <span className="font-semibold">Circuit ID:</span>{" "}
              {race.Circuit.circuitId}
            </p>
            <p>
              <span className="font-semibold">Ciudad:</span>{" "}
              {race.Circuit.Location.locality}
            </p>
            <p>
              <span className="font-semibold">País:</span>{" "}
              {race.Circuit.Location.country}
            </p>
            <p>
              <span className="font-semibold">Latitud:</span>{" "}
              {race.Circuit.Location.lat}
            </p>
            <p>
              <span className="font-semibold">Longitud:</span>{" "}
              {race.Circuit.Location.long}
            </p>
          </div>
        </article>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-5 text-2xl font-bold text-slate-900">🏆 Podio</h3>

        {podium.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {podium.map((driver, index) => (
              <div
                key={driver.position}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="mb-2 text-lg font-bold text-red-600">
                  #{index + 1}
                </p>

                <Link
                  to={`/drivers/${driver.Driver.driverId}?season=${season}`}
                  className="text-lg font-bold text-slate-900 transition hover:text-red-600"
                >
                  {driver.Driver.givenName} {driver.Driver.familyName}
                </Link>

                <p className="text-sm text-slate-600">
                  {driver.Constructor.name}
                </p>

                <p className="mt-2 text-sm text-slate-700">
                  Puntos: {driver.points}
                </p>

                <p className="text-sm text-slate-700">
                  Tiempo: {driver.Time?.time || "N/A"}
                </p>

                <p className="text-sm text-slate-700">
                  Estado: {driver.status}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No hay resultados disponibles.</p>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="text-lg font-bold text-slate-900">
            Resultados de la carrera
          </h3>
        </div>

        {results.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                    Pos
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                    Piloto
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                    Constructor
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                    Tiempo / Estado
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                    Puntos
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {results.map((result) => (
                  <tr key={result.position} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <span className="inline-flex rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-700">
                        #{result.position}
                      </span>
                    </td>

                    <td className="px-4 py-3 font-semibold text-slate-900">
                      <Link
                        to={`/drivers/${result.Driver.driverId}?season=${season}`}
                        className="transition hover:text-red-600"
                      >
                        {result.Driver.givenName} {result.Driver.familyName}
                      </Link>
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {result.Constructor.name}
                    </td>

                    <td className="px-4 py-3 text-slate-700">
                      {result.Time?.time || result.status}
                    </td>

                    <td className="px-4 py-3 font-medium text-slate-800">
                      {result.points}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-5 text-slate-600">
            No hay resultados disponibles para esta carrera.
          </div>
        )}
      </div>
    </section>
  );
}

export default RaceDetail;
