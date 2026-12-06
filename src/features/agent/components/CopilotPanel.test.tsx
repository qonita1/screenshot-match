import { StrictMode } from "react";
import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CopilotPanel } from "./CopilotPanel";

vi.mock("../hooks/useCopilot", () => ({
  useCopilot: () => ({ messages: [], pending: false, send: vi.fn(), clear: vi.fn(), isLive: false }),
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("CopilotPanel effect cleanup", () => {
  it("does not register a wrapped scrolling result as a cleanup function", () => {
    // Browser instrumentation may wrap this normally-void DOM method.
    const scrollIntoView = vi.fn(() => Promise.resolve());
    const original = Object.getOwnPropertyDescriptor(Element.prototype, "scrollIntoView");
    Object.defineProperty(Element.prototype, "scrollIntoView", { configurable: true, value: scrollIntoView });

    try {
      const view = render(
        <StrictMode>
          <CopilotPanel role="parent" pathname="/app/parent" />
        </StrictMode>,
      );
      expect(scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });
      view.rerender(
        <StrictMode>
          <CopilotPanel role="player" pathname="/app/player" />
        </StrictMode>,
      );
      expect(() => view.unmount()).not.toThrow();
    } finally {
      if (original) Object.defineProperty(Element.prototype, "scrollIntoView", original);
      else Reflect.deleteProperty(Element.prototype, "scrollIntoView");
    }
  });
});