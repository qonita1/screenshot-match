import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { NAV } from "@/shared/constants/navigation";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  for (const [role, items] of Object.entries(NAV)) {
    for (const item of items) {
      const path = "params" in item ? item.to.replace("$section", item.params.section) : item.to;
      it(`matches the ${role} destination ${path}`, () => {
        const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
        const matches = router.matchRoutes(path);
        expect(matches.at(-1)?.pathname.replace(/\/$/, "")).toBe(path);
        expect(matches.at(-1)?.routeId).not.toBe("/app");
      });
    }
  }
});
