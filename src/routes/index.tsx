import { createFileRoute } from "@tanstack/react-router";
import { RegionalFleetWallboard } from "@/components/RegionalFleetWallboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dellmar — Visão regional da frota" },
      {
        name: "description",
        content:
          "Mapa regional da frota com indicadores operacionais e alternância entre as regiões do Brasil.",
      },
      { property: "og:title", content: "Dellmar — Visão regional da frota" },
      {
        property: "og:description",
        content:
          "Mapa regional da frota com indicadores operacionais e alternância entre as regiões do Brasil.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <RegionalFleetWallboard />;
}
