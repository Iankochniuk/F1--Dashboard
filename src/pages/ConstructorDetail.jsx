import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import {
  getConstructorDetail,
  getDriversByConstructor,
} from "../services/f1Api";

function ConstructorDetail() {
  const { constructorId } = useParams();
  const [searchParams] = useSearchParams();
  const season = searchParams.get("season") || "current";

  const [constructorData, setConstructorData] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadConstructor = async () => {
      try {
        setLoading(true);
        setError("");

        const [constructorDetail, constructorDrivers] = await Promise.all([
          getConstructorDetail(season, constructorId),
          getDriversByConstructor(season, constructorId),
        ]);

        setConstructorData(constructorDetail);
        setDrivers(constructorDrivers);
      } catch {
        setError("No se pudo cargar el detalle de la escudería.");
      } finally {
        setLoading(false);
      }
    };

    loadConstructor();
  }, [season, constructorId]);

  if (loading) {
    return (
      <p className="text-center text-lg text-slate-700">
        Cargando detalle de la escudería...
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
          to={`/constructors?season=${season}`}
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          ← Volver a constructores
        </Link>
      </div>
    );
  }

  if (!constructorData) {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm">
          No se encontró la escudería.
        </div>

        <Link
          to={`/constructors?season=${season}`}
          className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          ← Volver a constructores
        </Link>
      </div>
    );
  }

  const { Constructor, points, wins, position } = constructorData;

  return (
    <section className="space-y-6">
      <Link
        to={`/constructors?season=${season}`}
        className="inline-flex rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        ← Volver a constructores
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-red-600">
          Temporada {season === "current" ? "actual" : season}
        </p>

        <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
          {Constructor.name}
        </h2>

        <p className="mt-2 text-slate-600">
          Perfil de la escudería y su rendimiento en la temporada seleccionada.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-xl font-bold text-slate-900">
            Información del constructor
          </h3>

          <div className="space-y-3 text-slate-700">
            <p>
              <span className="font-semibold">Nombre:</span> {Constructor.name}
            </p>
            <p>
              <span className="font-semibold">Nacionalidad:</span>{" "}
              {Constructor.nationality}
            </p>
            <p>
              <span className="font-semibold">Constructor ID:</span>{" "}
              {Constructor.constructorId}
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
              <span className="font-semibold">Puntos:</span> {points}
            </p>
            <p>
              <span className="font-semibold">Victorias:</span> {wins}
            </p>
          </div>
        </article>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
          <h3 className="text-lg font-bold text-slate-900">
            Pilotos de esta escudería
          </h3>
        </div>

        {drivers.length > 0 ? (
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
                    Puntos
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-bold uppercase tracking-wide text-slate-700">
                    Victorias
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200">
                {drivers.map((driver) => (
                  <tr
                    key={driver.Driver.driverId}
                    className="hover:bg-slate-50"
                  >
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

                    <td className="px-4 py-3 text-slate-800">
                      {driver.points}
                    </td>
                    <td className="px-4 py-3 text-slate-800">{driver.wins}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-5 text-slate-600">
            No se encontraron pilotos para esta escudería.
          </div>
        )}
      </div>
    </section>
  );
}

export default ConstructorDetail;
