import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import SeasonSelector from "../components/SeasonSelector";
import { getSchedule } from "../services/f1Api";

function Calendar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSeason = searchParams.get("season") || "current";

  const [season, setSeason] = useState(initialSeason);
  const [races, setRaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSearchParams({ season });
  }, [season, setSearchParams]);

  useEffect(() => {
    const loadCalendar = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getSchedule(season);
        setRaces(data);
      } catch {
        setError("No se pudo cargar el calendario.");
      } finally {
        setLoading(false);
      }
    };

    loadCalendar();
  }, [season]);

  if (loading) {
    return (
      <p className="text-center text-lg text-slate-700">
        Cargando calendario...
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
            Calendario de Carreras
          </h2>
          <p className="mt-2 text-slate-600">
            Fechas y circuitos de la temporada{" "}
            {season === "current" ? "actual" : season}.
          </p>
        </div>

        <SeasonSelector season={season} setSeason={setSeason} />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {races.map((race) => {
          const raceDate = new Date(race.date);
          const isPast = season === "current" ? raceDate < new Date() : true;

          return (
            <Link
              key={race.round}
              to={`/calendar/${race.round}?season=${season}`}
              className="block rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-red-600">
                    Round {race.round}
                  </p>
                  <h3 className="text-xl font-bold text-slate-900">
                    {race.raceName}
                  </h3>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isPast
                      ? "bg-slate-200 text-slate-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {isPast ? "Finalizada" : "Próxima"}
                </span>
              </div>

              <div className="space-y-2 text-slate-700">
                <p>
                  <span className="font-semibold">Circuito:</span>{" "}
                  {race.Circuit.circuitName}
                </p>
                <p>
                  <span className="font-semibold">Fecha:</span> {race.date}
                </p>
                <p>
                  <span className="font-semibold">País:</span>{" "}
                  {race.Circuit.Location.country}
                </p>
                <p>
                  <span className="font-semibold">Ciudad:</span>{" "}
                  {race.Circuit.Location.locality}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default Calendar;
