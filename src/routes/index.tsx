import { createFileRoute } from "@tanstack/react-router";
import { WorkshopWallboard } from "@/components/WorkshopWallboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Inteligência da oficina — Dashboard de manutenção" },
      {
        name: "description",
        content:
          "Ordens abertas, prazos e criticidade da oficina em um painel para telas grandes.",
      },
      { property: "og:title", content: "Inteligência da oficina — Dashboard de manutenção" },
      {
        property: "og:description",
        content:
          "Ordens abertas, prazos e criticidade da oficina em um painel para telas grandes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <WorkshopWallboard />;
}
