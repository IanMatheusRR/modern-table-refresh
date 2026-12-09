export const REGION_SECONDS = 15;
export const REGIONS = [
  { name: "Norte", states: ["AC", "AP", "AM", "PA", "RO", "RR", "TO"] },
  { name: "Sul", states: ["PR", "RS", "SC"] },
  { name: "Sudeste", states: ["ES", "MG", "RJ", "SP"] },
  { name: "Centro-Oeste", states: ["DF", "GO", "MT", "MS"] },
  { name: "Nordeste", states: ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"] },
] as const;
export const SOUTHEAST_LOCATIONS = [
  { name: "Vitória", state: "ES", count: 89, coordinates: [-40.31, -20.32] as [number, number] },
  {
    name: "Rio de Janeiro",
    state: "RJ",
    count: 22,
    coordinates: [-43.2, -22.9] as [number, number],
  },
  {
    name: "Governador Valadares",
    state: "MG",
    count: 3,
    coordinates: [-41.94, -18.85] as [number, number],
  },
  {
    name: "Belo Horizonte",
    state: "MG",
    count: 2,
    coordinates: [-43.94, -19.92] as [number, number],
  },
  { name: "São Paulo", state: "SP", count: 2, coordinates: [-46.63, -23.55] as [number, number] },
];
export function nextRegion(index: number, direction = 1) {
  return (index + direction + REGIONS.length) % REGIONS.length;
}
