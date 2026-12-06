import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/ssb/teams")({
  head: () => pageHead("Tim SSB", "Tim, kategori usia, dan penugasan pelatih."),
  component: () => <ModulePlaceholder meta={{ title: "Tim SSB", description: "Tim, kategori usia, dan penugasan pelatih.", planned: ["Daftar tim", "Anggota tim"] }} />,
});
