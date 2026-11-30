import { describe, expect, it } from "vitest";

import { missingFields, parseParcelIntent } from "@/lib/doorready/parser";

describe("DoorReady parcel parsing", () => {
  it("keeps the flat number separate from the COD amount", () => {
    expect(parseParcelIntent("B-1204 Amazon COD ₹899")).toEqual({
      flat: "B-1204",
      courier: "Amazon",
      paymentType: "cod",
      amount: 899,
    });
  });

  it("requires a COD amount but not an amount for prepaid parcels", () => {
    expect(
      missingFields({ flat: "B-1204", courier: "Amazon", paymentType: "cod", amount: null }),
    ).toEqual(["amount"]);
    expect(
      missingFields({ flat: "B-1204", courier: "Amazon", paymentType: "prepaid", amount: null }),
    ).toEqual([]);
  });
});