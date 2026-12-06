import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/tournament/schedule")({
  head: () => pageHead("Jadwal & Hasil", "Jadwal pertandingan dan hasil turnamen."),
  component: () => <ModulePlaceholder meta={{ title: "Jadwal & Hasil", description: "Jadwal pertandingan dan hasil turnamen.", planned: ["Jadwal pertandingan", "Hasil laga"] }} />,
});
