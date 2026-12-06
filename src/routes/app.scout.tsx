import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/scout")({
  head: () => pageHead("Pemandu Bakat", "Profil pemain dengan izin scouting dari wali."),
  component: () => <ModulePlaceholder meta={{ title: "Pemandu Bakat", description: "Profil pemain dengan izin scouting dari wali.", planned: ["Pencarian profil pemain", "Filter pemain"] }} />,
});
