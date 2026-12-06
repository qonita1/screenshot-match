import { describe, expect, it } from "vitest";

import { filterContext } from "@/features/agent/services/agent-service";
import { Route as OnboardingRoute } from "@/routes/onboarding";
import { Route as OtpRoute } from "@/routes/verify-otp";
import { mockPlatformApi } from "@/services/mock/mock-platform-api";
import { players } from "@/services/mock/mock-data";

describe("Optional values", () => {
  it("omits invalid or missing search values", () => {
    const onboarding = OnboardingRoute.options.validateSearch;
    const otp = OtpRoute.options.validateSearch;
    if (typeof onboarding !== "function" || typeof otp !== "function") {
      throw new Error("Expected function search validators");
    }
    expect(onboarding({})).toEqual({});
    expect(onboarding({ role: "unknown" })).toEqual({});
    expect(onboarding({ role: "coach" })).toEqual({ role: "coach" });
    expect(otp({})).toEqual({});
    expect(otp({ purpose: "unknown" })).toEqual({});
    expect(otp({ purpose: "reset" })).toEqual({ purpose: "reset" });
  });

  it("returns a concrete empty agent context when context is absent", () => {
    expect(filterContext("platform-support-assistant", undefined)).toEqual({});
  });

  it("omits missing organization and team from a player passport", async () => {
    const player = players[0];
    if (!player) throw new Error("Missing player fixture");
    const organizationId = player.currentOrganizationId;
    const teamId = player.currentTeamId;
    delete player.currentOrganizationId;
    delete player.currentTeamId;
    try {
      const passport = await mockPlatformApi.getPlayerPassport(player.id);
      expect(Object.hasOwn(passport, "organization")).toBe(false);
      expect(Object.hasOwn(passport, "team")).toBe(false);
    } finally {
      if (organizationId !== undefined) player.currentOrganizationId = organizationId;
      if (teamId !== undefined) player.currentTeamId = teamId;
    }
  });
});