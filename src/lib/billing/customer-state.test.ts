import { describe, expect, it } from "vitest";
import {
  getActiveBenefitIds,
  hasActiveSubscription,
  isEntitledToBenefit,
  type CustomerStateLike,
} from "./customer-state";

const customerState = {
  id: "cus_123",
  active_subscriptions: [
    {
      id: "sub_123",
      status: "active",
      product_id: "prod_123",
    },
  ],
  granted_benefits: [
    {
      id: "grant_123",
      benefit_id: "benefit_analytics",
      benefit_type: "custom",
      granted_at: "2026-05-02T00:00:00Z",
    },
  ],
} satisfies CustomerStateLike;

describe("billing customer state helpers", () => {
  it("detects active subscriptions", () => {
    expect(hasActiveSubscription(customerState)).toBe(true);
    expect(hasActiveSubscription({ active_subscriptions: [] })).toBe(false);
  });

  it("returns active benefit ids", () => {
    expect(getActiveBenefitIds(customerState)).toEqual(["benefit_analytics"]);
  });

  it("checks entitlement to a specific benefit", () => {
    expect(isEntitledToBenefit(customerState, "benefit_analytics")).toBe(true);
    expect(isEntitledToBenefit(customerState, "benefit_exports")).toBe(false);
  });
});
