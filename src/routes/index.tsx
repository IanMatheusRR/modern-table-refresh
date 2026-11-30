import { createFileRoute } from "@tanstack/react-router";
import { PerformanceIndexDashboard } from "@/components/PerformanceIndexDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Índice de Desempenho — Inteligência da Manutenção" },
      {
        name: "description",
        content:
          "Produtividade da oficina, tempo de encerramento e disponibilidade diária da frota em uma visão única.",
      },
      { property: "og:title", content: "Índice de Desempenho — Inteligência da Manutenção" },
      {
        property: "og:description",
        content:
          "Produtividade da oficina, tempo de encerramento e disponibilidade diária da frota em uma visão única.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <PerformanceIndexDashboard />;
}
