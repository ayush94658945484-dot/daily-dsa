import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { twoSum } from "./solution.js";

describe("001 — Two Sum", () => {
  it("finds a pair in a standard positive array", () => {
    assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  });

  it("handles pairs that are not at the beginning", () => {
    assert.deepEqual(twoSum([3, 2, 4], 6), [1, 2]);
  });

  it("handles duplicate values correctly without reusing the same index", () => {
    assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
  });

  it("handles negative numbers and zero", () => {
    assert.deepEqual(twoSum([-3, 4, 3, 90], 0), [0, 2]);
  });

  it("returns an empty array when no solution exists or input is too short", () => {
    assert.deepEqual(twoSum([1, 2, 3], 10), []);
    assert.deepEqual(twoSum([5], 5), []);
    assert.deepEqual(twoSum([], 0), []);
  });
});
