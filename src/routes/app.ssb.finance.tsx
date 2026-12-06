import { createFileRoute } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/ssb/finance")({
  head: () => pageHead("Keuangan SSB", "Tagihan dan status pembayaran pemain."),
  component: () => <ModulePlaceholder meta={{ title: "Keuangan SSB", description: "Tagihan dan status pembayaran pemain.", planned: ["Daftar tagihan", "Rekap pembayaran"] }} />,
});
