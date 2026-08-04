import { describe, expect, it } from "vitest";
import { merge } from "./merge.js";

describe("merge", () => {
  it("merges three collections in ascending order", () => {
    const result = merge(
      [10, 6, 2],
      [1, 7],
      [0, 4, 8],
    );

    expect(result).toEqual([0, 1, 2, 4, 6, 7, 8, 10]);
  });

  it("keeps duplicate values", () => {
    const result = merge([5, 3, 1], [1, 3, 5], [1, 2, 5]);

    expect(result).toEqual([1, 1, 1, 2, 3, 3, 5, 5, 5]);
  });

  it("handles an empty collection", () => {
    const result = merge([], [1, 3], [2, 4]);

    expect(result).toEqual([1, 2, 3, 4]);
  });

  it("returns an empty array when all collections are empty", () => {
    const result = merge([], [], []);

    expect(result).toEqual([]);
  });
});