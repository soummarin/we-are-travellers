import { describe, expect, it } from "vitest";
import { changeQuantity, totalCents } from "@/lib/cart";
describe("demo cart", () => {
  it("combines the same guide into one quantity", () => {
    expect(changeQuantity([{ productId: "p1", quantity: 1 }], "p1", 2)).toEqual([{ productId: "p1", quantity: 2 }]);
  });
  it("removes a guide at zero", () => {
    expect(changeQuantity([{ productId: "p1", quantity: 2 }], "p1", 0)).toEqual([]);
  });
  it("rejects invalid quantities", () => {
    for (const quantity of [-1, 1.5, NaN, 100]) expect(changeQuantity([], "p1", quantity)).toEqual([]);
  });
  it("totals prices in cents without floating point drift", () => {
    expect(totalCents([{ productId: "p1", quantity: 3 }], [{ id: "p1", price: 27.5 }])).toBe(8250);
  });
});