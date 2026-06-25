import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { getDriverDetail } from "../services/f1Api";

function DriverDetail() {
  const { driverId } = useParams();
  const [searchParams] = useSearchParams();
  const season = searchParams.get("season") || "current";

  const [driverData, setDriverData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDriver = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDriverDetail(season, driverId);
        setDriverData(data);
      } catch {
        setError("No se pudo cargar el detalle del piloto.");
      } finally {
        setLoading(false);
      }
    };

    loadDriver();
  }, [season, driverId]);

  if (loading) {
    return (
      <p className="text-center text-lg text-slate-700">
        Cargando detalle del piloto...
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
          to={`/drivers?season=${season}`}
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          ← Volver a pilotos
        </Link>
      </div>
    );
  }

  if (!driverData) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm">
          No se encontró el piloto.
        </div>

        <Link
          to={`/drivers?season=${season}`}
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          ← Volver a pilotos
        </Link>
      </div>
    );
  }

  const { Driver, Constructors, points, wins, position } = driverData;
  const team = Constructors?.[0]?.name || "N/A";

  return (
    <section className="space-y-6">
      <Link
        to={`/drivers?season=${season}`}
        className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        ← Volver a pilotos
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-red-600">
          Temporada {season === "current" ? "actual" : season}
        </p>

        <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
          {Driver.givenName} {Driver.familyName}
        </h2>

        <p className="mt-2 text-slate-600">
          Perfil del piloto y rendimiento en la temporada seleccionada.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Información personal
          </h3>

          <div className="space-y-3 text-slate-700">
            <p>
              <span className="font-semibold">Nombre:</span> {Driver.givenName}{" "}
              {Driver.familyName}
            </p>
            <p>
              <span className="font-semibold">Código:</span>{" "}
              {Driver.code || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Nacionalidad:</span>{" "}
              {Driver.nationality}
            </p>
            <p>
              <span className="font-semibold">Fecha de nacimiento:</span>{" "}
              {Driver.dateOfBirth}
            </p>
            <p>
              <span className="font-semibold">Driver ID:</span>{" "}
              {Driver.driverId}
            </p>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Rendimiento en temporada
          </h3>

          <div className="space-y-3 text-slate-700">
            <p>
              <span className="font-semibold">Posición:</span> #{position}
            </p>
            <p>
              <span className="font-semibold">Equipo:</span> {team}
            </p>
            <p>
              <span className="font-semibold">Puntos:</span> {points}
            </p>
            <p>
              <span className="font-semibold">Victorias:</span> {wins}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}

export default DriverDetail;
