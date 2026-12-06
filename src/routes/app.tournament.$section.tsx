import { createFileRoute, notFound } from "@tanstack/react-router";

import { ModulePlaceholder } from "@/components/dashboard/ModulePlaceholder";
import { TOURNAMENT_SECTIONS } from "@/shared/constants/navigation";
import { pageHead } from "@/shared/utils/seo";

export const Route = createFileRoute("/app/tournament/$section")({
  loader: ({ params }) => {
    const meta = TOURNAMENT_SECTIONS[params.section];
    if (!meta) throw notFound();
    return meta;
  },
  head: ({ loaderData }) => loaderData
    ? pageHead(loaderData.title, loaderData.description)
    : { ...pageHead("Modul tidak tersedia", "Modul yang diminta tidak ditemukan."), meta: [...pageHead("Modul tidak tersedia", "Modul yang diminta tidak ditemukan.").meta, { name: "robots", content: "noindex" }] },
  component: SectionPage,
});

function SectionPage() {
  const meta = Route.useLoaderData();
  return <ModulePlaceholder meta={meta} />;
}
