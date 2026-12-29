import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { containsDuplicate } from "./solution.js";

describe("002 — Contains Duplicate", () => {
  it("returns true when a duplicate exists", () => {
    assert.equal(containsDuplicate([1, 2, 3, 1]), true);
  });

  it("returns false when all elements are distinct", () => {
    assert.equal(containsDuplicate([1, 2, 3, 4]), false);
  });

  it("handles arrays with multiple repeated values", () => {
    assert.equal(containsDuplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2]), true);
  });

  it("handles negative numbers and zero", () => {
    assert.equal(containsDuplicate([-1, 0, 1, -1]), true);
    assert.equal(containsDuplicate([-5, -1, 0, 5]), false);
    assert.equal(containsDuplicate([-0, 0]), true);
  });

  it("handles boundary cases such as empty, single-element, and two-element arrays", () => {
    assert.equal(containsDuplicate([]), false);
    assert.equal(containsDuplicate([42]), false);
    assert.equal(containsDuplicate([7, 7]), true);
    assert.equal(containsDuplicate([7, 8]), false);
  });
});
