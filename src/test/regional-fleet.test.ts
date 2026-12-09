import { describe, expect, it } from "vitest";
import { nextRegion, REGIONS, SOUTHEAST_LOCATIONS } from "@/data/regional-fleet";
describe("regional fleet navigation", () => {
  it("cycles through all five Brazilian regions and returns to the start", () => {
    expect(REGIONS.map((r) => r.name)).toEqual([
      "Norte",
      "Sul",
      "Sudeste",
      "Centro-Oeste",
      "Nordeste",
    ]);
    expect(nextRegion(4)).toBe(0);
    expect(nextRegion(0, -1)).toBe(4);
  });
  it("keeps the 118 vehicles shown in the Southeast reference", () => {
    expect(SOUTHEAST_LOCATIONS.reduce((sum, l) => sum + l.count, 0)).toBe(118);
  });
});
