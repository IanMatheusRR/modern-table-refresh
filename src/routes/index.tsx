import { createFileRoute } from "@tanstack/react-router";
import { MaintenanceDashboard } from "@/components/MaintenanceDashboard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Visão operacional — Ordens de serviço e frota" },
      {
        name: "description",
        content:
          "Acompanhe ordens de serviço abertas, prazos, atrasos e veículos da filial em uma visão operacional.",
      },
      { property: "og:title", content: "Visão operacional — Ordens de serviço e frota" },
      {
        property: "og:description",
        content:
          "Acompanhe ordens de serviço abertas, prazos, atrasos e veículos da filial em uma visão operacional.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <MaintenanceDashboard />;
}
