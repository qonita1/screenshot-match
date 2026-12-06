import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/ssb/training")({
  head: () => pageHead("Latihan SSB", "Jadwal dan sesi latihan organisasi."),
  component: () => <ModulePlaceholder meta={{ title: "Latihan SSB", description: "Jadwal dan sesi latihan organisasi.", planned: ["Jadwal latihan", "Rincian sesi"] }} />,
});
