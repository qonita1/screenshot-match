import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/tournament/")({
  head: () => pageHead("Dashboard Turnamen", "Ringkasan pendaftaran, jadwal, dan hasil turnamen."),
  component: () => <ModulePlaceholder meta={{ title: "Dashboard Turnamen", description: "Ringkasan pendaftaran, jadwal, dan hasil turnamen.", planned: ["Ringkasan turnamen", "Aktivitas terbaru"] }} />,
});
