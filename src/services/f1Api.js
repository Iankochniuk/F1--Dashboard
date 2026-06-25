const BASE_URL = "https://api.jolpi.ca/ergast/f1";

async function fetchData(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error("Error al obtener datos de la API");
  }

  return response.json();
}

export async function getDriverStandings(season = "current") {
  const data = await fetchData(`/${season}/driverStandings.json`);
  return data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings || [];
}

export async function getConstructorStandings(season = "current") {
  const data = await fetchData(`/${season}/constructorStandings.json`);
  return (
    data.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings || []
  );
}

export async function getSchedule(season = "current") {
  const data = await fetchData(`/${season}.json`);
  return data.MRData.RaceTable.Races || [];
}

export async function getRaceByRound(season = "current", round) {
  const data = await fetchData(`/${season}/${round}.json`);
  return data.MRData.RaceTable.Races[0] || null;
}

export async function getRaceResults(season = "current", round) {
  const data = await fetchData(`/${season}/${round}/results.json`);
  return data.MRData.RaceTable.Races[0]?.Results || [];
}

export async function getDriverDetail(season = "current", driverId) {
  const standings = await getDriverStandings(season);

  const driver = standings.find((item) => item.Driver.driverId === driverId);

  return driver || null;
}

export async function getConstructorDetail(season = "current", constructorId) {
  const standings = await getConstructorStandings(season);

  const constructor = standings.find(
    (item) => item.Constructor.constructorId === constructorId,
  );

  return constructor || null;
}

export async function getDriversByConstructor(
  season = "current",
  constructorId,
) {
  const standings = await getDriverStandings(season);

  return standings.filter((item) =>
    item.Constructors?.some(
      (constructor) => constructor.constructorId === constructorId,
    ),
  );
}
