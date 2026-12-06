import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/ssb/")({
  head: () => pageHead("Dashboard SSB / Klub", "Ringkasan organisasi, pemain, tim, latihan, dan keuangan."),
  component: () => <ModulePlaceholder meta={{ title: "Dashboard SSB / Klub", description: "Ringkasan organisasi, pemain, tim, latihan, dan keuangan.", planned: ["Ringkasan organisasi", "Aktivitas terbaru"] }} />,
});
