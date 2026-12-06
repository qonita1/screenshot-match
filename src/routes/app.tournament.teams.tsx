import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/tournament/teams")({
  head: () => pageHead("Pendaftaran Tim", "Tim peserta dan status verifikasi pendaftaran."),
  component: () => <ModulePlaceholder meta={{ title: "Pendaftaran Tim", description: "Tim peserta dan status verifikasi pendaftaran.", planned: ["Daftar pendaftaran", "Verifikasi tim"] }} />,
});
