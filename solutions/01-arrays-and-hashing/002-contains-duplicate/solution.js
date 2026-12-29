/**
 * Problem: 002 — Contains Duplicate
 * Topic: Arrays & Hashing
 * Difficulty: Easy
 *
 * Summary:
 *   Given an integer array `nums`, return `true` if any value appears at least
 *   twice in the array, and return `false` if every element is distinct.
 *
 * Approach (Hash Set with Early Exit):
 *   Maintain a `Set` of numbers seen so far as we iterate through `nums`.
 *   If the current number is already in `seen`, we have found a duplicate and
 *   return `true` immediately. Otherwise, insert it into `seen` and continue.
 *   If the loop finishes without finding a match, return `false`.
 *
 * Complexity:
 *   - Time:  O(n) — each element is checked and inserted in O(1) average time.
 *   - Space: O(n) — stores up to n distinct elements in the Set.
 */

/**
 * @param {number[]} nums
 * @returns {boolean}
 */
export function containsDuplicate(nums) {
  if (!Array.isArray(nums) || nums.length < 2) {
    return false;
  }

  /** @type {Set<number>} */
  const seen = new Set();

  for (const num of nums) {
    if (seen.has(num)) {
      return true;
    }

    seen.add(num);
  }

  return false;
}
