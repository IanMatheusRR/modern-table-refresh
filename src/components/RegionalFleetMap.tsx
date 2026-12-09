import { useMemo } from "react";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import geography from "@/data/brazil-states.json";
import { REGIONS, SOUTHEAST_LOCATIONS } from "@/data/regional-fleet";

const brazil = geography as FeatureCollection;
export function RegionalFleetMap({ index }: { index: number }) {
  const region = REGIONS[index] ?? REGIONS[2];
  const { projection, path, overview } = useMemo(() => {
    const selected: FeatureCollection = {
      type: "FeatureCollection",
      features: brazil.features.filter((f) =>
        region.states.some((s) => s === f.properties?.["sigla"]),
      ),
    };
    const projection = geoMercator().fitExtent(
      [
        [150, 80],
        [860, 565],
      ],
      selected,
    );
    return {
      projection,
      path: geoPath(projection),
      overview: geoPath(
        geoMercator().fitExtent(
          [
            [20, 20],
            [155, 155],
          ],
          brazil,
        ),
      ),
    };
  }, [region]);
  return (
    <svg
      viewBox="0 0 1000 650"
      className="regional-map h-full w-full"
      role="img"
      aria-label={`Mapa dos estados da região ${region.name}`}
    >
      <defs>
        <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" className="map-grid" fill="none" />
        </pattern>
      </defs>
      <rect width="1000" height="650" fill="url(#map-grid)" />
      <g className="map-geography" key={region.name}>
        {brazil.features.map((f) => (
          <path
            key={String(f.properties?.["sigla"])}
            d={path(f) ?? ""}
            className={
              region.states.some((s) => s === f.properties?.["sigla"])
                ? "map-state map-state-active"
                : "map-state"
            }
          />
        ))}
        {brazil.features
          .filter((f) => region.states.some((s) => s === f.properties?.["sigla"]))
          .map((f) => {
            const [x, y] = path.centroid(f);
            return (
              <text
                key={String(f.properties?.["sigla"])}
                x={x}
                y={y}
                className="map-state-label"
                textAnchor="middle"
              >
                {String(f.properties?.["sigla"])}
              </text>
            );
          })}
        {index === 2 &&
          SOUTHEAST_LOCATIONS.map((location, i) => {
            const point = projection(location.coordinates);
            if (!point) return null;
            const [x, y] = point;
            const left = i === 3 || i === 4;
            return (
              <g key={location.name} transform={`translate(${x},${y})`}>
                <circle r="12" className="map-pin-halo" />
                <circle r="5" className="map-pin" />
                <path d={`M ${left ? -12 : 12} 0 h ${left ? -20 : 20}`} className="map-leader" />
                <g transform={`translate(${left ? -170 : 32},-25)`}>
                  <rect width="138" height="50" rx="6" className="map-marker" />
                  <text x="12" y="23" className="map-count">
                    {location.count}
                    <tspan dx="7" className="map-unit">
                      veículos
                    </tspan>
                  </text>
                  <text x="12" y="40" className="map-city">
                    {location.name === "Governador Valadares" ? "Gov. Valadares" : location.name}
                  </text>
                </g>
              </g>
            );
          })}
      </g>
      <g transform="translate(24,455)">
        <rect width="175" height="175" rx="8" className="map-overview-bg" />
        {brazil.features.map((f) => (
          <path
            key={String(f.properties?.["sigla"])}
            d={overview(f) ?? ""}
            className={
              region.states.some((s) => s === f.properties?.["sigla"])
                ? "map-mini-active"
                : "map-mini"
            }
          />
        ))}
      </g>
      <text x="218" y="610" className="map-caption">
        BRASIL / {region.name.toLocaleUpperCase("pt-BR")}
      </text>
    </svg>
  );
}
