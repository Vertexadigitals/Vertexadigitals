// Approximate coordinates (degrees) for places shown on the globe visuals.
export type Place = { label: string; lat: number; lon: number };

const COORDS: Record<string, [number, number]> = {
  "New York": [40.71, -74.01],
  "Los Angeles": [34.05, -118.24],
  "San Francisco": [37.77, -122.42],
  Chicago: [41.88, -87.63],
  Austin: [30.27, -97.74],
  London: [51.51, -0.13],
  Manchester: [53.48, -2.24],
  Edinburgh: [55.95, -3.19],
  Berlin: [52.52, 13.4],
  Amsterdam: [52.37, 4.9],
  Dublin: [53.35, -6.26],
  Sydney: [-33.87, 151.21],
  Melbourne: [-37.81, 144.96],
  Udaipur: [24.59, 73.71],
};

/** Places with known coordinates, in the given order (unknown names are skipped). */
export function placesFor(names: string[]): Place[] {
  return names
    .filter((name) => name in COORDS)
    .map((name) => ({ label: name, lat: COORDS[name][0], lon: COORDS[name][1] }));
}
