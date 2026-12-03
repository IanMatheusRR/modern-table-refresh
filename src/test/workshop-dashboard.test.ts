import { describe, expect, it } from "vitest";
import { OPEN_ORDERS, ORDERS_BY_DEADLINE, share } from "@/data/workshop-dashboard";

describe("share", () => {
  it("returns the whole-number percentage of the total", () => {
    expect(share(6, 100)).toBe(6);
    expect(share(1, 3)).toBe(33);
  });

  it("returns 0 when there is no total", () => {
    expect(share(5, 0)).toBe(0);
  });

  it("deadline groups add up to the open orders", () => {
    expect(ORDERS_BY_DEADLINE.reduce((sum, item) => sum + item.value, 0)).toBe(OPEN_ORDERS);
  });
});
