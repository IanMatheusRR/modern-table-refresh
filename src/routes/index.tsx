import { createFileRoute } from "@tanstack/react-router";
import { FleetPerformanceDashboard } from "@/components/FleetPerformanceDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Desempenho da frota — Quilometragem e rodagem" },
      {
        name: "description",
        content:
          "Indicadores de quilometragem da frota, rodagem por mês e dia e composição por veículo.",
      },
      { property: "og:title", content: "Desempenho da frota — Quilometragem e rodagem" },
      {
        property: "og:description",
        content:
          "Indicadores de quilometragem da frota, rodagem por mês e dia e composição por veículo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <FleetPerformanceDashboard />;
}
