import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/coach")({
  head: () => pageHead("Dashboard Pelatih", "Sesi latihan, kehadiran, dan catatan perkembangan pemain."),
  component: () => <ModulePlaceholder meta={{ title: "Dashboard Pelatih", description: "Sesi latihan, kehadiran, dan catatan perkembangan pemain.", planned: ["Sesi latihan", "Catatan perkembangan"] }} />,
});
