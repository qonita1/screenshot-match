import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/ssb/players")({
  head: () => pageHead("Pemain SSB", "Daftar pemain dan Football ID yang terhubung dengan organisasi."),
  component: () => <ModulePlaceholder meta={{ title: "Pemain SSB", description: "Daftar pemain dan Football ID yang terhubung dengan organisasi.", planned: ["Daftar pemain", "Pendaftaran pemain"] }} />,
});
