/**
 * Problem: 001 — Two Sum
 * Topic: Arrays & Hashing
 * Difficulty: Easy
 *
 * Summary:
 *   Given an array of integers `nums` and an integer `target`, return the
 *   indices of the two distinct elements that add up to `target`.
 *   Returns an empty array if no valid pair exists.
 *
 * Approach (Single-Pass Hash Map):
 *   As we iterate through `nums`, compute `complement = target - nums[i]`.
 *   If `complement` is already in our map of previously seen values to indices,
 *   we immediately return `[seen.get(complement), i]`.
 *   Otherwise, store `nums[i] -> i` and continue.
 *
 * Complexity:
 *   - Time:  O(n) — each element is visited and hashed at most once.
 *   - Space: O(n) — stores up to n seen elements in the Map.
 */

/**
 * @param {number[]} nums
 * @param {number} target
 * @returns {number[]}
 */
export function twoSum(nums, target) {
  if (!Array.isArray(nums) || nums.length < 2) {
    return [];
  }

  /** @type {Map<number, number>} */
  const seen = new Map();

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i];
    const complement = target - value;

    if (seen.has(complement)) {
      return [seen.get(complement), i];
    }

    seen.set(value, i);
  }

  return [];
}
