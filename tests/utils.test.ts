import { describe, expect, it } from "vitest";

const validAmount = (value: string) => Number.isFinite(Number(value)) && Number(value) > 0;

describe("expense input validation", () => {
  it("accepts positive numeric amounts", () => {
    expect(validAmount("12.50")).toBe(true);
  });
  it("rejects zero, negative and non-numeric amounts", () => {
    expect(validAmount("0")).toBe(false);
    expect(validAmount("-5")).toBe(false);
    expect(validAmount("abc")).toBe(false);
  });
});
