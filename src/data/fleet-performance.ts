export const FLEET_MONTHS = [
  { month: "Jan", name: "janeiro", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Fev", name: "fevereiro", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Mar", name: "março", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Abr", name: "abril", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Mai", name: "maio", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Jun", name: "junho", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Jul", name: "julho", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Ago", name: "agosto", loaded: 0, empty: 0, unclassified: 0 },
  { month: "Set", name: "setembro", loaded: 353200, empty: 42000, unclassified: 361000 },
  { month: "Out", name: "outubro", loaded: 527281, empty: 31000, unclassified: 226980 },
  { month: "Nov", name: "novembro", loaded: 457000, empty: 38357, unclassified: 440187 },
  { month: "Dez", name: "dezembro", loaded: 0, empty: 0, unclassified: 214800 },
].map((row) => ({ ...row, total: row.loaded + row.empty + row.unclassified }));

export const FLEET_VEHICLES = [
  {
    plate: "SGI9H90",
    model: "S-WAY 480-6X2",
    brand: "IVECO",
    manager: "danilo.faria",
    loaded: 4636,
    empty: 958,
    unclassified: 7024,
    gaps: 0,
  },
  {
    plate: "RBE1F88",
    model: "XF FTS 480 SSC",
    brand: "DAF",
    manager: "gerson.silva",
    loaded: 821,
    empty: 3,
    unclassified: 10596,
    gaps: 2,
  },
  {
    plate: "SFT3C15",
    model: "XF FTS 480 SSC",
    brand: "DAF",
    manager: "gerson.silva",
    loaded: 5244,
    empty: 0,
    unclassified: 5878,
    gaps: 0,
  },
  {
    plate: "SGE3J51",
    model: "XF FTT 530 SSC",
    brand: "DAF",
    manager: "gerson.silva",
    loaded: 1165,
    empty: 0,
    unclassified: 9909,
    gaps: 1,
  },
  {
    plate: "QRM3E61",
    model: "XF105 FTS 460A",
    brand: "DAF",
    manager: "gerson.silva",
    loaded: 839,
    empty: 234,
    unclassified: 9960,
    gaps: 0,
  },
  {
    plate: "TOE3H93",
    model: "XF FTS 480 SSC",
    brand: "DAF",
    manager: "antonio.victoria",
    loaded: 5980,
    empty: 416,
    unclassified: 4592,
    gaps: 0,
  },
  {
    plate: "QRJ3F10",
    model: "XF105 FTT 510A",
    brand: "DAF",
    manager: "gerson.silva",
    loaded: 1300,
    empty: 0,
    unclassified: 9060,
    gaps: 0,
  },
].map((row) => ({ ...row, total: row.loaded + row.empty + row.unclassified }));

// Demonstration readings only; no connection to the fleet's live telemetry.
export function demoReadings(monthIndex: number) {
  const month = FLEET_MONTHS[monthIndex];
  if (!month || month.total === 0) return [];
  const days = new Date(2026, monthIndex + 1, 0).getDate();
  const weights = Array.from({ length: days }, (_, day) => 0.7 + ((day * 7 + 3) % 13) / 20);
  const sum = weights.reduce((a, b) => a + b, 0);
  let loadedLeft = month.loaded;
  let emptyLeft = month.empty;
  let otherLeft = month.unclassified;
  return weights.map((weight, i) => {
    const last = i === days - 1;
    const loaded = last ? loadedLeft : Math.round((month.loaded * weight) / sum);
    const empty = last ? emptyLeft : Math.round((month.empty * weight) / sum);
    const unclassified = last ? otherLeft : Math.round((month.unclassified * weight) / sum);
    loadedLeft -= loaded;
    emptyLeft -= empty;
    otherLeft -= unclassified;
    return {
      label: String(i + 1).padStart(2, "0"),
      loaded,
      empty,
      unclassified,
      total: loaded + empty + unclassified,
      vehicles: 120 + ((i * 7) % 43),
    };
  });
}
