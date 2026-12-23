import { describe, expect, it } from "vitest";
import { trailingSignFirst } from "./chargeInput.ts";

describe("trailingSignFirst", () => {
  it("moves a sign behind the number to the front", () => {
    expect(trailingSignFirst("2+")).toBe("+2");
    expect(trailingSignFirst(" 1 − ")).toBe("−1");
    expect(trailingSignFirst("3-")).toBe("-3");
  });
  it("leaves other input alone", () => {
    for (const text of ["+2", "−2", "1,5", "12 g", "2+3"]) expect(trailingSignFirst(text)).toBe(text);
  });
});
