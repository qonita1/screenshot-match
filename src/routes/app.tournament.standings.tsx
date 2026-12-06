import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/tournament/standings")({
  head: () => pageHead("Klasemen & Bagan", "Klasemen grup dan bagan turnamen."),
  component: () => <ModulePlaceholder meta={{ title: "Klasemen & Bagan", description: "Klasemen grup dan bagan turnamen.", planned: ["Klasemen grup", "Bagan pertandingan"] }} />,
});
