# DSA Tracker | Complete Problem Roadmap

A self-contained roadmap organized by data structure, pattern priority, and difficulty. Examples are locally authored illustrations, not official platform samples.

## At a glance

| Data structures | Patterns | Problem entries | Entries with sample input/output |
|---:|---:|---:|---:|
| 21 | 179 | 1719 | 1719 |

## How to use this roadmap

- Work through data structures and patterns from top to bottom.
- Within each pattern, problems are ordered by difficulty: Easy, Medium, then Hard.
- Every listed problem includes a paraphrased problem description and a locally authored illustrative input/output example.

## 1. Array

_246 problem entries_

### Traversal & Basics

**Priority:** Must  
**Core technique:** Traversal & Basics

1. **Running Sum of 1d Array**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `[1, 3, 6, 10]`

   **Problem:** Given an integer array, return a new array where each position contains the sum of all input values up to that position.

   **Key note:** The running total at index i includes nums[i]. A single left-to-right pass is sufficient.

   **Constraints:** 1 <= nums.length <= 1000; -10^6 <= nums[i] <= 10^6

   **Complexity:** time O(n); space O(n) output

2. **Find Pivot Index**  
   _Easy_

   **Input**

   `nums = [1, 7, 3, 6, 5, 6]`

   **Output**

   `3`

   **Problem:** Find the leftmost index where the sum of values strictly to its left equals the sum strictly to its right. Return -1 if no such index exists.

   **Key note:** The pivot value is excluded from both side sums. Track the left sum and derive the right sum from the total.

   **Constraints:** 1 <= nums.length <= 10^4; -1000 <= nums[i] <= 1000

   **Complexity:** time O(n); space O(1)

3. **Best Time to Buy and Sell Stock**  
   _Easy_

   **Input**

   `prices = [7, 1, 5, 3, 6, 4]`

   **Output**

   `5`

   **Problem:** Given daily stock prices, choose one day to buy and a later day to sell. Return the maximum profit, or zero if no positive profit is possible.

   **Key note:** The buy day must come before the sell day. Maintain the lowest price seen so far.

   **Constraints:** 1 <= prices.length <= 10^5; 0 <= prices[i] <= 10^4

   **Complexity:** time O(n); space O(1)

4. **Rotate Array**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 4, 5, 6, 7], k = 3`

   **Output**

   `[5, 6, 7, 1, 2, 3, 4]`

   **Problem:** Rotate the array to the right by k positions.

   **Key note:** Values shifted past the end wrap around to the beginning.

5. **Find Numbers with Even Number of Digits**  
   _Medium_

   **Input**

   `nums = [12, 345, 2, 6, 7896]`

   **Output**

   `2`

   **Problem:** Count how many values in the array contain an even number of decimal digits.

6. **Check If N and Its Double Exist**  
   _Medium_

   **Input**

   `arr = [10, 2, 5, 3]`

   **Output**

   `true`

   **Problem:** Determine whether the array contains two distinct positions where one value is twice the other.

7. **Can Make Arithmetic Progression From Sequence**  
   _Medium_

   **Input**

   `arr = [3, 5, 1]`

   **Output**

   `true`

   **Problem:** Determine whether the values can be rearranged to form an arithmetic progression.

8. **Array With Elements Not Equal to Average of Neighbors**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 4, 5]`

   **Output**

   `[1, 3, 2, 5, 4]`

   **Problem:** Rearrange the values so no interior value equals the average of its two adjacent values.

9. **Find the Original Array of Prefix Xor**  
   _Medium_

   **Input**

   `pref = [5, 2, 0, 3, 1]`

   **Output**

   `[5, 7, 2, 3, 2]`

   **Problem:** Recover the original array from its prefix-XOR values.

10. **Find the Highest Altitude**  
   _Medium_

   **Input**

   `gain = [-5, 1, 5, 0, -7]`

   **Output**

   `1`

   **Problem:** Starting at altitude zero, return the highest altitude reached after applying each change.

11. **Maximum Number of Integers to Choose From a Range I**  
   _Medium_

   **Input**

   `banned = [1, 6, 5], n = 5, maxSum = 6`

   **Output**

   `2`

   **Problem:** Choose the greatest number of distinct positive integers at most n, avoiding banned values and keeping their sum within maxSum.

12. **Find the Distinct Difference Array**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 4, 5]`

   **Output**

   `[-3, -1, 1, 3, 5]`

   **Problem:** For each index, subtract the number of distinct values to its right from the number of distinct values to its left.

---

### Two Pointers

**Priority:** Must  
**Core technique:** Two Pointers

1. **Move Zeroes**  
   _Easy_

   **Input**

   `nums = [0, 1, 0, 3, 12]`

   **Output**

   `[1, 3, 12, 0, 0]`

   **Problem:** Move every zero in the array to the end while preserving the relative order of the non-zero values. Modify the array in place.

   **Key note:** Keep the relative order of non-zero values. The required operation is in-place.

   **Constraints:** 1 <= nums.length <= 10^4; -2^31 <= nums[i] <= 2^31 - 1

   **Complexity:** time O(n); space O(1)

2. **Apply Operations to an Array**  
   _Easy_

   **Input**

   `nums = [1, 2, 2, 1, 1, 0]`

   **Output**

   `[1, 4, 2, 0, 0, 0]`

   **Problem:** Combine equal adjacent nonzero values using the problem's left-to-right operation, then move all zeros to the end.

3. **Distribute Elements Into Two Arrays I**  
   _Easy_

   **Input**

   `nums = [2, 1, 3]`

   **Output**

   `[2, 3, 1]`

   **Problem:** Place the first value in the first result array and the second in the second, then append each later value to the array whose last value is greater; concatenate both arrays.

4. **Duplicate Zeros**  
   _Easy_

   **Input**

   `arr = [1, 0, 2, 3, 0, 4, 5, 0]`

   **Output**

   `[1, 0, 0, 2, 3, 0, 0, 4]`

   **Problem:** Duplicate each zero in place, shifting the remaining values left as needed so the array keeps its original length.

5. **Faulty Sensor**  
   _Easy_

   **Input**

   `sensor1 = [1, 2, 3, 4], sensor2 = [1, 2, 3, 4]`

   **Output**

   `"Fail"`

   **Problem:** Compare the two sensor sequences and report which sensor lost a reading, or return Fail when the readings do not reveal which one is faulty.

6. **Find All K-Distant Indices in an Array**  
   _Easy_

   **Input**

   `nums = [3, 4, 9, 1, 3, 9, 5], key = 9, k = 1`

   **Output**

   `[1, 2, 3, 4, 5, 6]`

   **Problem:** Return the sorted indices whose distance from at least one index containing key is at most k.

7. **Find Indices With Index and Value Difference I**  
   _Easy_

   **Input**

   `nums = [5, 1, 4, 1], indexDifference = 2, valueDifference = 4`

   **Output**

   `[0, 3]`

   **Problem:** Return a pair of indices whose distance is at least indexDifference and whose values differ by at least valueDifference; return [-1, -1] if none exists.

8. **Find the Array Concatenation Value**  
   _Easy_

   **Input**

   `nums = [7, 52, 2, 4]`

   **Output**

   `596`

   **Problem:** Repeatedly concatenate the first and last remaining values as decimal strings, add the resulting numbers, and add the middle value once if one remains.

9. **Two Sum II**  
   _Medium_

   **Input**

   `numbers = [2, 7, 11, 15], target = 9`

   **Output**

   `[1, 2]`

   **Problem:** Given a sorted, 1-indexed array and a target, return the 1-based positions of the two values whose sum equals the target. Exactly one answer exists.

   **Key note:** Use 1-based answer indices. The input array must not be modified.

   **Constraints:** 2 <= numbers.length <= 3 * 10^4; -1000 <= numbers[i] <= 1000; numbers is sorted in non-decreasing order

   **Complexity:** time O(n); space O(1)

10. **3Sum**  
   _Medium_

   **Input**

   `nums = [-1, 0, 1, 2, -1, -4]`

   **Output**

   `[[-1, -1, 2], [-1, 0, 1]]`

   **Problem:** Return all unique triplets of distinct array positions whose values sum to zero. The result must not contain duplicate triplets.

   **Key note:** Triplet order does not matter. Sort first, then skip repeated values to avoid duplicate triplets.

   **Constraints:** 3 <= nums.length <= 3000; -10^5 <= nums[i] <= 10^5

   **Complexity:** time O(n^2); space O(1) auxiliary, excluding output

11. **Container With Most Water**  
   _Medium_

   **Input**

   `height = [1, 8, 6, 2, 5, 4, 8, 3, 7]`

   **Output**

   `49`

   **Problem:** Each array value is a vertical line height at its index. Choose two lines that, together with the x-axis, hold the greatest possible amount of water.

   **Key note:** Area is width multiplied by the shorter boundary height. Move the pointer at the shorter boundary.

   **Constraints:** 2 <= height.length <= 10^5; 0 <= height[i] <= 10^4

   **Complexity:** time O(n); space O(1)

12. **4Sum**  
   _Medium_

   **Input**

   `nums = [1, 0, -1, 0, -2, 2], target = 0`

   **Output**

   `[[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]]`

   **Problem:** Return all unique quadruplets of distinct array positions whose values sum to target.

13. **3Sum Closest**  
   _Medium_

   **Input**

   `nums = [-1, 2, 1, -4], target = 1`

   **Output**

   `2`

   **Problem:** Find the sum of three values whose distance from target is smallest.

14. **Remove Duplicates from Sorted Array II**  
   _Medium_

   **Input**

   `nums = [1, 1, 1, 2, 2, 3]`

   **Output**

   `length = 5, nums prefix = [1, 1, 2, 2, 3]`

   **Problem:** Modify the sorted array in place so each distinct value appears at most twice, and return the new valid-prefix length.

15. **Boats to Save People**  
   _Medium_

   **Input**

   `people = [3, 2, 2, 1], limit = 3`

   **Output**

   `3`

   **Problem:** Find the fewest boats needed when each boat carries at most two people and cannot exceed the weight limit.

16. **Minimum Size Subarray Sum**  
   _Medium_

   **Input**

   `target = 7, nums = [2, 3, 1, 2, 4, 3]`

   **Output**

   `2`

   **Problem:** Find the shortest non-empty contiguous subarray whose sum is at least target; return its length, or 0 if none exists.

17. **Valid Triangle Number**  
   _Medium_

   **Input**

   `nums = [2, 2, 3, 4]`

   **Output**

   `3`

   **Problem:** Count index triplets that can form a triangle with positive side lengths.

18. **Sort Array By Parity II**  
   _Medium_

   **Input**

   `nums = [4, 2, 5, 7]`

   **Output**

   `[4, 5, 2, 7]`

   **Problem:** Rearrange the array so values at even indices are even and values at odd indices are odd.

19. **Minimum Length of String After Operations**  
   _Medium_

   **Input**

   `s = "abaacbcbb"`

   **Output**

   `5`

   **Problem:** For each character that appears at least three times, remove two matching occurrences from opposite sides of a retained occurrence; return the minimum possible final length.

20. **Trapping Rain Water**  
   _Hard_

   **Input**

   `height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]`

   **Output**

   `6`

   **Problem:** Given bar heights, calculate the total water that can be trapped after raining.

---

### Sliding Window

**Priority:** Must  
**Core technique:** Sliding Window

1. **Maximum Average Subarray I**  
   _Easy_

   **Input**

   `nums = [1, 12, -5, -6, 50, 3], k = 4`

   **Output**

   `12.75`

   **Problem:** For an integer array and a window length k, find the contiguous subarray of exactly k elements with the largest average.

   **Key note:** Maximizing the average is equivalent to maximizing the window sum because k is fixed. Divide the maximum sum by k for the final result.

   **Constraints:** 1 <= k <= nums.length <= 10^5; -10^4 <= nums[i] <= 10^4

   **Complexity:** time O(n); space O(1)

2. **Alternating Groups I**  
   _Easy_

   **Input**

   `colors = [0, 1, 0, 1, 0], k = 3`

   **Output**

   `3`

   **Problem:** Count circular contiguous groups of length k in which every neighboring pair has different colors.

3. **Defuse the Bomb**  
   _Easy_

   **Input**

   `code = [5, 7, 1, 4], k = 3`

   **Output**

   `[12, 10, 16, 13]`

   **Problem:** Replace each value with the sum of the next k circular values; negative k selects preceding values and zero produces zeros.

4. **Diet Plan Performance**  
   _Easy_

   **Input**

   `calories = [1, 2, 3, 4, 5], k = 1, lower = 3, upper = 3`

   **Output**

   `0`

   **Problem:** Score each length-k window by adding one when its sum exceeds upper, subtracting one when below lower, and adding zero otherwise.

5. **Minimum Size Subarray Sum**  
   _Medium_

   **Input**

   `target = 7, nums = [2, 3, 1, 2, 4, 3]`

   **Output**

   `2`

   **Problem:** Given positive integers and a target, return the smallest length of a contiguous subarray whose sum is at least the target. Return zero if none exists.

   **Key note:** Positive values make the sliding-window sum monotonic as boundaries move. Shrink the left side while the target remains satisfied.

   **Constraints:** 1 <= target <= 10^9; 1 <= nums.length <= 10^5; 1 <= nums[i] <= 10^4

   **Complexity:** time O(n); space O(1)

6. **Max Consecutive Ones III**  
   _Medium_

   **Input**

   `nums = [1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], k = 2`

   **Output**

   `6`

   **Problem:** Return the longest subarray of ones obtainable by flipping at most k zeros.

7. **Fruit Into Baskets**  
   _Medium_

   **Input**

   `fruits = [1, 2, 1]`

   **Output**

   `3`

   **Problem:** Find the longest contiguous section containing at most two distinct fruit types.

8. **Number of Sub-arrays of Size K and Average**  
   _Medium_

   **Input**

   `arr = [2, 2, 2, 2, 5, 5, 5, 8], k = 3, threshold = 4`

   **Output**

   `3`

   **Problem:** Count length-k subarrays whose average is at least threshold.

9. **Maximum Number of Vowels in a Substring of Given Length**  
   _Medium_

   **Input**

   `s = "abciiidef", k = 3`

   **Output**

   `3`

   **Problem:** Return the largest number of vowels in any substring of length k.

10. **Longest Subarray of 1's After Deleting One Element**  
   _Medium_

   **Input**

   `nums = [1, 1, 0, 1]`

   **Output**

   `3`

   **Problem:** Delete exactly one element and return the longest remaining contiguous run of ones.

11. **Minimum Operations to Reduce X to Zero**  
   _Medium_

   **Input**

   `nums = [1, 1, 4, 2, 3], x = 5`

   **Output**

   `2`

   **Problem:** Remove values from either end until their sum is x; return the minimum number removed, or -1 if impossible.

12. **Maximum Sum of Distinct Subarrays With Length K**  
   _Medium_

   **Input**

   `nums = [1, 5, 4, 2, 9, 9, 9], k = 3`

   **Output**

   `15`

   **Problem:** Find the largest sum among length-k subarrays whose values are all distinct; return zero if no such subarray exists.

13. **Count Subarrays Where Max Element Appears at Least K Times**  
   _Medium_

   **Input**

   `nums = [1, 3, 2, 3, 3], k = 2`

   **Output**

   `6`

   **Problem:** Count subarrays in which the maximum value of the whole array appears at least k times.

14. **Maximum Erasure Value**  
   _Hard_

   **Input**

   `nums = [4, 2, 4, 5, 6]`

   **Output**

   `17`

   **Problem:** Choose a contiguous subarray with all distinct values and maximize the sum of its elements.

---

### Prefix Sum

**Priority:** Must  
**Core technique:** Prefix Sum

1. **Range Sum Query Immutable**  
   _Easy_

   **Input**

   `nums = [-2, 0, 3, -5, 2, -1], queries = [[0, 2], [2, 5], [0, 5]]`

   **Output**

   `[1, -1, -3]`

   **Problem:** For each inclusive index range, return the sum of the corresponding values in the immutable array.

2. **Ant on the Boundary**  
   _Easy_

   **Input**

   `nums = [2, 3, -5]`

   **Output**

   `1`

   **Problem:** Starting at coordinate zero, follow each signed step and count how many steps leave the ant back at coordinate zero.

3. **Find the Pivot Integer**  
   _Easy_

   **Input**

   `n = 8`

   **Output**

   `6`

   **Problem:** Find an integer x such that the sum from 1 through x equals the sum from x through n; return -1 if no such x exists.

4. **Product of Array Except Self**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `[24, 12, 8, 6]`

   **Problem:** Return an output array where each position is the product of every input value except the value at that same position. Do not use division.

   **Key note:** Build prefix products, then multiply by suffix products. The output array does not count as auxiliary space.

   **Constraints:** 2 <= nums.length <= 10^5; -30 <= nums[i] <= 30; The product of any prefix or suffix fits in a 32-bit integer.

   **Complexity:** time O(n); space O(1) auxiliary, excluding output

5. **Subarray Sum Equals K**  
   _Medium_

   **Input**

   `nums = [1, 1, 1], k = 2`

   **Output**

   `2`

   **Problem:** Count contiguous subarrays whose elements sum to k.

6. **Contiguous Array**  
   _Medium_

   **Input**

   `nums = [0, 1, 0]`

   **Output**

   `2`

   **Problem:** Find the maximum length of a contiguous subarray containing an equal number of zeroes and ones.

7. **Find the Highest Altitude**  
   _Medium_

   **Input**

   `gain = [-5, 1, 5, 0, -7]`

   **Output**

   `1`

   **Problem:** Starting at altitude zero, apply each consecutive altitude change and return the highest altitude reached.

8. **Range Sum of Sorted Subarray Sums**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 4], n = 4, left = 1, right = 5`

   **Output**

   `13`

   **Problem:** Sort the sums of all non-empty contiguous subarrays and return the sum from rank left through rank right, modulo 1,000,000,007.

9. **Find the Middle Index in Array**  
   _Medium_

   **Input**

   `nums = [2, 3, -1, 8, 4]`

   **Output**

   `3`

   **Problem:** Return an index whose elements strictly to the left sum to the elements strictly to the right, or -1 if none exists.

10. **Maximum Points You Can Obtain from Cards**  
   _Medium_

   **Input**

   `cardPoints = [1, 2, 3, 4, 5, 6, 1], k = 3`

   **Output**

   `12`

   **Problem:** Take exactly k cards from either end and maximize the sum of their points.

11. **Subarray Sums Divisible by K**  
   _Medium_

   **Input**

   `nums = [4, 5, 0, -2, -3, 1], k = 5`

   **Output**

   `7`

   **Problem:** Count contiguous subarrays whose sum is divisible by k.

12. **Range Sum Query - Immutable**  
   _Medium_

   **Input**

   `nums = [-2, 0, 3, -5, 2, -1], queries = [[0, 2], [2, 5], [0, 5]]`

   **Output**

   `[1, -1, -3]`

   **Problem:** Return the sum for each requested inclusive range of indices in the fixed array.

13. **Maximum Size Subarray Sum Equals k**  
   _Medium_

   **Input**

   `nums = [1, -1, 5, -2, 3], k = 3`

   **Output**

   `4`

   **Problem:** Find the greatest length of a contiguous subarray whose elements sum to k.

---

### Binary Search

**Priority:** Must  
**Core technique:** Binary Search

1. **Binary Search**  
   _Easy_

   **Input**

   `nums = [-1, 0, 3, 5, 9, 12], target = 9`

   **Output**

   `4`

   **Problem:** Given a sorted array of distinct integers and a target, return its index if present; otherwise return -1.

   **Key note:** Maintain a search interval and discard half after each comparison. Use a midpoint calculation that avoids integer overflow in fixed-width languages.

   **Constraints:** 1 <= nums.length <= 10^4; -10^4 < nums[i], target < 10^4; All values in nums are distinct and nums is sorted ascending.

   **Complexity:** time O(log n); space O(1)

2. **Search in Rotated Sorted Array**  
   _Medium_

   **Input**

   `nums = [4, 5, 6, 7, 0, 1, 2], target = 0`

   **Output**

   `4`

   **Problem:** Search for target in a sorted array rotated at an unknown pivot and return its index, or -1 if absent.

3. **Find Minimum in Rotated Sorted Array**  
   _Medium_

   **Input**

   `nums = [3, 4, 5, 1, 2]`

   **Output**

   `1`

   **Problem:** Return the minimum value in a rotated ascending array with distinct values.

4. **Find First and Last Position**  
   _Medium_

   **Input**

   `nums = [5, 7, 7, 8, 8, 10], target = 8`

   **Output**

   `[3, 4]`

   **Problem:** Return the first and last indices of target in a sorted array, or [-1, -1] when it is absent.

5. **Find K Closest Elements**  
   _Medium_

   **Input**

   `arr = [1, 2, 3, 4, 5], k = 4, x = 3`

   **Output**

   `[1, 2, 3, 4]`

   **Problem:** Return the k values closest to x in ascending order, preferring smaller values when distances tie.

6. **Kth Missing Positive Number**  
   _Medium_

   **Input**

   `arr = [2, 3, 4, 7, 11], k = 5`

   **Output**

   `9`

   **Problem:** Find the kth positive integer missing from the strictly increasing array.

7. **Time Based Key-Value Store**  
   _Medium_

   **Input**

   `operations = ["TimeMap", "set", "get", "get", "set", "get", "get"], arguments = [[], ["foo", "bar", 1], ["foo", 1], ["foo", 3], ["foo", "bar2", 4], ["foo", 4], ["foo", 5]]`

   **Output**

   `[null, null, "bar", "bar", null, "bar2", "bar2"]`

   **Problem:** Support timestamped writes and return the value for a key at the greatest stored timestamp not exceeding each requested time.

8. **Search a 2D Matrix**  
   _Medium_

   **Input**

   `matrix = [[1, 3, 5], [7, 9, 11]], target = 9`

   **Output**

   `true`

   **Problem:** Determine whether target occurs in a matrix whose rows are sorted and whose first value in each row exceeds the last value of the previous row.

---

### Sorting

**Priority:** Must  
**Core technique:** Sorting

1. **Merge Sorted Array**  
   _Easy_

   **Input**

   `nums1 = [1, 2, 3, 0, 0, 0], m = 3, nums2 = [2, 5, 6], n = 3`

   **Output**

   `[1, 2, 2, 3, 5, 6]`

   **Problem:** Merge the two sorted arrays into nums1 in nondecreasing order; nums1 has enough trailing space for nums2.

2. **Meeting Rooms**  
   _Easy_

   **Input**

   `intervals = [[0, 30], [5, 10], [15, 20]]`

   **Output**

   `false`

   **Problem:** Determine whether a person can attend every meeting without any two meeting intervals overlapping.

3. **Array Partition**  
   _Easy_

   **Input**

   `nums = [1, 4, 3, 2]`

   **Output**

   `4`

   **Problem:** Pair the numbers into n pairs to maximize the sum of the smaller number in each pair.

4. **Height Checker**  
   _Easy_

   **Input**

   `heights = [1, 1, 4, 2, 1, 3]`

   **Output**

   `3`

   **Problem:** Count positions where the input height differs from the height at that position after sorting all heights.

5. **Sort Colors**  
   _Medium_

   **Input**

   `nums = [2, 0, 2, 1, 1, 0]`

   **Output**

   `[0, 0, 1, 1, 2, 2]`

   **Problem:** Sort an array containing only 0, 1, and 2 in place without using a library sort.

6. **Largest Number**  
   _Medium_

   **Input**

   `nums = [3, 30, 34, 5, 9]`

   **Output**

   `"9534330"`

   **Problem:** Arrange non-negative integers so their concatenation forms the largest possible number.

7. **Wiggle Sort**  
   _Medium_

   **Input**

   `nums = [3, 5, 2, 1, 6, 4]`

   **Output**

   `[3, 5, 1, 6, 2, 4]`

   **Problem:** Reorder the values in place so adjacent elements alternate between less-than-or-equal and greater-than-or-equal relationships.

8. **Wiggle Sort II**  
   _Medium_

   **Input**

   `nums = [1, 5, 1, 1, 6, 4]`

   **Output**

   `[1, 6, 1, 5, 1, 4]`

   **Problem:** Rearrange the array so every odd-positioned value is greater than its neighbors and every even-positioned value is smaller.

9. **Sort an Array**  
   _Medium_

   **Input**

   `nums = [5, 2, 3, 1]`

   **Output**

   `[1, 2, 3, 5]`

   **Problem:** Return the input integers sorted in ascending order.

10. **Largest Perimeter Triangle**  
   _Medium_

   **Input**

   `nums = [2, 1, 2]`

   **Output**

   `5`

   **Problem:** Choose three lengths that form a non-degenerate triangle and return their largest possible perimeter, or zero if impossible.

11. **Minimum Number of Moves to Seat Everyone**  
   _Medium_

   **Input**

   `seats = [3, 1, 5], students = [2, 7, 4]`

   **Output**

   `4`

   **Problem:** Pair each student with a seat after sorting both lists, and return the sum of their absolute position differences.

---

### Kadane

**Priority:** Must  
**Core technique:** Kadane

1. **Maximum Subarray**  
   _Easy_

   **Input**

   `nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]`

   **Output**

   `6`

   **Problem:** Find the non-empty contiguous subarray with the greatest possible sum and return that sum.

   **Key note:** At each index, either extend the previous best-ending subarray or start a new one. The subarray must contain at least one element.

   **Constraints:** 1 <= nums.length <= 10^5; -10^4 <= nums[i] <= 10^4

   **Complexity:** time O(n); space O(1)

2. **Maximum Product Subarray**  
   _Medium_

   **Input**

   `nums = [2, 3, -2, 4]`

   **Output**

   `6`

   **Problem:** Find the contiguous subarray with the largest product and return that product.

3. **Maximum Sum Circular Subarray**  
   _Medium_

   **Input**

   `nums = [1, -2, 3, -2]`

   **Output**

   `3`

   **Problem:** Find the maximum sum of a non-empty subarray, allowing the chosen segment to wrap around the end.

4. **Maximum Subarray Sum with One Deletion**  
   _Medium_

   **Input**

   `arr = [1, -2, 0, 3]`

   **Output**

   `4`

   **Problem:** Find the greatest sum of a non-empty contiguous subarray after optionally deleting at most one element.

5. **K-Concatenation Maximum Sum**  
   _Medium_

   **Input**

   `arr = [1, 2], k = 3`

   **Output**

   `9`

   **Problem:** Concatenate arr k times and return the largest non-empty subarray sum modulo 1,000,000,007.

6. **Maximum Absolute Sum of Any Subarray**  
   _Medium_

   **Input**

   `nums = [1, -3, 2, 3, -4]`

   **Output**

   `5`

   **Problem:** Return the largest absolute value of the sum of any non-empty contiguous subarray.

---

### Difference Array

**Priority:** Should  
**Core technique:** Difference Array

1. **Corporate Flight Bookings**  
   _Medium_

   **Input**

   `bookings = [[1, 2, 10], [2, 3, 20], [2, 5, 25]], n = 5`

   **Output**

   `[10, 55, 45, 25, 25]`

   **Problem:** Each booking adds seats to every flight in an inclusive flight-number range; return total booked seats for flights 1 through n.

2. **Car Pooling**  
   _Medium_

   **Input**

   `trips = [[2, 1, 5], [3, 3, 7]], capacity = 4`

   **Output**

   `false`

   **Problem:** Each trip gives passenger count and inclusive start/exclusive end locations; determine whether the vehicle ever exceeds capacity.

3. **Range Addition**  
   _Medium_

   **Input**

   `length = 5, updates = [[1, 3, 2], [2, 4, 3], [0, 2, -2]]`

   **Output**

   `[-2, 0, 3, 5, 3]`

   **Problem:** Start with a zero-filled array and apply each update by adding its value to every index in the inclusive specified range.

4. **The Number of Flowers in Full Bloom**  
   _Medium_

   **Input**

   `flowers = [[1, 10], [3, 3]], people = [3, 3, 2, 11]`

   **Output**

   `[2, 2, 1, 0]`

   **Problem:** For each person's arrival time, count flowers whose inclusive bloom interval contains that time.

5. **My Calendar III**  
   _Hard_

   **Input**

   `bookings = [[10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]`

   **Output**

   `[1, 1, 2, 3, 3, 3]`

   **Problem:** After each booking, report the greatest number of events occurring at the same time.

---

### Cyclic Sort

**Priority:** Should  
**Core technique:** Cyclic Sort

1. **Missing Number**  
   _Easy_

   **Input**

   `nums = [3, 0, 1]`

   **Output**

   `2`

   **Problem:** Given n distinct values from the range 0 through n, return the one value missing from the array.

   **Constraints:** n == nums.length; 1 <= n <= 10^4; 0 <= nums[i] <= n; All values are distinct.

   **Complexity:** time O(n); space O(1)

2. **Find All Numbers Disappeared in an Array**  
   _Easy_

   **Input**

   `nums = [4, 3, 2, 7, 8, 2, 3, 1]`

   **Output**

   `[5, 6]`

   **Problem:** Return all values in the range 1 through n that do not appear in the length-n array.

3. **Find All Duplicates in an Array**  
   _Medium_

   **Input**

   `nums = [4, 3, 2, 7, 8, 2, 3, 1]`

   **Output**

   `[2, 3]`

   **Problem:** Return every value that appears twice in an array of n integers whose values lie from 1 through n.

4. **Find the Duplicate Number**  
   _Medium_

   **Input**

   `nums = [1, 3, 4, 2, 2]`

   **Output**

   `2`

   **Problem:** Find the repeated value in an array of n + 1 integers in the range 1 through n.

5. **Set Mismatch**  
   _Medium_

   **Input**

   `nums = [1, 2, 2, 4]`

   **Output**

   `[2, 3]`

   **Problem:** An array intended to contain 1 through n has one duplicated value and one missing value; return them in that order.

6. **First Missing Positive**  
   _Hard_

   **Input**

   `nums = [3, 4, -1, 1]`

   **Output**

   `2`

   **Problem:** Return the smallest positive integer absent from an unsorted integer array.

---

### Merge Intervals

**Priority:** Should  
**Core technique:** Merge Intervals

1. **Summary Ranges**  
   _Easy_

   **Input**

   `nums = [0, 1, 2, 4, 5, 7]`

   **Output**

   `["0->2", "4->5", "7"]`

   **Problem:** Represent each maximal consecutive run in a sorted unique integer array as a single range string.

2. **Merge Intervals**  
   _Medium_

   **Input**

   `intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]`

   **Output**

   `[[1, 6], [8, 10], [15, 18]]`

   **Problem:** Combine all overlapping intervals and return the resulting disjoint intervals.

3. **Insert Interval**  
   _Medium_

   **Input**

   `intervals = [[1, 3], [6, 9]], newInterval = [2, 5]`

   **Output**

   `[[1, 5], [6, 9]]`

   **Problem:** Insert a new interval into sorted, non-overlapping intervals and merge any overlaps.

4. **Non-overlapping Intervals**  
   _Medium_

   **Input**

   `intervals = [[1, 2], [2, 3], [3, 4], [1, 3]]`

   **Output**

   `1`

   **Problem:** Remove the fewest intervals so that the remaining intervals do not overlap.

5. **Meeting Rooms II**  
   _Medium_

   **Input**

   `intervals = [[0, 30], [5, 10], [15, 20]]`

   **Output**

   `2`

   **Problem:** Return the minimum number of rooms needed to hold all meetings without overlapping bookings sharing a room.

6. **Employee Free Time**  
   _Medium_

   **Input**

   `schedule = [[[1, 2], [5, 6]], [[1, 3]], [[4, 10]]]`

   **Output**

   `[[3, 4]]`

   **Problem:** Find the finite intervals during which every employee is free, given each employee's sorted working intervals.

7. **Minimum Interval to Include Each Query**  
   _Medium_

   **Input**

   `intervals = [[1, 4], [2, 4], [3, 6], [4, 4]], queries = [2, 3, 4, 5]`

   **Output**

   `[3, 3, 1, 4]`

   **Problem:** For each query value, return the length of the shortest interval containing it, or -1 when none does.

8. **Minimum Number of Arrows to Burst Balloons**  
   _Medium_

   **Input**

   `points = [[10, 16], [2, 8], [1, 6], [7, 12]]`

   **Output**

   `2`

   **Problem:** Each interval gives the horizontal span of a balloon; return the fewest vertical arrows needed to intersect every balloon.

---

### Greedy

**Priority:** Should  
**Core technique:** Greedy

1. **Distribute Money to Maximum Children**  
   _Easy_

   **Input**

   `money = 20, children = 3`

   **Output**

   `1`

   **Problem:** Distribute all money in whole units so every child receives at least one, while maximizing children who receive exactly eight.

2. **K Items With the Maximum Sum**  
   _Easy_

   **Input**

   `numOnes = 3, numZeros = 2, numNegOnes = 0, k = 4`

   **Output**

   `3`

   **Problem:** Choose k values from the given counts of 1, 0, and -1 to maximize their total.

3. **Largest Integer With Given Digit Sum**  
   _Easy_

   **Input**

   `num = 3, sum = 20`

   **Output**

   `983`

   **Problem:** Construct the numerically largest num-digit nonnegative integer whose digits add up to sum, or return an empty string if impossible.

4. **Jump Game**  
   _Medium_

   **Input**

   `nums = [2, 3, 1, 1, 4]`

   **Output**

   `true`

   **Problem:** Determine whether repeated jumps, each no longer than the value at the current index, can reach the final index.

5. **Jump Game II**  
   _Medium_

   **Input**

   `nums = [2, 3, 1, 1, 4]`

   **Output**

   `2`

   **Problem:** Return the minimum number of jumps needed to reach the final index; the input guarantees it is reachable.

6. **Gas Station**  
   _Medium_

   **Input**

   `gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]`

   **Output**

   `3`

   **Problem:** Return a starting station index for completing the circular route with a nonnegative fuel balance, or -1 if impossible.

7. **Task Scheduler**  
   _Medium_

   **Input**

   `tasks = ["A", "A", "A", "B", "B", "B"], n = 2`

   **Output**

   `8`

   **Problem:** Schedule unit-time tasks with at least n intervals between identical task types and return the minimum total intervals.

8. **Partition Labels**  
   _Medium_

   **Input**

   `s = "ababcbacadefegdehijhklij"`

   **Output**

   `[9, 7, 8]`

   **Problem:** Split the string into as many parts as possible so each letter appears in at most one part; return the part lengths.

9. **Hand of Straights**  
   _Medium_

   **Input**

   `hand = [1, 2, 3, 6, 2, 3, 4, 7, 8], groupSize = 3`

   **Output**

   `true`

   **Problem:** Determine whether all cards can be divided into equal-sized groups whose values are consecutive.

10. **Maximum Length of Pair Chain**  
   _Medium_

   **Input**

   `pairs = [[1, 2], [2, 3], [3, 4]]`

   **Output**

   `2`

   **Problem:** Choose the longest chain of pairs where each next pair starts strictly after the previous pair ends.

11. **Minimum Number of Arrows to Burst Balloons**  
   _Medium_

   **Input**

   `points = [[10, 16], [2, 8], [1, 6], [7, 12]]`

   **Output**

   `2`

   **Problem:** Find the fewest vertical arrows needed to intersect every balloon interval.

---

### Binary Search on Answer

**Priority:** Advanced  
**Core technique:** Binary Search on Answer

1. **Koko Eating Bananas**  
   _Medium_

   **Input**

   `piles = [3, 6, 7, 11], h = 8`

   **Output**

   `4`

   **Problem:** Find the minimum integer eating speed that lets Koko finish all banana piles within h hours.

2. **Capacity To Ship Packages**  
   _Medium_

   **Input**

   `weights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], days = 5`

   **Output**

   `15`

   **Problem:** Find the least ship capacity that delivers the weights in their given order within the allowed number of days.

3. **Minimum Speed to Arrive on Time**  
   _Medium_

   **Input**

   `dist = [1, 3, 2], hour = 2.7`

   **Output**

   `3`

   **Problem:** Find the smallest positive integer speed that completes all trips by the deadline, rounding each non-final trip up to a whole hour.

4. **Find the Smallest Divisor Given a Threshold**  
   _Medium_

   **Input**

   `nums = [1, 2, 5, 9], threshold = 6`

   **Output**

   `5`

   **Problem:** Choose the smallest positive divisor for which the sum of each value rounded up after division does not exceed the threshold.

5. **Magnetic Force Between Two Balls**  
   _Medium_

   **Input**

   `position = [1, 2, 3, 4, 7], m = 3`

   **Output**

   `3`

   **Problem:** Place m balls in distinct positions to maximize the minimum distance between any pair.

6. **Minimized Maximum of Products Distributed to Any Store**  
   _Medium_

   **Input**

   `n = 6, quantities = [11, 6]`

   **Output**

   `3`

   **Problem:** Distribute each product type among n stores so each store receives one type only, minimizing the largest store quantity.

7. **Maximum Candies Allocated to K Children**  
   _Medium_

   **Input**

   `candies = [5, 8, 6], k = 3`

   **Output**

   `5`

   **Problem:** Split candy piles into equal-sized portions and return the largest portion size that can provide one portion to each of k children.

8. **Minimize Max Distance to Gas Station**  
   _Medium_

   **Input**

   `stations = [0, 10], k = 1`

   **Output**

   `5.00000`

   **Problem:** Add k stations to minimize the largest gap between consecutive stations and return that gap.

9. **Split Array Largest Sum**  
   _Hard_

   **Input**

   `nums = [7, 2, 5, 10, 8], k = 2`

   **Output**

   `18`

   **Problem:** Split the array into k non-empty contiguous parts while minimizing the largest part sum.

10. **Median of Two Sorted Arrays**  
   _Hard_

   **Input**

   `nums1 = [1, 3], nums2 = [2]`

   **Output**

   `2.0`

   **Problem:** Return the median of the two sorted arrays combined without requiring a full merge.

---

### Array Basics

**Priority:** Must  
**Core technique:** Array Basics

1. **Remove Element**  
   _Easy_

   **Input**

   `nums = [3, 2, 2, 3], val = 3`

   **Output**

   `length = 2, nums prefix = [2, 2]`

   **Problem:** Remove every occurrence of val in place and return the length of the remaining valid prefix.

2. **Remove Duplicates from Sorted Array**  
   _Easy_

   **Input**

   `nums = [1, 1, 2]`

   **Output**

   `2 (nums begins [1, 2])`

   **Problem:** Modify the sorted array in place so each distinct value appears once, and return the new length.

3. **Plus One**  
   _Easy_

   **Input**

   `digits = [1, 2, 9]`

   **Output**

   `[1, 3, 0]`

   **Problem:** The array stores a non-negative integer from most significant to least significant digit; add one and return the resulting digits.

   **Constraints:** 1 <= digits.length <= 100; 0 <= digits[i] <= 9; The digit array has no leading zero.

   **Complexity:** time O(n); space O(n) for a possible carry digit

4. **Squares of a Sorted Array**  
   _Easy_

   **Input**

   `nums = [-4, -1, 0, 3, 10]`

   **Output**

   `[0, 1, 9, 16, 100]`

   **Problem:** Square every value in a nondecreasing array and return the squares in nondecreasing order.

5. **Majority Element**  
   _Easy_

   **Input**

   `nums = [3, 2, 3]`

   **Output**

   `3`

   **Problem:** Return the value occurring more than half the time in the array; the problem guarantees that such a value exists.

6. **Degree of an Array**  
   _Easy_

   **Input**

   `nums = [1, 2, 2, 3, 1]`

   **Output**

   `2`

   **Problem:** Return the length of the shortest contiguous subarray having the same value-frequency degree as the whole array.

7. **Third Maximum Number**  
   _Easy_

   **Input**

   `nums = [2, 2, 3, 1]`

   **Output**

   `1`

   **Problem:** Return the third distinct largest value, or the maximum when fewer than three distinct values exist.

8. **Maximum Product of Three Numbers**  
   _Easy_

   **Input**

   `nums = [-1, -2, -3, -4]`

   **Output**

   `-6`

   **Problem:** Choose three values whose product is as large as possible and return that product.

9. **Can Place Flowers**  
   _Easy_

   **Input**

   `flowerbed = [1, 0, 0, 0, 1], n = 1`

   **Output**

   `true`

   **Problem:** Determine whether n new flowers can be planted without placing flowers in adjacent plots.

10. **Non-decreasing Array**  
   _Easy_

   **Input**

   `nums = [4, 2, 3]`

   **Output**

   `true`

   **Problem:** Determine whether at most one element can be changed to make the array non-decreasing.

11. **Summary Ranges**  
   _Easy_

   **Input**

   `nums = [0, 1, 2, 4, 5, 7]`

   **Output**

   `["0->2", "4->5", "7"]`

   **Problem:** Represent each maximal consecutive run of sorted unique integers as a single value or a start-to-end range.

12. **1-bit and 2-bit Characters**  
   _Easy_

   **Input**

   `bits = [1, 0, 0]`

   **Output**

   `true`

   **Problem:** Determine whether the final bit in a valid encoding is a one-bit character rather than part of a two-bit character.

13. **Adjacent Increasing Subarrays Detection I**  
   _Easy_

   **Input**

   `nums = [2, 5, 7, 8, 9, 2, 3, 4, 3], k = 3`

   **Output**

   `true`

   **Problem:** Check whether two adjacent, non-overlapping subarrays of length k are both strictly increasing.

14. **Array Transformation**  
   _Easy_

   **Input**

   `arr = [6, 2, 3, 4]`

   **Output**

   `[6, 3, 3, 4]`

   **Problem:** Repeatedly increase an interior value smaller than both neighbors and decrease one greater than both, applying each round simultaneously until stable.

15. **Build Array from Permutation**  
   _Easy_

   **Input**

   `nums = [0, 2, 1, 5, 3, 4]`

   **Output**

   `[0, 1, 2, 4, 5, 3]`

   **Problem:** Construct an array where each output at index i is nums[nums[i]].

16. **Button with Longest Push Time**  
   _Easy_

   **Input**

   `events = [[1, 2], [2, 5], [3, 9], [4, 15]]`

   **Output**

   `4`

   **Problem:** Return the button whose single push lasted longest, choosing the greatest button identifier if durations tie.

17. **Calculate Amount Paid in Taxes**  
   _Easy_

   **Input**

   `brackets = [[3, 50], [7, 10], [12, 25]], income = 10`

   **Output**

   `2.65`

   **Problem:** Compute tax by applying each progressive rate only to the portion of income within that bracket.

18. **Check If All 1's Are at Least Length K Places Away**  
   _Easy_

   **Input**

   `nums = [1, 0, 0, 1, 0, 1], k = 2`

   **Output**

   `false`

   **Problem:** Check that every pair of consecutive ones is separated by at least k zeros.

19. **Check if Array Is Sorted and Rotated**  
   _Easy_

   **Input**

   `nums = [3, 4, 5, 1, 2]`

   **Output**

   `true`

   **Problem:** Determine whether a non-decreasing array could become the given array after a cyclic rotation.

20. **Compute Alternating Sum**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `-2`

   **Problem:** Add values at even indices and subtract values at odd indices.

21. **Concatenate Array With Reverse**  
   _Easy_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `[1, 2, 3, 3, 2, 1]`

   **Problem:** Return the array followed by its elements in reverse order.

22. **Concatenation of Array**  
   _Easy_

   **Input**

   `nums = [1, 2, 1]`

   **Output**

   `[1, 2, 1, 1, 2, 1]`

   **Problem:** Return an array formed by appending a second copy of nums to itself.

23. **Count Dominant Indices**  
   _Easy_

   **Input**

   `nums = [10, 3, 1]`

   **Output**

   `2`

   **Problem:** Count positions whose value is greater than the sum of all values to their right.

24. **Count Equal and Divisible Pairs in an Array**  
   _Easy_

   **Input**

   `nums = [3, 1, 2, 2, 2, 1, 3], k = 2`

   **Output**

   `4`

   **Problem:** Count index pairs i < j whose values match and whose index product is divisible by k.

25. **Count Good Triplets**  
   _Easy_

   **Input**

   `arr = [3, 0, 1, 1, 9, 7], a = 7, b = 2, c = 3`

   **Output**

   `4`

   **Problem:** Count triples i < j < k satisfying all three specified pairwise difference limits.

26. **Count Hills and Valleys in an Array**  
   _Easy_

   **Input**

   `nums = [2, 4, 1, 1, 6, 5]`

   **Output**

   `3`

   **Problem:** Count local highs and lows after ignoring adjacent equal values.

27. **Count Houses in a Circular Street**  
   _Easy_

   **Input**

   `doorStates = [1, 0, 0, 0]`

   **Output**

   `4`

   **Problem:** Determine the number of houses in the circular street by traversing it and using the door state to recognize a completed loop.

28. **Count Indices With Opposite Parity**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `4`

   **Problem:** Count indices whose value has parity different from the parity of its index.

29. **Count Subarrays of Length Three With a Condition**  
   _Easy_

   **Input**

   `nums = [1, 2, 1, 4, 1]`

   **Output**

   `1`

   **Problem:** Count length-three contiguous subarrays in which the middle value equals the sum of the two endpoint values.

30. **Count Tested Devices After Test Operations**  
   _Easy_

   **Input**

   `batteryPercentages = [1, 1, 2, 1, 3]`

   **Output**

   `3`

   **Problem:** Simulate testing devices in order; after each successful test, reduce the remaining positive battery percentages by one.

31. **Create Target Array in the Given Order**  
   _Easy_

   **Input**

   `nums = [0, 1, 2, 3, 4], index = [0, 1, 2, 2, 1]`

   **Output**

   `[0, 4, 1, 3, 2]`

   **Problem:** Build a target list by inserting each value at its corresponding index in input order.

32. **Decompress Run-Length Encoded List**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `[2, 4, 4, 4]`

   **Problem:** Expand each frequency-value pair into that many copies of its value.

33. **Detect Pattern of Length M Repeated K or More Times**  
   _Easy_

   **Input**

   `arr = [1, 2, 4, 4, 4, 4], m = 1, k = 3`

   **Output**

   `true`

   **Problem:** Check whether some length-m block occurs consecutively at least k times.

34. **Determine the Winner of a Bowling Game**  
   _Easy_

   **Input**

   `player1 = [5, 10, 3, 2], player2 = [6, 5, 7, 3]`

   **Output**

   `1`

   **Problem:** Score both players, doubling a roll when either of that player's previous two rolls was a strike, and return the winner or a tie.

35. **Difference Between Element Sum and Digit Sum of an Array**  
   _Easy_

   **Input**

   `nums = [1, 15, 6, 3]`

   **Output**

   `9`

   **Problem:** Return the absolute difference between the sum of array values and the sum of all their decimal digits.

36. **Distance Between Bus Stops**  
   _Easy_

   **Input**

   `distance = [1, 2, 3, 4], start = 0, destination = 1`

   **Output**

   `1`

   **Problem:** Return the shorter of the two route distances between the given bus stops on a circular route.

37. **Earliest Time to Finish One Task**  
   _Easy_

   **Input**

   `tasks = [[1, 6], [2, 3]]`

   **Output**

   `5`

   **Problem:** Return the earliest completion time among tasks, each represented by its start time and required duration.

38. **Element Appearing More Than 25% In Sorted Array**  
   _Easy_

   **Input**

   `arr = [1, 2, 2, 6, 6, 6, 6, 7, 10]`

   **Output**

   `6`

   **Problem:** Find the value that appears more than one quarter of the time in the sorted array.

39. **Elevator Requests I**  
   _Easy_

   **Input**

   `requests = [3, 1, 5], startFloor = 0`

   **Output**

   `9`

   **Problem:** Starting at the given floor, process requests in order and return the total number of floors traveled.

40. **Even Number of Knight Moves**  
   _Easy_

   **Input**

   `start = [0, 0], target = [3, 3]`

   **Output**

   `true`

   **Problem:** Determine whether a knight can reach the target square from the start in an even number of moves.

41. **Find Closest Number to Zero**  
   _Easy_

   **Input**

   `nums = [-4, -2, 1, 4, 8]`

   **Output**

   `1`

   **Problem:** Return the value closest to zero, preferring the larger value when distances tie.

42. **Find Greatest Common Divisor of Array**  
   _Easy_

   **Input**

   `nums = [2, 5, 6, 9, 10]`

   **Output**

   `1`

   **Problem:** Find the greatest common divisor of the smallest and largest values in the array.

43. **Find if Digit Game Can Be Won**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 10]`

   **Output**

   `true`

   **Problem:** Separate one-digit and multi-digit values and determine whether their digit-sum totals differ.

44. **Find Indices of Stable Mountains**  
   _Easy_

   **Input**

   `height = [1, 2, 3, 4], threshold = 2`

   **Output**

   `[3]`

   **Problem:** Return indices i whose immediately preceding mountain height is strictly greater than the threshold.

45. **Find Minimum Operations to Make All Elements Divisible by Three**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `3`

   **Problem:** Return the minimum number of single-step increments or decrements needed to make every value divisible by three.

46. **Find N Unique Integers Sum up to Zero**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `[-2, -1, 0, 1, 2]`

   **Problem:** Return n distinct integers whose total is zero.

47. **Find Nearest Point That Has the Same X or Y Coordinate**  
   _Easy_

   **Input**

   `x = 3, y = 4, points = [[1, 2], [3, 1], [2, 4], [2, 3]]`

   **Output**

   `1`

   **Problem:** Return the index of the closest point sharing the query's x- or y-coordinate, or -1 if none qualifies.

48. **Find Subarrays With Equal Sum**  
   _Easy_

   **Input**

   `nums = [4, 2, 4]`

   **Output**

   `true`

   **Problem:** Check whether two distinct length-two subarrays have the same sum.

49. **Find the Difference of Two Arrays**  
   _Easy_

   **Input**

   `nums1 = [1, 2, 3], nums2 = [2, 4, 6]`

   **Output**

   `[[1, 3], [4, 6]]`

   **Problem:** Return the distinct values appearing only in the first array and only in the second array.

50. **Find the Integer Added to Array I**  
   _Easy_

   **Input**

   `nums1 = [2, 6, 4], nums2 = [9, 7, 5]`

   **Output**

   `3`

   **Problem:** Find the integer added to every value of the first array to obtain the second array after reordering.

51. **Find the Largest Almost Missing Integer**  
   _Easy_

   **Input**

   `nums = [3, 9, 2, 1, 7], k = 3`

   **Output**

   `7`

   **Problem:** Return the largest value that occurs in exactly one contiguous subarray of length k, or -1 if there is none.

52. **Find The Least Frequent Digit**  
   _Easy_

   **Input**

   `n = 112233`

   **Output**

   `1`

   **Problem:** Return the least frequent decimal digit in n, choosing the smaller digit when frequencies tie.

53. **Find the Losers of the Circular Game**  
   _Easy_

   **Input**

   `n = 5, k = 2`

   **Output**

   `[4, 5]`

   **Problem:** Simulate the circular passing game and return players who never receive the ball.

54. **Find the Maximum Divisibility Score**  
   _Easy_

   **Input**

   `nums = [2, 9, 15, 12], divisors = [5, 3, 7, 2]`

   **Output**

   `2`

   **Problem:** Choose the divisor that divides the most array values, preferring the smallest divisor in a tie.

55. **Find the Number of Good Pairs I**  
   _Easy_

   **Input**

   `nums1 = [1, 3, 4], nums2 = [1, 3, 4], k = 1`

   **Output**

   `5`

   **Problem:** Count pairs of indices whose first-array value is divisible by the second-array value multiplied by k.

56. **Find the Number of Winning Players**  
   _Easy_

   **Input**

   `n = 3, pick = [[0, 0], [1, 0], [1, 0], [2, 1], [2, 1], [2, 0]]`

   **Output**

   `2`

   **Problem:** Count players who picked some color more times than their player number.

57. **Find the Peaks**  
   _Easy_

   **Input**

   `mountain = [2, 4, 4, 6, 7, 3, 2]`

   **Output**

   `[4]`

   **Problem:** Return indices of elements strictly greater than both immediate neighbors.

58. **Find the Sum of Encrypted Integers**  
   _Easy_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `6`

   **Problem:** Replace each number with its largest digit repeated to its original digit count, then sum the replacements.

59. **First Unique Even Element**  
   _Easy_

   **Input**

   `nums = [4, 2, 5, 2, 4, 6]`

   **Output**

   `6`

   **Problem:** Return the first even value appearing exactly once, or -1 when no such value exists.

60. **Form Smallest Number From Two Digit Arrays**  
   _Easy_

   **Input**

   `nums1 = [4, 1, 3], nums2 = [5, 7]`

   **Output**

   `15`

   **Problem:** Form the smallest positive integer having one digit from each array, using a shared digit when possible.

61. **Get Maximum in Generated Array**  
   _Easy_

   **Input**

   `n = 7`

   **Output**

   `3`

   **Problem:** Generate the defined integer sequence through index n and return its largest value.

62. **Keyboard Row**  
   _Easy_

   **Input**

   `words = ["Hello", "Alaska", "Dad", "Peace"]`

   **Output**

   `["Alaska", "Dad"]`

   **Problem:** Return words that can be typed using letters from only one row of a standard QWERTY keyboard.

63. **Kids With the Greatest Number of Candies**  
   _Easy_

   **Input**

   `candies = [2, 3, 5, 1, 3], extraCandies = 3`

   **Output**

   `[true, true, true, false, true]`

   **Problem:** For each child, report whether giving that child all extra candies would make their total at least the current maximum.

64. **Kth Distinct String in an Array**  
   _Easy_

   **Input**

   `arr = ["d", "b", "c", "b", "c", "a"], k = 2`

   **Output**

   `"a"`

   **Problem:** Return the kth string that occurs exactly once, preserving the input order, or an empty string if fewer than k exist.

65. **Remove Duplicates from Sorted Array II**  
   _Medium_

   **Input**

   `nums = [1, 1, 1, 2, 2, 3]`

   **Output**

   `5 (nums begins [1, 1, 2, 2, 3])`

   **Problem:** Modify the sorted array in place so each value occurs at most twice, and return the resulting length.

66. **Shuffle the Array**  
   _Medium_

   **Input**

   `nums = [2, 5, 1, 3, 4, 7], n = 3`

   **Output**

   `[2, 3, 5, 4, 1, 7]`

   **Problem:** Interleave the first n values and the last n values, starting with the first value of each half.

67. **Majority Element II**  
   _Medium_

   **Input**

   `nums = [3, 2, 3]`

   **Output**

   `[3]`

   **Problem:** Return all values that occur more than floor(n / 3) times.

68. **Missing Ranges**  
   _Medium_

   **Input**

   `nums = [0, 1, 3, 50, 75], lower = 0, upper = 99`

   **Output**

   `["2", "4->49", "51->74", "76->99"]`

   **Problem:** List the maximal ranges of values within the inclusive bounds that are absent from the sorted input.

69. **Increasing Triplet Subsequence**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 4, 5]`

   **Output**

   `true`

   **Problem:** Determine whether there are indices i < j < k whose values are strictly increasing.

---

### Counting & Hashing

**Priority:** Must  
**Core technique:** Counting & Hashing

1. **Find All Numbers Disappeared in an Array**  
   _Easy_

   **Input**

   `nums = [4, 3, 2, 7, 8, 2, 3, 1]`

   **Output**

   `[5, 6]`

   **Problem:** Return the values from 1 through n that do not occur in the length-n array.

2. **Longest Harmonious Subsequence**  
   _Easy_

   **Input**

   `nums = [1, 3, 2, 2, 5, 2, 3, 7]`

   **Output**

   `5`

   **Problem:** Find the longest subsequence whose maximum and minimum values differ by exactly one.

3. **Sort Array by Parity**  
   _Easy_

   **Input**

   `nums = [3, 1, 2, 4]`

   **Output**

   `[2, 4, 3, 1]`

   **Problem:** Reorder the array so that all even values precede all odd values.

4. **Relative Sort Array**  
   _Easy_

   **Input**

   `arr1 = [2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], arr2 = [2, 1, 4, 3, 9, 6]`

   **Output**

   `[2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19]`

   **Problem:** Sort values appearing in the second array according to its order, then append remaining values in ascending order.

5. **H-Index**  
   _Medium_

   **Input**

   `citations = [3, 0, 6, 1, 5]`

   **Output**

   `3`

   **Problem:** Compute the largest h such that at least h papers have at least h citations each.

6. **Maximum Gap**  
   _Medium_

   **Input**

   `nums = [3, 6, 9, 1]`

   **Output**

   `3`

   **Problem:** After sorting the values, return the largest difference between consecutive elements.

7. **Count Elements With Maximum Frequency**  
   _Medium_

   **Input**

   `nums = [1, 2, 2, 3, 1, 4]`

   **Output**

   `4`

   **Problem:** Count all array elements whose value has the maximum frequency.

8. **Find the Longest Equal Subarray**  
   _Medium_

   **Input**

   `nums = [1, 3, 2, 3, 1, 3], k = 3`

   **Output**

   `3`

   **Problem:** Find the longest subsequence of equal values obtainable from a contiguous segment after deleting at most k other elements.

9. **Maximum Equal Frequency**  
   _Medium_

   **Input**

   `nums = [2, 2, 1, 1, 5, 3, 3, 5]`

   **Output**

   `7`

   **Problem:** Return the longest prefix from which one element can be removed so all remaining distinct values have equal frequency.

---

### Subarray Problems

**Priority:** Should  
**Core technique:** Subarray Problems

1. **Subarray Product Less Than K**  
   _Medium_

   **Input**

   `nums = [10, 5, 2, 6], k = 100`

   **Output**

   `8`

   **Problem:** Count non-empty contiguous subarrays whose product is strictly less than k.

2. **Shortest Unsorted Continuous Subarray**  
   _Medium_

   **Input**

   `nums = [2, 6, 4, 8, 10, 9, 15]`

   **Output**

   `5`

   **Problem:** Return the length of the shortest continuous segment that must be sorted to make the whole array sorted.

3. **Longest Mountain in Array**  
   _Medium_

   **Input**

   `arr = [2, 1, 4, 7, 3, 2, 5]`

   **Output**

   `5`

   **Problem:** Return the length of the longest contiguous segment that strictly rises to a peak and then strictly falls.

4. **Longest Turbulent Subarray**  
   _Medium_

   **Input**

   `arr = [9, 4, 2, 10, 7, 8, 8, 1, 9]`

   **Output**

   `5`

   **Problem:** Return the longest contiguous segment whose neighboring comparisons alternate between increasing and decreasing.

5. **Maximum Size Subarray Sum Equals k**  
   _Medium_

   **Input**

   `nums = [1, -1, 5, -2, 3], k = 3`

   **Output**

   `4`

   **Problem:** Find the greatest length of a contiguous subarray whose elements sum to k.

6. **Maximum Erasure Value**  
   _Hard_

   **Input**

   `nums = [4, 2, 4, 5, 6]`

   **Output**

   `17`

   **Problem:** Find the maximum sum of a contiguous subarray containing no repeated values.

7. **Shortest Subarray with Sum at Least K**  
   _Hard_

   **Input**

   `nums = [2, -1, 2], k = 3`

   **Output**

   `3`

   **Problem:** Return the shortest non-empty contiguous subarray with sum at least k, or -1 if none exists.

8. **Count of Range Sum**  
   _Hard_

   **Input**

   `nums = [-2, 5, -1], lower = -2, upper = 2`

   **Output**

   `3`

   **Problem:** Count contiguous subarrays whose sums lie within the inclusive range from lower to upper.

---

### Intervals

**Priority:** Should  
**Core technique:** Intervals

1. **Interval List Intersections**  
   _Medium_

   **Input**

   `firstList = [[0, 2], [5, 10], [13, 23], [24, 25]], secondList = [[1, 5], [8, 12], [15, 24], [25, 26]]`

   **Output**

   `[[1, 2], [5, 5], [8, 10], [15, 23], [24, 24], [25, 25]]`

   **Problem:** Return every non-empty intersection between two lists of sorted, pairwise-disjoint closed intervals.

2. **Employee Free Time**  
   _Medium_

   **Input**

   `schedule = [[[1, 2], [5, 6]], [[1, 3]], [[4, 10]]]`

   **Output**

   `[[3, 4]]`

   **Problem:** Find the finite intervals during which every employee is free, given each employee's sorted working intervals.

3. **Minimum Number of Arrows to Burst Balloons**  
   _Medium_

   **Input**

   `points = [[10, 16], [2, 8], [1, 6], [7, 12]]`

   **Output**

   `2`

   **Problem:** Find the fewest vertical arrows needed to intersect every balloon interval.

4. **Remove Covered Intervals**  
   _Medium_

   **Input**

   `intervals = [[1, 4], [3, 6], [2, 8]]`

   **Output**

   `2`

   **Problem:** Remove intervals fully contained in another and return the number that remain.

5. **Meeting Rooms III**  
   _Medium_

   **Input**

   `n = 2, meetings = [[0, 10], [1, 5], [2, 7], [3, 4]]`

   **Output**

   `1`

   **Problem:** Assign meetings in start-time order to the available room with the lowest index, delaying a meeting when needed, and return the most-used room.

6. **Data Stream as Disjoint Intervals**  
   _Medium_

   **Input**

   `values = [1, 3, 7, 2, 6]`

   **Output**

   `[[1, 3], [6, 7]]`

   **Problem:** After adding stream values, return the sorted disjoint intervals representing all values seen so far.

7. **Insert Interval**  
   _Medium_

   **Input**

   `intervals = [[1, 3], [6, 9]], newInterval = [2, 5]`

   **Output**

   `[[1, 5], [6, 9]]`

   **Problem:** Insert a new interval into sorted non-overlapping intervals and merge any overlaps.

8. **Merge Intervals**  
   _Medium_

   **Input**

   `intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]`

   **Output**

   `[[1, 6], [8, 10], [15, 18]]`

   **Problem:** Merge all overlapping intervals and return the resulting disjoint intervals.

---

### Hard Array Problems

**Priority:** Advanced  
**Core technique:** Hard Array Problems

1. **Max Chunks To Make Sorted**  
   _Medium_

   **Input**

   `arr = [4, 3, 2, 1, 0]`

   **Output**

   `1`

   **Problem:** Split the permutation into the greatest number of chunks that can each be sorted independently to produce the sorted full array.

2. **Candy**  
   _Hard_

   **Input**

   `ratings = [1, 0, 2]`

   **Output**

   `5`

   **Problem:** Give each child at least one candy and ensure a higher-rated neighbor gets more, minimizing the total.

3. **Count Number of Teams**  
   _Hard_

   **Input**

   `rating = [2, 5, 3, 4, 1]`

   **Output**

   `3`

   **Problem:** Count triples of indices whose ratings are strictly increasing or strictly decreasing.

4. **Maximum Sum of 3 Non-Overlapping Subarrays**  
   _Hard_

   **Input**

   `nums = [1, 2, 1, 2, 6, 7, 5, 1], k = 2`

   **Output**

   `[0, 3, 5]`

   **Problem:** Return the starting indices of three non-overlapping length-k subarrays with maximum total sum, breaking ties lexicographically.

5. **Find in Mountain Array**  
   _Hard_

   **Input**

   `mountainArr = [1, 2, 3, 4, 5, 3, 1], target = 3`

   **Output**

   `2`

   **Problem:** Find the target in a bitonic array through its restricted accessor and return the smallest matching index, or -1.

6. **Max Value of Equation**  
   _Hard_

   **Input**

   `points = [[1, 3], [2, 0], [5, 10], [6, -10]], k = 1`

   **Output**

   `4`

   **Problem:** Among point pairs with x-coordinate difference at most k, maximize y_i + y_j + |x_i - x_j|.

7. **Count of Smaller Numbers After Self**  
   _Hard_

   **Input**

   `nums = [5, 2, 6, 1]`

   **Output**

   `[2, 1, 1, 0]`

   **Problem:** For every position, count later values strictly smaller than its value.

8. **Maximum Profit in Job Scheduling**  
   _Hard_

   **Input**

   `startTime = [1, 2, 3, 3], endTime = [3, 4, 5, 6], profit = [50, 10, 40, 70]`

   **Output**

   `120`

   **Problem:** Choose a set of non-overlapping jobs to maximize their total profit.

9. **First Missing Positive**  
   _Hard_

   **Input**

   `nums = [3, 4, -1, 1]`

   **Output**

   `2`

   **Problem:** Return the smallest positive integer absent from the unsorted array.

10. **Trapping Rain Water**  
   _Hard_

   **Input**

   `height = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]`

   **Output**

   `6`

   **Problem:** Given nonnegative bar heights, calculate how many units of rainwater can be trapped between them.

---

### Classic Extras

**Priority:** Must  
**Core technique:** Classic Extras

1. **Third Maximum Number**  
   _Easy_

   **Input**

   `nums = [2, 2, 3, 1]`

   **Output**

   `1`

   **Problem:** Return the third distinct largest value, or the maximum when fewer than three distinct values exist.

2. **Maximum Product of Three Numbers**  
   _Easy_

   **Input**

   `nums = [-1, -2, -3, -4]`

   **Output**

   `-6`

   **Problem:** Choose three values whose product is as large as possible and return that product.

3. **Can Place Flowers**  
   _Easy_

   **Input**

   `flowerbed = [1, 0, 0, 0, 1], n = 1`

   **Output**

   `true`

   **Problem:** Determine whether n new flowers can be planted without placing flowers in adjacent plots.

4. **Non-decreasing Array**  
   _Easy_

   **Input**

   `nums = [4, 2, 3]`

   **Output**

   `true`

   **Problem:** Determine whether at most one element can be changed to make the array non-decreasing.

5. **Summary Ranges**  
   _Easy_

   **Input**

   `nums = [0, 1, 2, 4, 5, 7]`

   **Output**

   `["0->2", "4->5", "7"]`

   **Problem:** Represent each maximal consecutive run of sorted unique integers as a single value or a start-to-end range.

6. **Missing Ranges**  
   _Medium_

   **Input**

   `nums = [0, 1, 3, 50, 75], lower = 0, upper = 99`

   **Output**

   `["2", "4->49", "51->74", "76->99"]`

   **Problem:** List the maximal ranges of values within the inclusive bounds that are absent from the sorted input.

7. **Increasing Triplet Subsequence**  
   _Medium_

   **Input**

   `nums = [2, 1, 5, 0, 4, 6]`

   **Output**

   `true`

   **Problem:** Check whether the array contains three values in increasing order at increasing indices.

8. **Find the Highest Altitude**  
   _Medium_

   **Input**

   `gain = [-5, 1, 5, 0, -7]`

   **Output**

   `1`

   **Problem:** Starting at altitude zero, return the greatest altitude reached after applying the consecutive gains.

9. **Maximum Points You Can Obtain from Cards**  
   _Medium_

   **Input**

   `cardPoints = [1, 2, 3, 4, 5, 6, 1], k = 3`

   **Output**

   `12`

   **Problem:** Take exactly k cards from either end of the row to maximize the total points.

---

### Fast & Slow Pointers

**Priority:** Should  
**Core technique:** Fast & Slow Pointers

1. **Find the Duplicate Number**  
   _Medium_

   **Input**

   `nums = [1, 3, 4, 2, 2]`

   **Output**

   `2`

   **Problem:** Find the repeated value in the constrained array without modifying it and using constant extra space.

2. **Circular Array Loop**  
   _Medium_

   **Input**

   `nums = [2, -1, 1, 2, 2]`

   **Output**

   `true`

   **Problem:** Determine whether the circular index jumps contain a cycle of length greater than one moving in a single direction.

---

### Sweep Line

**Priority:** Should  
**Core technique:** Sweep Line

1. **Meeting Rooms II**  
   _Medium_

   **Input**

   `intervals = [[0, 30], [5, 10], [15, 20]]`

   **Output**

   `2`

   **Problem:** Return the minimum number of rooms needed to hold all meetings without overlapping bookings sharing a room.

2. **Car Pooling**  
   _Medium_

   **Input**

   `trips = [[2, 1, 5], [3, 3, 7]], capacity = 4`

   **Output**

   `false`

   **Problem:** Determine whether a vehicle can carry all passengers without exceeding capacity at any point along the route.

3. **The Number of Flowers in Full Bloom**  
   _Medium_

   **Input**

   `flowers = [[1, 10], [3, 3]], people = [3, 3, 2, 11]`

   **Output**

   `[2, 2, 1, 0]`

   **Problem:** For each person's arrival time, count flowers whose inclusive bloom interval contains that time.

4. **My Calendar II**  
   _Medium_

   **Input**

   `bookings = [[10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]`

   **Output**

   `[true, true, true, false, true, true]`

   **Problem:** Accept a booking only if it does not cause any time to be booked three times, returning whether each booking was accepted.

5. **Divide Intervals Into Minimum Number of Groups**  
   _Medium_

   **Input**

   `intervals = [[5, 10], [6, 8], [1, 5], [2, 3], [1, 10]]`

   **Output**

   `3`

   **Problem:** Partition all intervals into the fewest groups so that intervals in a group do not overlap.

6. **The Skyline Problem**  
   _Hard_

   **Input**

   `buildings = [[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]`

   **Output**

   `[[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]`

   **Problem:** Return the critical points describing the visible outline formed by overlapping rectangular buildings.

7. **My Calendar III**  
   _Hard_

   **Input**

   `bookings = [[10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]`

   **Output**

   `[1, 1, 2, 3, 3, 3]`

   **Problem:** After each booking, report the greatest number of events occurring at the same time.

---

## 2. String

_156 problem entries_

### Frequency Counting

**Priority:** Must  
**Core technique:** Frequency Counting

1. **Valid Anagram**  
   _Easy_

   **Input**

   `s = "anagram", t = "nagaram"`

   **Output**

   `true`

   **Problem:** Check whether the two strings contain the same characters with the same frequencies.

2. **Ransom Note**  
   _Easy_

   **Input**

   `ransomNote = "aa", magazine = "aab"`

   **Output**

   `true`

   **Problem:** Determine whether the magazine letters can supply every character needed for the note.

3. **First Unique Character**  
   _Easy_

   **Input**

   `s = "leetcode"`

   **Output**

   `0`

   **Problem:** Return the index of the first character that occurs exactly once, or -1 if none exists.

4. **Group Anagrams**  
   _Medium_

   **Input**

   `strs = ["eat","tea","tan","ate","nat","bat"]`

   **Output**

   `[["bat"],["nat","tan"],["ate","eat","tea"]]`

   **Problem:** Partition the words so that words made from the same letters appear together.

5. **Find Words That Can Be Formed by Characters**  
   _Medium_

   **Input**

   `words = ["cat","bt","hat","tree"], chars = "atach"`

   **Output**

   `6`

   **Problem:** Sum the lengths of words that can each be assembled from the available character counts.

6. **Check if All Characters Have Equal Number of Occurrences**  
   _Medium_

   **Input**

   `s = "abacbc"`

   **Output**

   `true`

   **Problem:** Return true if every character occurs the same number of times in the string.

7. **Minimum Number of Steps to Make Two Strings Anagram**  
   _Medium_

   **Input**

   `s = "bab", t = "aba"`

   **Output**

   `1`

   **Problem:** Find the minimum number of character changes needed to transform s into an anagram of t.

8. **Custom Sort String**  
   _Medium_

   **Input**

   `order = "cba", s = "abcd"`

   **Output**

   `"cbad"`

   **Problem:** Rearrange s so its characters follow the order in order; characters absent from order may appear afterward in any order.

9. **Find Common Characters**  
   _Medium_

   **Input**

   `words = ["bella","label","roller"]`

   **Output**

   `["e","l","l"]`

   **Problem:** Return the letters that appear in every string at least once, preserving the original order within each string.

10. **Minimum Number of Steps to Make Two Strings Anagram II**  
   _Medium_

   **Input**

   `s="leetcode", t="coats"`

   **Output**

   `7`

   **Problem:** Add characters to either string until their character counts match; return the fewest additions.

11. **Check if One String Swap Can Make Strings Equal**  
   _Medium_

   **Input**

   `s1 = "bank", s2 = "kanb"`

   **Output**

   `true`

   **Problem:** Determine whether swapping exactly one pair of characters in s1 can make it equal to s2.

---

### Two Pointers & Palindrome

**Priority:** Must  
**Core technique:** Two Pointers & Palindrome

1. **Valid Palindrome**  
   _Easy_

   **Input**

   `s = "A man, a plan, a canal: Panama"`

   **Output**

   `true`

   **Problem:** Ignore punctuation and letter case, then test whether the remaining characters read the same both ways.

2. **Valid Palindrome II**  
   _Easy_

   **Input**

   `s = "abca"`

   **Output**

   `true`

   **Problem:** Check whether the string can become a palindrome after deleting at most one character.

3. **Reverse String**  
   _Easy_

   **Input**

   `s = ["h","e","l","l","o"]`

   **Output**

   `["o","l","l","e","h"]`

   **Problem:** Reverse the character array in place.

4. **Check If a Word Occurs As a Prefix of Any Word in a Sentence**  
   _Easy_

   **Input**

   `sentence = "this is a test", searchWord = "is"`

   **Output**

   `2`

   **Problem:** Return the 1-indexed position of the first word in the sentence that starts with the search word, or -1 if none exists.

5. **Check If String Is a Prefix of Array**  
   _Easy_

   **Input**

   `s = "a", words = ["a","b"]`

   **Output**

   `true`

   **Problem:** Check whether the string is a prefix of the concatenation of the array items in order.

6. **DI String Match**  
   _Easy_

   **Input**

   `s = "IDID"`

   **Output**

   `[0, 4, 1, 3, 2]`

   **Problem:** Build a permutation of 0..n such that each I means the next number is larger than the previous one and each D means it is smaller.

7. **Find First Palindromic String in the Array**  
   _Easy_

   **Input**

   `words = ["abc","car","ada","racecar","cool"]`

   **Output**

   `"ada"`

   **Problem:** Return the first palindromic string in the array, or an empty string if none exists.

8. **First Matching Character From Both Ends**  
   _Easy_

   **Input**

   `s = "abcacbd"`

   **Output**

   `1`

   **Problem:** Return the smallest index whose character matches the character at the symmetric position from the end, or -1 if there is no such index.

9. **Longest Palindromic Substring**  
   _Medium_

   **Input**

   `s = "babad"`

   **Output**

   `"bab"`

   **Problem:** Return a longest contiguous substring that is a palindrome.

10. **Palindromic Substrings**  
   _Medium_

   **Input**

   `s="aaa"`

   **Output**

   `6`

   **Problem:** Count every nonempty substring that is a palindrome.

11. **Reverse Words in a String**  
   _Medium_

   **Input**

   `s = "the sky is blue"`

   **Output**

   `"blue is sky the"`

   **Problem:** Reverse the order of words and return them separated by single spaces.

12. **Reverse Words in a String III**  
   _Medium_

   **Input**

   `s = "God ding"`

   **Output**

   `"doG gniD"`

   **Problem:** Reverse the characters in every word of the sentence while keeping the word order intact.

13. **Compare Version Numbers**  
   _Medium_

   **Input**

   `version1 = "1.01", version2 = "1.001"`

   **Output**

   `0`

   **Problem:** Compare dot-separated numeric version components, treating leading zeroes as insignificant, and return -1, 0, or 1.

14. **Valid Palindrome III**  
   _Hard_

   **Input**

   `s="abcdeca", k=2`

   **Output**

   `true`

   **Problem:** Check whether at most k deletions can leave a palindrome.

---

### Sliding Window

**Priority:** Must  
**Core technique:** Sliding Window

1. **Count Rotations With Exactly K Equal Adjacent Pairs**  
   _Easy_

   **Input**

   `s = "aab", k = 1`

   **Output**

   `2`

   **Problem:** Count the cyclic rotations of a string in which exactly k adjacent pairs of characters are equal.

2. **Count Substrings That Satisfy K-Constraint I**  
   _Easy_

   **Input**

   `s = "101", k = 1`

   **Output**

   `6`

   **Problem:** Count substrings of this binary string for which the number of zeroes is at most k or the number of ones is at most k.

3. **Find the K-Beauty of a Number**  
   _Easy_

   **Input**

   `num=240, k=2`

   **Output**

   `2`

   **Problem:** Count nonzero length-k digit substrings that divide num.

4. **Longest Substring Without Repeating Characters**  
   _Medium_

   **Input**

   `s = "abcabcbb"`

   **Output**

   `3`

   **Problem:** Find the maximum length of a contiguous substring with no repeated characters.

5. **Longest Repeating Character Replacement**  
   _Medium_

   **Input**

   `s = "AABABBA", k = 1`

   **Output**

   `4`

   **Problem:** Find the longest substring that can be made of one repeated letter by changing at most k characters.

6. **Permutation in String**  
   _Medium_

   **Input**

   `s1 = "ab", s2 = "eidbaooo"`

   **Output**

   `true`

   **Problem:** Check whether s2 contains a contiguous substring that is a permutation of s1.

7. **Find All Anagrams in a String**  
   _Medium_

   **Input**

   `s = "cbaebabacd", p = "abc"`

   **Output**

   `[0, 6]`

   **Problem:** Return the starting indices of substrings of s that are anagrams of p.

8. **Longest Substring with At Most K Distinct Characters**  
   _Medium_

   **Input**

   `s = "eceba", k = 2`

   **Output**

   `3`

   **Problem:** Return the maximum length of a substring containing no more than k distinct characters.

9. **Longest Substring with At Most Two Distinct Characters**  
   _Medium_

   **Input**

   `s="eceba"`

   **Output**

   `3`

   **Problem:** Return the longest substring length with at most two distinct characters.

10. **Get Equal Substrings Within Budget**  
   _Medium_

   **Input**

   `s="abcd", t="bcdf", maxCost=3`

   **Output**

   `3`

   **Problem:** Find the longest window whose character-conversion costs sum to at most maxCost.

11. **Minimum Window Substring**  
   _Hard_

   **Input**

   `s = "ADOBECODEBANC", t = "ABC"`

   **Output**

   `"BANC"`

   **Problem:** Find the shortest substring of s containing every character in t, including required multiplicities.

---

### Character Mapping

**Priority:** Must  
**Core technique:** Character Mapping

1. **Isomorphic Strings**  
   _Easy_

   **Input**

   `s = "egg", t = "add"`

   **Output**

   `true`

   **Problem:** Determine whether a consistent one-to-one character mapping transforms s into t.

2. **Word Pattern**  
   _Easy_

   **Input**

   `pattern = "abba", s = "dog cat cat dog"`

   **Output**

   `true`

   **Problem:** Check that each pattern symbol maps consistently and uniquely to one word.

3. **Roman to Integer**  
   _Easy_

   **Input**

   `s = "MCMXCIV"`

   **Output**

   `1994`

   **Problem:** Convert a valid Roman numeral to its integer value, applying subtraction before larger symbols where needed.

4. **Integer to Roman**  
   _Medium_

   **Input**

   `num = 58`

   **Output**

   `"LVIII"`

   **Problem:** Represent the given positive integer as a Roman numeral.

5. **Word Pattern II**  
   _Medium_

   **Input**

   `pattern = "abab", s = "redblueredblue"`

   **Output**

   `true`

   **Problem:** Check whether the pattern can be mapped to the string using a bijection between pattern letters and nonempty substrings.

6. **Find and Replace Pattern**  
   _Medium_

   **Input**

   `words = ["abc","deq","mee","aqq","dkd","ccc"], pattern = "abb"`

   **Output**

   `["mee","aqq"]`

   **Problem:** Return words whose letters map to the same pattern as the given word, with each pattern symbol matching a unique letter.

7. **Buddy Strings**  
   _Medium_

   **Input**

   `s = "ab", goal = "ba"`

   **Output**

   `true`

   **Problem:** Return true if the strings can be made equal by swapping exactly two positions, or if identical letters can be swapped.

8. **Word Subsets**  
   _Medium_

   **Input**

   `words1 = ["amazon","apple","facebook","google","leetcode"], words2 = ["ec","oc","ceo"]`

   **Output**

   `["facebook","leetcode"]`

   **Problem:** Return every word in words1 that contains at least all letters required by every word in words2.

9. **Determine if Two Strings Are Close**  
   _Medium_

   **Input**

   `word1 = "abc", word2 = "bca"`

   **Output**

   `true`

   **Problem:** Check whether two strings can be transformed into each other using letter reordering and replacement of identical letters.

---

### String Matching

**Priority:** Should  
**Core technique:** String Matching

1. **Find the Index of First Occurrence**  
   _Easy_

   **Input**

   `haystack = "sadbutsad", needle = "sad"`

   **Output**

   `0`

   **Problem:** Return the first index where needle begins in haystack, or -1 when it is absent.

2. **Longest Common Prefix**  
   _Easy_

   **Input**

   `strs = ["flower","flow","flight"]`

   **Output**

   `"fl"`

   **Problem:** Find the longest prefix shared by every string in the list.

3. **Repeated String Match**  
   _Medium_

   **Input**

   `a = "abcd", b = "cdabcdab"`

   **Output**

   `3`

   **Problem:** Return the fewest repetitions of a needed for b to occur contiguously, or -1 if impossible.

4. **Repeated DNA Sequences**  
   _Medium_

   **Input**

   `s = "AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"`

   **Output**

   `["AAAAACCCCC","CCCCCAAAAA"]`

   **Problem:** List all 10-letter sequences that appear more than once in the DNA string.

5. **Longest Duplicate Substring**  
   _Hard_

   **Input**

   `s="banana"`

   **Output**

   `"ana"`

   **Problem:** Return any longest substring occurring at least twice.

6. **Shortest Palindrome**  
   _Hard_

   **Input**

   `s="aacecaaa"`

   **Output**

   `"aaacecaaa"`

   **Problem:** Add the fewest characters to the front to make the string a palindrome.

---

### Stack-based

**Priority:** Should  
**Core technique:** Stack-based

1. **Decode String**  
   _Medium_

   **Input**

   `s = "3[a]2[bc]"`

   **Output**

   `"aaabcbc"`

   **Problem:** Expand a compressed string where a number before a bracket repeats the enclosed content that many times.

2. **Remove All Adjacent Duplicates**  
   _Medium_

   **Input**

   `s = "abbaca"`

   **Output**

   `"ca"`

   **Problem:** Repeatedly delete adjacent duplicate characters until no such pair remains.

3. **Basic Calculator II**  
   _Medium_

   **Input**

   `s="3+2*2"`

   **Output**

   `7`

   **Problem:** Evaluate an expression with addition, subtraction, multiplication, division, and standard precedence.

4. **Minimum Remove to Make Valid Parentheses**  
   _Medium_

   **Input**

   `s="lee(t(c)o)de)"`

   **Output**

   `"lee(t(c)o)de"`

   **Problem:** Remove the fewest parentheses so all remaining parentheses are balanced.

5. **Score of Parentheses**  
   _Medium_

   **Input**

   `s="(()(()))"`

   **Output**

   `6`

   **Problem:** Score parentheses using ()=1, concatenation=sum, and nesting=double.

---

### KMP / Z / Rabin-Karp

**Priority:** Advanced  
**Core technique:** KMP / Z / Rabin-Karp

1. **Repeat Substring Pattern**  
   _Easy_

   **Input**

   `s="abab"`

   **Output**

   `true`

   **Problem:** Check whether the string is repetitions of a shorter nonempty string.

2. **Counting Words With a Given Prefix**  
   _Easy_

   **Input**

   `words=["pay","attention","practice","attend"], pref="at"`

   **Output**

   `2`

   **Problem:** Count words that start with the given prefix.

3. **Distinct Echo Substrings**  
   _Medium_

   **Input**

   `text="abcabcabc"`

   **Output**

   `3`

   **Problem:** Count distinct substrings formed by two identical consecutive halves.

4. **Find the Index of the First Occurrence in a String**  
   _Medium_

   **Input**

   `haystack = "sadbutsad", needle = "sad"`

   **Output**

   `0`

   **Problem:** Return the first index where the needle begins in the haystack, or -1 if it is absent.

5. **Repeated String Match**  
   _Medium_

   **Input**

   `a = "abcd", b = "cdabcdab"`

   **Output**

   `3`

   **Problem:** Find the fewest copies of a that must be concatenated so b is a substring; return -1 if impossible.

6. **Shortest Palindrome**  
   _Hard_

   **Input**

   `s = "aacecaaa"`

   **Output**

   `"aaacecaaa"`

   **Problem:** Add the fewest characters to the front of s to make the entire result a palindrome.

7. **Longest Happy Prefix**  
   _Hard_

   **Input**

   `s="level"`

   **Output**

   `"l"`

   **Problem:** Return the longest proper prefix that is also a suffix.

---

### Basics & Simulation

**Priority:** Must  
**Core technique:** Basics & Simulation

1. **Add Strings**  
   _Easy_

   **Input**

   `num1 = "11", num2 = "123"`

   **Output**

   `"134"`

   **Problem:** Compute the sum of two nonnegative integer strings without converting them to full integers.

2. **Add Binary**  
   _Easy_

   **Input**

   `a = "11", b = "1"`

   **Output**

   `"100"`

   **Problem:** Add two binary strings and return the result in binary form.

3. **Base 7**  
   _Easy_

   **Input**

   `n = 100`

   **Output**

   `"202"`

   **Problem:** Convert a nonnegative integer to base-7 representation without using built-in base conversion helpers.

4. **Calculate Digit Sum of a String**  
   _Easy_

   **Input**

   `s = "1111122211", k = 2`

   **Output**

   `"12"`

   **Problem:** Repeatedly group adjacent digits into chunks of size k, replace each chunk by its digit sum, and continue until one digit remains.

5. **Capitalize the Title**  
   _Easy_

   **Input**

   `title = "capiTalIze tHe titLe"`

   **Output**

   `"Capitalize The Title"`

   **Problem:** Capitalize each word in a title while leaving words shorter than length 2 lowercase.

6. **Cells in a Range on an Excel Sheet**  
   _Easy_

   **Input**

   `s = "K1:L2"`

   **Output**

   `["K1","K2","L1","L2"]`

   **Problem:** List every cell in the inclusive range from the first coordinate to the second coordinate.

7. **Check Adjacent Digit Differences**  
   _Easy_

   **Input**

   `s = "1234"`

   **Output**

   `true`

   **Problem:** Check whether every neighboring pair of digits in the string differs by exactly one.

8. **Check Balanced String**  
   _Easy_

   **Input**

   `num="1232"`

   **Output**

   `true`

   **Problem:** For an even-length digit string, compare sums at even and odd indices.

9. **Check if a String Is an Acronym of Words**  
   _Easy_

   **Input**

   `words=["alice","bob","charlie"], s="abc"`

   **Output**

   `true`

   **Problem:** Check whether the word initials form s in order.

10. **Check if All A's Appears Before All B's**  
   _Easy_

   **Input**

   `s="aaabbb"`

   **Output**

   `true`

   **Problem:** Check that no 'a' appears after a 'b'.

11. **Check if Binary String Has at Most One Segment of Ones**  
   _Easy_

   **Input**

   `s = "1001"`

   **Output**

   `false`

   **Problem:** Return true if the binary string contains at most one contiguous block of ones.

12. **Check If Digits Are Equal in String After Operations I**  
   _Easy_

   **Input**

   `s="1234"`

   **Output**

   `false`

   **Problem:** Repeatedly replace adjacent digits with their sum modulo ten; compare the final two digits.

13. **Check if Numbers Are Ascending in a Sentence**  
   _Easy_

   **Input**

   `s = "1 box has 2 blue 3 red 4 pens"`

   **Output**

   `true`

   **Problem:** Determine whether the numbers in the sentence appear in strictly increasing order.

14. **Check if String Is Decomposable Into Value-Equal Substrings**  
   _Easy_

   **Input**

   `s="00011222"`

   **Output**

   `true`

   **Problem:** Check whether each equal-character run splits into groups of two or three with exactly one pair.

15. **Check if Strings Can be Made Equal With Operations I**  
   _Easy_

   **Input**

   `s1="abcd", s2="cdab"`

   **Output**

   `true`

   **Problem:** Check if swaps between positions of equal parity can transform one string into the other.

16. **Check if Two Chessboard Squares Have the Same Color**  
   _Easy_

   **Input**

   `coordinates1 = "a1", coordinates2 = "c3"`

   **Output**

   `true`

   **Problem:** Return true if two chessboard squares have the same color, determined by the parity of their row and column sums.

17. **Check If Two String Arrays are Equivalent**  
   _Easy_

   **Input**

   `word1=["ab","c"], word2=["a","bc"]`

   **Output**

   `true`

   **Problem:** Check whether concatenating each list yields identical text.

18. **Check if Word Equals Summation of Two Words**  
   _Easy_

   **Input**

   `firstWord="acb", secondWord="cba", targetWord="cdb"`

   **Output**

   `true`

   **Problem:** Map letters a-z to 0-25 and check whether the first two word-values sum to the target.

19. **Circular Sentence**  
   _Easy_

   **Input**

   `s = "leetcode exercises sound delightful"`

   **Output**

   `true`

   **Problem:** Check whether the last character of each word matches the first character of the next word, and the last word matches the first.

20. **Consecutive Characters**  
   _Easy_

   **Input**

   `s = "aaaabaaa"`

   **Output**

   `4`

   **Problem:** Return the length of the longest run of the same character in the string.

21. **Convert Date to Binary**  
   _Easy_

   **Input**

   `date="2080-02-29"`

   **Output**

   `"100000100000-10-11101"`

   **Problem:** Convert the year, month, and day separately to binary without leading zeroes.

22. **Count Asterisks**  
   _Easy_

   **Input**

   `s = "a*b*c*"`

   **Output**

   `3`

   **Problem:** Count the number of asterisk characters in the string.

23. **Count Days Spent Together**  
   _Easy_

   **Input**

   `arriveAlice="08-15", leaveAlice="08-18", arriveBob="08-16", leaveBob="08-19"`

   **Output**

   `3`

   **Problem:** Count inclusive calendar days shared by both date intervals.

24. **Count Items Matching a Rule**  
   _Easy_

   **Input**

   `items=[["phone","blue","pixel"],["computer","silver","lenovo"],["phone","gold","iphone"]], ruleKey="color", ruleValue="silver"`

   **Output**

   `1`

   **Problem:** Count item records whose selected type, color, or name equals the rule value.

25. **Count Prefixes of a Given String**  
   _Easy_

   **Input**

   `s = "abcab", words = ["a","bc","ab","abc","bcab","abcab"]`

   **Output**

   `3`

   **Problem:** Count how many words are prefixes of s.

26. **Count Substrings with Only One Distinct Letter**  
   _Easy_

   **Input**

   `s="aaaba"`

   **Output**

   `8`

   **Problem:** Count nonempty substrings made of repetitions of one character.

27. **Count the Number of Vowel Strings in Range**  
   _Easy_

   **Input**

   `s = "aeiou", left = 0, right = 4`

   **Output**

   `2`

   **Problem:** Count the number of vowels-only strings in the range [left, right] that start and end with a vowel.

28. **Count Valid Prefixes**  
   _Easy_

   **Input**

   `s = "ababa", words = ["a","ab","aba","ababa"]`

   **Output**

   `3`

   **Problem:** Return the number of words that are valid prefixes of s.

29. **Day of the Year**  
   _Easy_

   **Input**

   `date = "2019-01-09"`

   **Output**

   `9`

   **Problem:** Return the day number within the given year for the date string.

30. **Decrypt String from Alphabet to Integer Mapping**  
   _Easy_

   **Input**

   `s="10#11#12"`

   **Output**

   `"jkab"`

   **Problem:** Decode 1-9 as a-i and two-digit values followed by # as j-z.

31. **Defanging an IP Address**  
   _Easy_

   **Input**

   `address = "1.1.1.1"`

   **Output**

   `"1[.]1[.]1[.]1"`

   **Problem:** Replace each dot in the IPv4 address with the literal substring [.] .

32. **Delete Characters to Make Fancy String**  
   _Easy_

   **Input**

   `s="leeetcode"`

   **Output**

   `"leetcode"`

   **Problem:** Remove characters so no character occurs more than twice consecutively.

33. **Delete Columns to Make Sorted**  
   _Easy_

   **Input**

   `strs = ["cba","daf","ghi"], k = 1`

   **Output**

   `1`

   **Problem:** Delete the minimum number of columns needed so every remaining column is sorted in nondecreasing order.

34. **Detect Capital**  
   _Easy_

   **Input**

   `word = "USA"`

   **Output**

   `true`

   **Problem:** Return true if the word matches one of the standard capitalization patterns: all uppercase, all lowercase, or only the first letter uppercase.

35. **Determine Color of a Chessboard Square**  
   _Easy_

   **Input**

   `coordinates="a1"`

   **Output**

   `false`

   **Problem:** Return whether the square at the given file and rank is dark.

36. **Determine if String Halves Are Alike**  
   _Easy_

   **Input**

   `s = "book"`

   **Output**

   `true`

   **Problem:** Check whether the two halves of the string contain the same number of vowels.

37. **Determine if Two Events Have Conflict**  
   _Easy_

   **Input**

   `event1=["01:15","02:00"], event2=["02:00","03:00"]`

   **Output**

   `true`

   **Problem:** Check whether two closed time intervals overlap, including at an endpoint.

38. **Divide a String Into Groups of Size k**  
   _Easy_

   **Input**

   `s="abcdefghi", k=3, fill="x"`

   **Output**

   `["abc","def","ghi"]`

   **Problem:** Split into consecutive groups of k characters, padding only a short final group.

39. **Equal Score Substrings**  
   _Easy_

   **Input**

   `s = "adcb"`

   **Output**

   `true`

   **Problem:** Treat each lowercase letter's score as its 1-based alphabet position. Return whether the string can be split into two non-empty parts with equal total scores.

40. **Faulty Keyboard**  
   _Easy_

   **Input**

   `s="string"`

   **Output**

   `"rtsng"`

   **Problem:** Process characters left to right, reversing the accumulated text whenever 'i' is typed.

41. **Final Value of Variable After Performing Operations**  
   _Easy_

   **Input**

   `operations=["--X","X++","X++"]`

   **Output**

   `1`

   **Problem:** Start X at zero, apply each increment or decrement, and return its final value.

42. **Find Maximum Number of String Pairs**  
   _Easy_

   **Input**

   `words=["cd","ac","dc","ca","zz"]`

   **Output**

   `2`

   **Problem:** Count disjoint pairs of two-character words that are reverses of one another.

43. **Find Most Frequent Vowel and Consonant**  
   _Easy_

   **Input**

   `s="successes"`

   **Output**

   `6`

   **Problem:** Add the maximum frequency of any vowel to that of any consonant.

44. **Find Resultant Array After Removing Anagrams**  
   _Easy_

   **Input**

   `words=["abba","baba","bbaa","cd","cd"]`

   **Output**

   `["abba","cd"]`

   **Problem:** Keep the first word and discard later adjacent anagrams of the last word retained.

45. **Find Special Substring of Length K**  
   _Easy_

   **Input**

   `s="aaabaaa", k=3`

   **Output**

   `true`

   **Problem:** Check for a length-k uniform substring that cannot extend to an adjacent same character.

46. **Find the Encrypted String**  
   _Easy_

   **Input**

   `s="dart", k=3`

   **Output**

   `"tdar"`

   **Problem:** Replace each character with the character k places later, wrapping around.

47. **Find the Longest Balanced Substring of a Binary String**  
   _Easy_

   **Input**

   `s="01000111"`

   **Output**

   `6`

   **Problem:** Return the longest substring with equal consecutive zeroes followed by ones.

48. **Find the Original Typed String I**  
   _Easy_

   **Input**

   `word="abbcccc"`

   **Output**

   `5`

   **Problem:** Count possible originals if one run may have been extended by a long key press, including the unchanged word.

49. **Find the Shortest Superstring II**  
   _Easy_

   **Input**

   `s1 = "aba", s2 = "bab"`

   **Output**

   `"abab"`

   **Problem:** Construct a shortest string containing both input strings as contiguous substrings; if several shortest answers exist, any one is acceptable.

50. **Find Valid Pair of Adjacent Digits in String**  
   _Easy_

   **Input**

   `s = "2523533"`

   **Output**

   `"23"`

   **Problem:** Return the first adjacent pair of different digits for which each digit occurs in the string exactly that many times; return an empty string if none exists.

51. **Find Words Containing Character**  
   _Easy_

   **Input**

   `words = ["leet","code"], x = "e"`

   **Output**

   `[0, 1]`

   **Problem:** Return the indices of words containing the given character, preserving original order.

52. **First Letter to Appear Twice**  
   _Easy_

   **Input**

   `s = "abccbaacz"`

   **Output**

   `"c"`

   **Problem:** Return the first letter that appears twice in the string, counting only the first repeated occurrence.

53. **Flip Game**  
   _Easy_

   **Input**

   `currentState="++++"`

   **Output**

   `["--++","+--+","++--"]`

   **Problem:** List states made by replacing one adjacent pair of plus signs with minus signs.

54. **Furthest Point From Origin**  
   _Easy_

   **Input**

   `moves = "L"`

   **Output**

   `1`

   **Problem:** Return the farthest distance from the origin after following the movement string on the plane.

55. **Generate a String With Characters That Have Odd Counts**  
   _Easy_

   **Input**

   `n=4`

   **Output**

   `"aaab"`

   **Problem:** Construct a length-n string where each character used occurs an odd number of times.

56. **Generate Tag for Video Caption**  
   _Easy_

   **Input**

   `caption = "Leetcode daily challenge"`

   **Output**

   `"#leetcodeDailyChallenge"`

   **Problem:** Convert the caption words into a lowercase-first camel-case hashtag prefixed with #.

57. **Multiply Strings**  
   _Medium_

   **Input**

   `num1="123", num2="456"`

   **Output**

   `"56088"`

   **Problem:** Multiply nonnegative decimal integers given as strings without parsing them as machine integers.

58. **Reverse Words in a String**  
   _Medium_

   **Input**

   `s = "the sky is blue"`

   **Output**

   `"blue is sky the"`

   **Problem:** Reverse the order of words, remove leading and trailing spaces, and separate output words by one space.

59. **String to Integer (atoi)**  
   _Medium_

   **Input**

   `s="   -042"`

   **Output**

   `-42`

   **Problem:** Parse optional whitespace and sign followed by digits, stopping at other characters and clamping to 32-bit bounds.

60. **Count and Say**  
   _Medium_

   **Input**

   `n=4`

   **Output**

   `"1211"`

   **Problem:** Generate the nth sequence term by describing each run of digits in the previous term.

61. **Compare Version Numbers**  
   _Medium_

   **Input**

   `version1 = "1.0.1", version2 = "1.0.0"`

   **Output**

   `1`

   **Problem:** Compare two dot-delimited version strings and return the usual -1, 0, or 1 result.

62. **Zigzag Conversion**  
   _Medium_

   **Input**

   `s="PAYPALISHIRING", numRows=3`

   **Output**

   `"PAHNAPLSIIGYIR"`

   **Problem:** Arrange characters down and diagonally across the requested rows, then read row by row.

---

### Subsequence & Palindromes

**Priority:** Should  
**Core technique:** Subsequence & Palindromes

1. **Is Subsequence**  
   _Easy_

   **Input**

   `s="abc", t="ahbgdc"`

   **Output**

   `true`

   **Problem:** Check whether s appears in t in order after deleting zero or more characters.

2. **Longest Palindromic Subsequence**  
   _Medium_

   **Input**

   `s="bbbab"`

   **Output**

   `4`

   **Problem:** Return the length of the longest subsequence that reads the same both directions.

3. **Break a Palindrome**  
   _Medium_

   **Input**

   `palindrome = "abccba"`

   **Output**

   `"acccba"`

   **Problem:** Change the lexicographically smallest possible character to make the string not a palindrome, if possible.

4. **Longest Common Subsequence**  
   _Medium_

   **Input**

   `text1="abcde", text2="ace"`

   **Output**

   `3`

   **Problem:** Return the maximum length of a sequence occurring in both strings in order.

5. **Palindromic Substrings**  
   _Medium_

   **Input**

   `s = "aaa"`

   **Output**

   `6`

   **Problem:** Count all contiguous substrings that are palindromes, including repeated occurrences at different positions.

6. **Valid Palindrome III**  
   _Hard_

   **Input**

   `s = "abcdeca", k = 2`

   **Output**

   `true`

   **Problem:** Return whether deleting at most k characters can leave a palindrome.

7. **Minimum Insertion Steps to Make a String Palindrome**  
   _Hard_

   **Input**

   `s="mbadm"`

   **Output**

   `2`

   **Problem:** Find the minimum number of character insertions needed to make s a palindrome.

8. **Count Different Palindromic Subsequences**  
   _Hard_

   **Input**

   `s = "bccb"`

   **Output**

   `6`

   **Problem:** Count distinct nonempty palindromic subsequences of s; subsequences with identical text count once.

9. **Shortest Common Supersequence**  
   _Hard_

   **Input**

   `str1="abac", str2="cab"`

   **Output**

   `"cabac"`

   **Problem:** Return a shortest string containing both inputs as subsequences.

---

### Window Variants

**Priority:** Should  
**Core technique:** Window Variants

1. **Find All Anagrams in a String**  
   _Medium_

   **Input**

   `s = "cbaebabacd", p = "abc"`

   **Output**

   `[0, 6]`

   **Problem:** Return the starting indices of substrings of s that are anagrams of p.

2. **Longest Substring with At Most K Distinct Characters**  
   _Medium_

   **Input**

   `s = "eceba", k = 2`

   **Output**

   `3`

   **Problem:** Find the length of the longest substring containing at most k distinct characters.

3. **Longest Substring with At Most Two Distinct Characters**  
   _Medium_

   **Input**

   `s = "eceba"`

   **Output**

   `3`

   **Problem:** Return the maximum length of a substring containing at most two distinct characters.

4. **Get Equal Substrings Within Budget**  
   _Medium_

   **Input**

   `s = "abcd", t = "bcdf", maxCost = 3`

   **Output**

   `3`

   **Problem:** Find the longest same-length window whose total absolute character-code conversion cost from s to t is at most maxCost.

5. **Minimum Window Subsequence**  
   _Medium_

   **Input**

   `s="abcdebdde", t="bde"`

   **Output**

   `"bcde"`

   **Problem:** Return the shortest substring of s containing t as a subsequence, breaking ties by earliest start.

6. **Longest Repeating Substring**  
   _Medium_

   **Input**

   `s="abbaba"`

   **Output**

   `2`

   **Problem:** Return the longest substring length that appears at least twice, including overlaps.

7. **Count Binary Substrings**  
   _Medium_

   **Input**

   `s="00110011"`

   **Output**

   `6`

   **Problem:** Count substrings with equal consecutive runs of zeroes and ones.

8. **Substring with Concatenation of All Words**  
   _Hard_

   **Input**

   `s="barfoothefoobarman", words=["foo","bar"]`

   **Output**

   `[0,9]`

   **Problem:** Find indices starting a concatenation that contains every equal-length word exactly once.

---

### Greedy & Construction

**Priority:** Should  
**Core technique:** Greedy & Construction

1. **Make The String Great**  
   _Easy_

   **Input**

   `s="leEeetcode"`

   **Output**

   `"leetcode"`

   **Problem:** Remove adjacent same-letter characters with opposite case until none remain.

2. **Remove Outermost Parentheses**  
   _Easy_

   **Input**

   `s="(()())(())"`

   **Output**

   `"()()()"`

   **Problem:** Remove the outermost parenthesis pair from each primitive balanced component.

3. **Reorganize String**  
   _Medium_

   **Input**

   `s="aab"`

   **Output**

   `"aba"`

   **Problem:** Rearrange characters so equal characters are never adjacent, or return empty if impossible.

4. **Remove Duplicate Letters**  
   _Medium_

   **Input**

   `s = "bcabc"`

   **Output**

   `"abc"`

   **Problem:** Remove duplicate letters while preserving the order of their first occurrence and using the smallest lexicographic result.

5. **Custom Sort String**  
   _Medium_

   **Input**

   `order = "cba", s = "cbadab"`

   **Output**

   `"cbadab"`

   **Problem:** Reorder the characters of s according to the given character priority order and append any remaining letters afterward.

6. **Partition Labels**  
   _Medium_

   **Input**

   `s = "ababcbacadefegdehijhklij"`

   **Output**

   `[9, 7, 8]`

   **Problem:** Split the string into the minimum number of groups such that each letter appears in only one group.

7. **Minimum Number of Swaps to Make the String Balanced**  
   _Medium_

   **Input**

   `s = "][]["`

   **Output**

   `1`

   **Problem:** Find the minimum swaps needed to balance the bracket string by swapping adjacent brackets.

---

### Advanced Strings

**Priority:** Advanced  
**Core technique:** Advanced Strings

1. **Unique Length-3 Palindromic Subsequences**  
   _Medium_

   **Input**

   `s="aabca"`

   **Output**

   `3`

   **Problem:** Count distinct palindromic subsequences of length three.

2. **Longest Duplicate Substring**  
   _Hard_

   **Input**

   `s = "banana"`

   **Output**

   `"ana"`

   **Problem:** Return any longest substring that occurs at least twice in s; overlapping occurrences are allowed.

3. **Distinct Subsequences**  
   _Hard_

   **Input**

   `s="rabbbit", t="rabbit"`

   **Output**

   `3`

   **Problem:** Count index selections from s that spell t while preserving order.

4. **Wildcard Matching**  
   _Hard_

   **Input**

   `s="adceb", p="*a*b"`

   **Output**

   `true`

   **Problem:** Match the whole string where ? matches one character and * any sequence.

5. **Interleaving String**  
   _Hard_

   **Input**

   `s1="aabcc", s2="dbbca", s3="aadbbcbcac"`

   **Output**

   `true`

   **Problem:** Check whether s3 interleaves all characters of s1 and s2 while preserving their individual orders.

6. **Count Different Palindromic Subsequences**  
   _Hard_

   **Input**

   `s="bccb"`

   **Output**

   `6`

   **Problem:** Count distinct nonempty subsequences of s that are palindromes.

7. **Regular Expression Matching**  
   _Hard_

   **Input**

   `s="aab", p="c*a*b"`

   **Output**

   `true`

   **Problem:** Match the whole string where . matches one character and * repeats the preceding pattern item.

---

## 3. Matrix / 2D Array

_93 problem entries_

### Traversal

**Priority:** Must  
**Core technique:** Traversal

1. **Transpose Matrix**  
   _Easy_

   **Input**

   `matrix = [[1,2,3],[4,5,6]]`

   **Output**

   `[[1,4],[2,5],[3,6]]`

   **Problem:** Create a matrix whose rows and columns are swapped from the input.

2. **Lucky Numbers in a Matrix**  
   _Easy_

   **Input**

   `matrix = [[3,7,8],[9,11,13],[15,16,17]]`

   **Output**

   `[15]`

   **Problem:** Return values that are minimum in their row and maximum in their column.

3. **Available Captures for Rook**  
   _Easy_

   **Input**

   `board=[[".",".",".",".",".",".",".","."],[".",".",".","p",".",".",".","."],[".",".",".","R",".","p",".","p"],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".","p",".",".",".","."],[".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".","."]]`

   **Output**

   `3`

   **Problem:** Count pawns reachable in a rook direction before the first piece blocks each ray.

4. **Check if Every Row and Column Contains All Numbers**  
   _Easy_

   **Input**

   `matrix = [[1,2,3],[3,1,2],[2,3,1]]`

   **Output**

   `true`

   **Problem:** Check that each row and each column contains every integer from 1 through n exactly once.

5. **Check if Grid Satisfies Conditions**  
   _Easy_

   **Input**

   `grid = [[1,2,3],[3,1,2],[2,3,1]]`

   **Output**

   `true`

   **Problem:** Check whether each row and each column contains every value from 1 to n exactly once.

6. **Check if Matrix Is X-Matrix**  
   _Easy_

   **Input**

   `matrix = [[1,2,3],[4,5,4],[7,8,9]]`

   **Output**

   `false`

   **Problem:** Return true if every non-diagonal element is zero and every diagonal element is non-zero.

7. **Convert 1D Array Into 2D Array**  
   _Easy_

   **Input**

   `original = [1,2,3,4], m = 2, n = 2`

   **Output**

   `[[1,2],[3,4]]`

   **Problem:** Fill an m-by-n matrix row by row from the array, or return an empty matrix if the sizes do not match.

8. **Cyclically Shift Rows and Columns**  
   _Easy_

   **Input**

   `matrix = [[1,2,3],[4,5,6],[7,8,9]], k = 1`

   **Output**

   `[[7,8,9],[1,2,3],[4,5,6]]`

   **Problem:** Shift every row and every column cyclically by k positions to produce the transformed grid.

9. **Determine Whether Matrix Can Be Obtained By Rotation**  
   _Easy_

   **Input**

   `mat = [[0,1],[1,0]], target = [[1,0],[0,1]]`

   **Output**

   `true`

   **Problem:** Check whether rotating the square matrix clockwise zero or more times produces the target.

10. **Find Champion I**  
   _Easy_

   **Input**

   `grid=[[0,1],[0,0]]`

   **Output**

   `0`

   **Problem:** Return the player that defeats every other player according to the tournament matrix.

11. **Find Missing and Repeated Values**  
   _Easy_

   **Input**

   `grid = [[1,3],[2,2]]`

   **Output**

   `[2, 3]`

   **Problem:** In a matrix containing each value from 1..n^2 exactly once except for one missing and one repeated value, return the repeated and missing numbers.

12. **Find the Width of Columns of a Grid**  
   _Easy_

   **Input**

   `grid=[[1],[22],[333]]`

   **Output**

   `[1,2,3]`

   **Problem:** For each column, report the character width of its largest displayed value.

13. **Find Winner on a Tic Tac Toe Game**  
   _Easy_

   **Input**

   `moves=[[0,0],[2,0],[1,1],[2,1],[2,2]]`

   **Output**

   `"A"`

   **Problem:** Determine whether the alternating moves produce a winner, a draw, or a pending game.

14. **Flip Square Submatrix Vertically**  
   _Easy_

   **Input**

   `grid = [[1,2],[3,4]], x = 0, y = 0, k = 2`

   **Output**

   `[[3,4],[1,2]]`

   **Problem:** Vertically flip the k-by-k square submatrix whose top-left cell is (x,y), swapping its top and bottom rows toward the center.

15. **Flipping an Image**  
   _Easy_

   **Input**

   `image = [[1,1,0],[1,0,1],[0,0,0]]`

   **Output**

   `[[1,0,0],[0,1,0],[1,1,1]]`

   **Problem:** Reverse each row and then invert every 0 and 1 to produce the flipped image.

16. **Image Smoother**  
   _Easy_

   **Input**

   `img = [[1,1,1],[1,0,1],[1,1,1]]`

   **Output**

   `[[0,0,0],[0,0,0],[0,0,0]]`

   **Problem:** Replace each cell with the average value of its surrounding eight neighbors, including itself.

17. **Largest Local Values in a Matrix**  
   _Easy_

   **Input**

   `grid = [[9,9,8,1],[5,6,2,6],[8,2,6,4],[6,2,2,2]]`

   **Output**

   `[[9,9,9],[9,9,9],[9,9,9]]`

   **Problem:** For each 3x3 submatrix, report the maximum value in its center.

18. **Make a Square with the Same Color**  
   _Easy_

   **Input**

   `grid=[["B","W","B"],["B","W","W"],["B","W","B"]]`

   **Output**

   `true`

   **Problem:** Check whether any 2-by-2 square has at least three cells of one color.

19. **Matrix Cells in Distance Order**  
   _Easy_

   **Input**

   `rows=1, cols=4, rCenter=0, cCenter=0`

   **Output**

   `[[0,0],[0,1],[0,2],[0,3]]`

   **Problem:** Return all cell coordinates in nondecreasing Manhattan distance from the center.

20. **Matrix Diagonal Sum**  
   _Easy_

   **Input**

   `mat = [[1,2,3],[4,5,6],[7,8,9]]`

   **Output**

   `25`

   **Problem:** Return the sum of all matrix elements on the main and anti-diagonals.

21. **Matrix Similarity After Cyclic Shifts**  
   _Easy_

   **Input**

   `mat=[[1,2],[2,1]], k=2`

   **Output**

   `true`

   **Problem:** Check whether shifting even rows left and odd rows right by k positions leaves the matrix unchanged.

22. **Minimum Operations to Make Columns Strictly Increasing**  
   _Easy_

   **Input**

   `nums = [[1,2,3],[3,2,4],[5,6,7]]`

   **Output**

   `2`

   **Problem:** Minimize the number of row operations needed so each column becomes strictly increasing.

23. **Modify the Matrix**  
   _Easy_

   **Input**

   `matrix = [[1,2,3],[4,5,6],[7,8,9]], x = 5`

   **Output**

   `[[1,2,3],[4,5,6],[7,8,9]]`

   **Problem:** Replace every value in each row that reaches the row maximum with the value x while keeping the row order intact.

24. **Prime In Diagonal**  
   _Easy_

   **Input**

   `nums=[[1,2,3],[5,6,7],[9,10,11]]`

   **Output**

   `11`

   **Problem:** Return the largest prime found on either main diagonal, or zero if none exists.

25. **Projection Area of 3D Shapes**  
   _Easy_

   **Input**

   `grid = [[1,2],[3,4]]`

   **Output**

   `17`

   **Problem:** Compute the sum of front, side, and top projection areas for the 3D shape described by the grid.

26. **Richest Customer Wealth**  
   _Easy_

   **Input**

   `accounts = [[1,2,3],[3,2,1]]`

   **Output**

   `6`

   **Problem:** Return the maximum sum of money held by a single customer across his or her bank accounts.

27. **Row With Maximum Ones**  
   _Easy_

   **Input**

   `mat = [[0,1,1],[1,1,1],[0,0,0]]`

   **Output**

   `1`

   **Problem:** Return the index of the row with the greatest number of ones, preferring the smallest index when tied.

28. **Shift 2D Grid**  
   _Easy_

   **Input**

   `grid = [[1,2],[3,4]], k = 1`

   **Output**

   `[[4,1],[2,3]]`

   **Problem:** Shift the grid values by k positions in the flattened row-major order while preserving the shape.

29. **Special Positions in a Binary Matrix**  
   _Easy_

   **Input**

   `mat = [[1,0,0],[0,0,1],[1,0,0]]`

   **Output**

   `2`

   **Problem:** Count positions that are the only 1 in their row and their column.

30. **Surface Area of 3D Shapes**  
   _Easy_

   **Input**

   `grid = [[2]]`

   **Output**

   `10`

   **Problem:** Compute the total surface area of the 3D shape made by stacking unit cubes on the grid.

31. **Valid Word Square**  
   _Easy_

   **Input**

   `words = ["abcd","bnrt","crm","dt"]`

   **Output**

   `true`

   **Problem:** Check whether the words form a valid word square in which each row mirrors the column of the same index.

32. **Spiral Matrix**  
   _Medium_

   **Input**

   `matrix = [[1,2,3],[4,5,6],[7,8,9]]`

   **Output**

   `[1,2,3,6,9,8,7,4,5]`

   **Problem:** List the matrix entries in clockwise spiral order, moving inward layer by layer.

33. **Spiral Matrix II**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `[[1,2,3],[8,9,4],[7,6,5]]`

   **Problem:** Generate an n by n matrix filled in spiral order starting from 1.

34. **Diagonal Traverse**  
   _Medium_

   **Input**

   `mat = [[1,2,3],[4,5,6],[7,8,9]]`

   **Output**

   `[1,2,4,7,5,3,6,8,9]`

   **Problem:** Traverse the matrix diagonally from top-left to bottom-right, alternating direction on each diagonal.

35. **Diagonal Traverse II**  
   _Medium_

   **Input**

   `nums = [[1,2,3],[4,5,6],[7,8,9]]`

   **Output**

   `[1,2,4,3,5,7,6,8,9]`

   **Problem:** Traverse the diagonals of a 2D array from top-left to bottom-right while preserving diagonal order.

36. **Find Valid Matrix Given Row and Column Sums**  
   _Medium_

   **Input**

   `rowSum = [1,2,3], colSum = [3,3]`

   **Output**

   `[[1,0],[2,1],[0,2]]`

   **Problem:** Construct a matrix with the given row and column sums using nonnegative integers.

---

### In-place Transform

**Priority:** Must  
**Core technique:** In-place Transform

1. **Rotate Image**  
   _Medium_

   **Input**

   `matrix = [[1,2,3],[4,5,6],[7,8,9]]`

   **Output**

   `[[7,4,1],[8,5,2],[9,6,3]]`

   **Problem:** Rotate the square image 90 degrees clockwise in place.

2. **Set Matrix Zeroes**  
   _Medium_

   **Input**

   `matrix = [[1,1,1],[1,0,1],[1,1,1]]`

   **Output**

   `[[1,0,1],[0,0,0],[1,0,1]]`

   **Problem:** If a cell is zero, set its entire row and column to zero while modifying the matrix in place.

3. **Game of Life**  
   _Medium_

   **Input**

   `board = [[0,1,0],[0,0,1],[1,1,1],[0,0,0]]`

   **Output**

   `[[0,0,0],[1,0,1],[0,1,1],[0,1,0]]`

   **Problem:** Advance the board by one generation using the standard eight-neighbor birth and survival rules.

---

### Matrix Search

**Priority:** Must  
**Core technique:** Matrix Search

1. **Count Negative Numbers in a Sorted Matrix**  
   _Easy_

   **Input**

   `grid = [[4,3,2],[-1,-1,-2],[0,1,2]]`

   **Output**

   `3`

   **Problem:** Count how many negative values appear in the matrix, which is sorted row-wise and column-wise.

2. **Search a 2D Matrix**  
   _Medium_

   **Input**

   `matrix = [[1,3,5],[7,9,11]], target = 9`

   **Output**

   `true`

   **Problem:** Search a matrix whose rows are sorted and whose first value in each row exceeds the previous row's last value.

3. **Search a 2D Matrix II**  
   _Medium_

   **Input**

   `matrix = [[1,4,7],[2,5,8],[3,6,9]], target = 6`

   **Output**

   `true`

   **Problem:** Find a target in a matrix sorted ascending across each row and down each column.

4. **Kth Smallest in Sorted Matrix**  
   _Medium_

   **Input**

   `matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8`

   **Output**

   `13`

   **Problem:** Return the k-th smallest matrix value when entries are ordered by value, counting duplicates.

5. **Kth Smallest Element in a Sorted Matrix**  
   _Medium_

   **Input**

   `matrix=[[1,5,9],[10,11,13],[12,13,15]], k=8`

   **Output**

   `13`

   **Problem:** Return the kth smallest value in a square matrix sorted by rows and columns.

6. **Find a Peak Element II**  
   _Medium_

   **Input**

   `mat=[[1,4],[3,2]]`

   **Output**

   `[0,1]`

   **Problem:** Return coordinates of a cell strictly larger than its existing horizontal and vertical neighbors.

---

### 2D Prefix Sum

**Priority:** Must  
**Core technique:** 2D Prefix Sum

1. **Range Sum Query 2D**  
   _Medium_

   **Input**

   `matrix=[[3,0,1,4,2],[5,6,3,2,1],[1,2,0,1,5],[4,1,0,1,7],[1,0,3,0,5]], sumRegion(2,1,4,3)`

   **Output**

   `8`

   **Problem:** Support inclusive rectangular region-sum queries over the matrix.

2. **Matrix Block Sum**  
   _Medium_

   **Input**

   `mat = [[1,2,3],[4,5,6],[7,8,9]], k = 1`

   **Output**

   `[[12,21,16],[27,45,33],[24,39,28]]`

   **Problem:** For every cell, sum all values within k rows and columns, clipped to the matrix boundaries.

3. **Maximal Square**  
   _Medium_

   **Input**

   `matrix=[["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]`

   **Output**

   `4`

   **Problem:** Return the area of the largest all-ones square in the binary matrix.

4. **Range Sum Query 2D - Immutable**  
   _Medium_

   **Input**

   `matrix = [[1,2,3],[4,5,6],[7,8,9]], query = [1,1,2,2]`

   **Output**

   `28`

   **Problem:** Return the sum inside the inclusive rectangle from top-left (1,1) to bottom-right (2,2).

5. **Number of Submatrices That Sum to Target**  
   _Hard_

   **Input**

   `matrix = [[0,1,0],[1,1,1],[0,1,0]], target = 0`

   **Output**

   `4`

   **Problem:** Count nonempty rectangular submatrices whose entries sum to target.

---

### Grid BFS / DFS

**Priority:** Should  
**Core technique:** Grid BFS / DFS

1. **Flood Fill**  
   _Easy_

   **Input**

   `image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2`

   **Output**

   `[[2,2,2],[2,2,0],[2,0,1]]`

   **Problem:** Recolor the four-directionally connected region containing the starting pixel, limited to its original color.

2. **Number of Islands**  
   _Medium_

   **Input**

   `grid = [["1","1","0"],["0","1","0"],["0","0","1"]]`

   **Output**

   `2`

   **Problem:** Count connected groups of land cells, where adjacency is horizontal or vertical.

3. **Max Area of Island**  
   _Medium_

   **Input**

   `grid = [[0,0,1,0],[1,1,1,0],[0,1,0,0]]`

   **Output**

   `5`

   **Problem:** Return the number of cells in the largest four-directionally connected land region.

4. **Surrounded Regions**  
   _Medium_

   **Input**

   `board = [["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]`

   **Output**

   `[["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]`

   **Problem:** Capture each O-region not connected to the board border by changing its cells to X.

5. **Rotting Oranges**  
   _Medium_

   **Input**

   `grid = [[2,1,1],[1,1,0],[0,1,1]]`

   **Output**

   `4`

   **Problem:** Return the minutes for all reachable fresh oranges to rot as rot spreads to adjacent cells each minute, or -1 if some remain fresh.

---

### Backtracking on Grid

**Priority:** Should  
**Core technique:** Backtracking on Grid

1. **Word Search**  
   _Medium_

   **Input**

   `board=[["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word="ABCCED"`

   **Output**

   `true`

   **Problem:** Check whether the word follows adjacent horizontal or vertical cells without reusing a cell.

2. **Path with Maximum Gold**  
   _Medium_

   **Input**

   `grid=[[0,6,0],[5,8,7],[0,9,0]]`

   **Output**

   `24`

   **Problem:** Find the maximum gold collectable on a path of positive cells without visiting any cell twice.

3. **Unique Paths III**  
   _Hard_

   **Input**

   `grid=[[1,0,0,0],[0,0,0,0],[0,0,2,-1]]`

   **Output**

   `2`

   **Problem:** Count start-to-end paths that visit every non-obstacle cell exactly once.

---

### Grid DP / Shortest Path

**Priority:** Advanced  
**Core technique:** Grid DP / Shortest Path

1. **Unique Paths**  
   _Medium_

   **Input**

   `m=3, n=7`

   **Output**

   `28`

   **Problem:** Count paths across an m-by-n grid using only right and down moves.

2. **Minimum Path Sum**  
   _Medium_

   **Input**

   `grid=[[1,3,1],[1,5,1],[4,2,1]]`

   **Output**

   `7`

   **Problem:** Find the smallest path sum from top-left to bottom-right using right/down steps.

3. **Shortest Path in Binary Matrix**  
   _Medium_

   **Input**

   `grid=[[0,1],[1,0]]`

   **Output**

   `2`

   **Problem:** Return the shortest clear path from top-left to bottom-right using all eight neighboring directions.

4. **Unique Paths II**  
   _Medium_

   **Input**

   `obstacleGrid=[[0,0,0],[0,1,0],[0,0,0]]`

   **Output**

   `2`

   **Problem:** Count right-and-down paths through the grid while avoiding blocked cells.

5. **Minimum Falling Path Sum**  
   _Medium_

   **Input**

   `matrix=[[2,1,3],[6,5,4],[7,8,9]]`

   **Output**

   `13`

   **Problem:** Find the least sum from the top row to the bottom, moving at most one column per row.

6. **Number of Increasing Paths in a Grid**  
   _Medium_

   **Input**

   `grid=[[1,1],[3,4]]`

   **Output**

   `8`

   **Problem:** Count nonempty paths of strictly increasing values using orthogonal moves.

7. **Maximal Rectangle**  
   _Hard_

   **Input**

   `matrix=[["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]`

   **Output**

   `6`

   **Problem:** Return the largest area of an all-ones rectangle in the binary matrix.

---

### Simulation

**Priority:** Must  
**Core technique:** Simulation

1. **Toeplitz Matrix**  
   _Easy_

   **Input**

   `matrix=[[1,2,3,4],[5,1,2,3],[9,5,1,2]]`

   **Output**

   `true`

   **Problem:** Check whether every top-left-to-bottom-right diagonal has a single repeated value.

2. **Lucky Numbers in a Matrix**  
   _Easy_

   **Input**

   `matrix = [[3,7,8],[9,11,13],[15,16,17]]`

   **Output**

   `[15]`

   **Problem:** Return entries that are the minimum in their row and the maximum in their column.

3. **Reshape the Matrix**  
   _Easy_

   **Input**

   `mat=[[1,2],[3,4]], r=1, c=4`

   **Output**

   `[[1,2,3,4]]`

   **Problem:** Rearrange values in row-major order, returning the original matrix if cell counts differ.

4. **Pascal's Triangle**  
   _Easy_

   **Input**

   `numRows=5`

   **Output**

   `[[1],[1,1],[1,2,1],[1,3,3,1],[1,4,6,4,1]]`

   **Problem:** Generate the first numRows rows of Pascal's triangle.

5. **Pascal's Triangle II**  
   _Easy_

   **Input**

   `rowIndex=3`

   **Output**

   `[1,3,3,1]`

   **Problem:** Return the specified zero-indexed row of Pascal's triangle.

6. **Valid Sudoku**  
   _Medium_

   **Input**

   `board=[["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]`

   **Output**

   `true`

   **Problem:** Check that each filled digit occurs at most once in every row, column, and 3-by-3 box.

7. **Spiral Matrix III**  
   _Medium_

   **Input**

   `rows=1, cols=4, rStart=0, cStart=0`

   **Output**

   `[[0,0],[0,1],[0,2],[0,3]]`

   **Problem:** List all matrix coordinates in outward clockwise spiral order from the start cell.

---

### Islands & Regions

**Priority:** Should  
**Core technique:** Islands & Regions

1. **Island Perimeter**  
   _Easy_

   **Input**

   `grid=[[0,1,0,0],[1,1,1,0],[0,1,0,0],[1,1,0,0]]`

   **Output**

   `16`

   **Problem:** Compute the exposed perimeter of land cells, accounting for shared edges.

2. **Flood Fill**  
   _Easy_

   **Input**

   `image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2`

   **Output**

   `[[2,2,2],[2,2,0],[2,0,1]]`

   **Problem:** Recolor the 4-directionally connected component containing (sr,sc) with color.

3. **Number of Closed Islands**  
   _Medium_

   **Input**

   `grid=[[1,1,1],[1,0,1],[1,1,1]]`

   **Output**

   `1`

   **Problem:** Count groups of zero cells enclosed by ones and not touching the grid boundary.

4. **Number of Enclaves**  
   _Medium_

   **Input**

   `grid=[[0,0,0,0],[1,0,1,0],[0,1,1,0],[0,0,0,0]]`

   **Output**

   `3`

   **Problem:** Count land cells that cannot reach a boundary through adjacent land.

5. **Pacific Atlantic Water Flow**  
   _Medium_

   **Input**

   `heights=[[1,2]]`

   **Output**

   `[[0,1]]`

   **Problem:** Return cells from which water can flow downhill or level to both the top-left and bottom-right oceans.

6. **Number of Distinct Islands**  
   _Medium_

   **Input**

   `grid=[[1,1,0],[1,0,0],[0,0,1]]`

   **Output**

   `2`

   **Problem:** Count island shapes distinct up to translation, with orthogonal land connectivity.

7. **Count Sub Islands**  
   _Medium_

   **Input**

   `grid1=[[1,1,1,0],[0,0,1,0],[0,1,1,0]], grid2=[[1,1,1,0],[0,0,1,0],[0,1,0,0]]`

   **Output**

   `2`

   **Problem:** Count second-grid islands whose every land cell overlaps land in the first grid.

8. **Number of Islands**  
   _Medium_

   **Input**

   `grid = [["1","1","0"],["0","1","0"],["1","0","1"]]`

   **Output**

   `3`

   **Problem:** Count connected components of land cells, where adjacency is horizontal or vertical.

9. **Surrounded Regions**  
   _Medium_

   **Input**

   `board=[["X","X","X","X"],["X","O","O","X"],["X","X","O","X"],["X","O","X","X"]]`

   **Output**

   `[["X","X","X","X"],["X","X","X","X"],["X","X","X","X"],["X","O","X","X"]]`

   **Problem:** Flip each O-region that is not connected to the board boundary into X.

10. **Making A Large Island**  
   _Hard_

   **Input**

   `grid=[[1,0],[0,1]]`

   **Output**

   `3`

   **Problem:** Change at most one water cell to land and return the largest resulting island area.

---

### Grid Shortest Path

**Priority:** Should  
**Core technique:** Grid Shortest Path

1. **Shortest Bridge**  
   _Medium_

   **Input**

   `grid=[[0,1],[1,0]]`

   **Output**

   `1`

   **Problem:** Find the minimum water cells to flip to connect the two islands.

2. **Minimum Knight Moves**  
   _Medium_

   **Input**

   `x=5, y=5`

   **Output**

   `4`

   **Problem:** Return the fewest knight moves from the origin to the target on an unbounded board.

3. **Nearest Exit from Entrance in Maze**  
   _Medium_

   **Input**

   `maze=[["+","+",".","+"],[".",".",".","+"],["+","+","+","."]], entrance=[1,2]`

   **Output**

   `1`

   **Problem:** Find the fewest steps from the entrance to an open boundary cell, excluding the entrance itself.

4. **The Maze**  
   _Medium_

   **Input**

   `maze=[[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start=[0,4], destination=[4,4]`

   **Output**

   `true`

   **Problem:** Check if a ball that rolls until blocked can stop at the destination.

5. **Cut Off Trees for Golf Event**  
   _Hard_

   **Input**

   `forest=[[1,2,3],[0,0,4],[7,6,5]]`

   **Output**

   `6`

   **Problem:** Cut trees by increasing height using shortest walks through nonzero cells, or return -1 if unreachable.

---

### Hard Matrix

**Priority:** Advanced  
**Core technique:** Hard Matrix

1. **Longest Increasing Path in a Matrix**  
   _Hard_

   **Input**

   `matrix=[[9,9,4],[6,6,8],[2,1,1]]`

   **Output**

   `4`

   **Problem:** Return the longest orthogonal path with strictly increasing cell values.

2. **Dungeon Game**  
   _Hard_

   **Input**

   `dungeon=[[-2,-3,3],[-5,-10,1],[10,30,-5]]`

   **Output**

   `7`

   **Problem:** Find the minimum starting health needed to reach the bottom-right while health remains positive.

3. **Cherry Pickup**  
   _Hard_

   **Input**

   `grid = [[0,1,-1],[1,0,-1],[1,1,1]]`

   **Output**

   `5`

   **Problem:** Find the maximum cherries collected on a valid top-left-to-bottom-right trip and its return along valid grid moves; blocked cells cannot be entered.

4. **Number of Submatrices That Sum to Target**  
   _Hard_

   **Input**

   `matrix=[[0,1,0],[1,1,1],[0,1,0]], target=0`

   **Output**

   `4`

   **Problem:** Count rectangular submatrices whose entries sum to the target.

5. **Max Sum of Rectangle No Larger Than K**  
   _Hard_

   **Input**

   `matrix=[[1,0,1],[0,-2,3]], k=2`

   **Output**

   `2`

   **Problem:** Return the largest rectangular submatrix sum that is no greater than k.

6. **Sliding Puzzle**  
   _Hard_

   **Input**

   `board=[[1,2,3],[4,0,5]]`

   **Output**

   `1`

   **Problem:** Return minimum moves to reach [[1,2,3],[4,5,0]], or -1 if unsolvable.

---

## 4. HashMap / HashSet

_95 problem entries_

### Complement Lookup

**Priority:** Must  
**Core technique:** Complement Lookup

1. **Two Sum**  
   _Easy_

   **Input**

   `nums = [2,7,11,15], target = 9`

   **Output**

   `[0,1]`

   **Problem:** Return the two distinct indices whose values add to the target; exactly one answer is guaranteed.

2. **Two Sum IV**  
   _Easy_

   **Input**

   `root = [5,3,6,2,4,null,7], k = 9`

   **Output**

   `true`

   **Problem:** Check whether a BST contains two values whose sum is the target k.

3. **4Sum II**  
   _Medium_

   **Input**

   `A = [1,2], B = [-2,-1], C = [-1,2], D = [0,2]`

   **Output**

   `2`

   **Problem:** Count index quadruples, one from each array, whose four values sum to zero.

4. **Pairs of Songs Divisible by 60**  
   _Medium_

   **Input**

   `time = [30,20,150,100,40]`

   **Output**

   `3`

   **Problem:** Count pairs of song lengths whose combined total is divisible by 60.

5. **Number of Pairs of Interchangeable Rectangles**  
   _Medium_

   **Input**

   `rectangles = [[4,8],[3,6],[6,8],[10,20]]`

   **Output**

   `6`

   **Problem:** Count pairs of rectangles whose width-to-height ratios are equal.

---

### Duplicate Detection

**Priority:** Must  
**Core technique:** Duplicate Detection

1. **Contains Duplicate**  
   _Easy_

   **Input**

   `nums = [1,2,3,1]`

   **Output**

   `true`

   **Problem:** Determine whether any value appears at least twice in the array.

2. **Contains Duplicate II**  
   _Easy_

   **Input**

   `nums = [1,2,3,1], k = 3`

   **Output**

   `true`

   **Problem:** Check whether equal values occur at two indices no more than k positions apart.

3. **Happy Number**  
   _Easy_

   **Input**

   `n=19`

   **Output**

   `true`

   **Problem:** Repeatedly replace n with the sum of squared digits and check whether the process reaches one.

4. **Intersection of Two Arrays**  
   _Easy_

   **Input**

   `nums1 = [1,2,2,1], nums2 = [2,2]`

   **Output**

   `[2]`

   **Problem:** Return the distinct values present in both arrays.

---

### Grouping

**Priority:** Should  
**Core technique:** Grouping

1. **Check Distances Between Same Letters**  
   _Easy_

   **Input**

   `s = "abacb", distance = [1,2,3,4,5,6,7,8,9,10]`

   **Output**

   `true`

   **Problem:** Verify that every pair of identical letters is separated by exactly the specified number of positions.

2. **Check if Number Has Equal Digit Count and Digit Value**  
   _Easy_

   **Input**

   `num = "1210"`

   **Output**

   `true`

   **Problem:** Return true when each distinct digit appears exactly as many times as its value indicates.

3. **Check if the Sentence Is Pangram**  
   _Easy_

   **Input**

   `sentence = "thequickbrownfoxjumpsoverthelazydog"`

   **Output**

   `true`

   **Problem:** Check whether the sentence includes every lowercase English letter at least once.

4. **Check Whether Two Strings are Almost Equivalent**  
   _Easy_

   **Input**

   `word1="aaaa", word2="bccb"`

   **Output**

   `false`

   **Problem:** Check whether each lowercase letter frequency differs by at most three.

5. **Count Common Words With One Occurrence**  
   _Easy_

   **Input**

   `words1 = ["leetcode","is","amazing","as","is"], words2 = ["amazing","leetcode","is"]`

   **Output**

   `2`

   **Problem:** Count words that occur exactly once in each of the two lists.

6. **Count Odd Letters from Number**  
   _Easy_

   **Input**

   `n = 123456`

   **Output**

   `3`

   **Problem:** Count how many digits in the number are odd.

7. **Count Residue Prefixes**  
   _Easy_

   **Input**

   `nums = [2,3,5,7]`

   **Output**

   `3`

   **Problem:** Count prefix sums that are congruent to a residue class modulo a fixed value.

8. **Count the Number of Special Characters I**  
   _Easy_

   **Input**

   `word="aaAbc"`

   **Output**

   `1`

   **Problem:** Count letters appearing in both lowercase and uppercase forms.

9. **Count Vowel Substrings of a String**  
   _Easy_

   **Input**

   `word="aeiouu"`

   **Output**

   `2`

   **Problem:** Count substrings containing only vowels and all five vowel types.

10. **Coupon Code Validator**  
   _Easy_

   **Input**

   `code = ["SAVE10",""], businessLine = ["electronics","grocery"], isActive = [true,true]`

   **Output**

   `["SAVE10"]`

   **Problem:** Keep active coupons with nonempty alphanumeric-or-underscore codes and an allowed business line, then return their codes in the specified business-line and lexicographic order.

11. **Decode the Message**  
   _Easy_

   **Input**

   `key="the quick brown fox jumps over the lazy dog", message="vkbs bs t suepuv"`

   **Output**

   `"this is a secret"`

   **Problem:** Use each key letter's first appearance to define a substitution alphabet, then decode the message.

12. **Destination City**  
   _Easy_

   **Input**

   `paths = [["London","New York"],["New York","Lima"],["Lima","Sao Paulo"]]`

   **Output**

   `"Sao Paulo"`

   **Problem:** Return the city that is never a starting point in a list of travel routes.

13. **Existence of a Substring in a String and Its Reverse**  
   _Easy_

   **Input**

   `s = "abcd"`

   **Output**

   `false`

   **Problem:** Return true if a length-two substring of s also occurs in reverse order within s.

14. **Filter Characters by Frequency**  
   _Easy_

   **Input**

   `s = "eceba", k = 2`

   **Output**

   `"eeb"`

   **Problem:** Keep only characters whose frequency is at least k, preserving their original order.

15. **Group Anagrams**  
   _Medium_

   **Input**

   `strs = ["eat","tea","tan","ate","nat","bat"]`

   **Output**

   `[["bat"],["nat","tan"],["ate","eat","tea"]]`

   **Problem:** Group together words that contain the same multiset of letters.

16. **Group Shifted Strings**  
   _Medium_

   **Input**

   `strings = ["abc","bcd","acef","xyz","az","ba","a","z"]`

   **Output**

   `[["abc","bcd","xyz"],["az","ba"],["acef"],["a","z"]]`

   **Problem:** Group strings that share the same sequence of cyclic alphabet shifts.

17. **Find Duplicate File in System**  
   _Medium_

   **Input**

   `paths=["root/a 1.txt(abcd) 2.txt(efgh)","root/c 3.txt(abcd)"]`

   **Output**

   `[["root/a/1.txt","root/c/3.txt"]]`

   **Problem:** Group file paths with identical contents and return groups containing duplicates.

18. **Find All Anagrams in a String**  
   _Medium_

   **Input**

   `s="cbaebabacd", p="abc"`

   **Output**

   `[0,6]`

   **Problem:** Return starting indices of windows in s that are anagrams of p.

19. **Group the People Given the Group Size They Belong To**  
   _Medium_

   **Input**

   `groupSizes = [3,3,3,3,3,1,3]`

   **Output**

   `[[5],[0,1,2,3,4,6]]`

   **Problem:** Partition people with the same group size into groups of exactly that size.

20. **Uncommon Words from Two Sentences**  
   _Medium_

   **Input**

   `s1="this apple is sweet", s2="this apple is sour"`

   **Output**

   `["sweet","sour"]`

   **Problem:** Return words appearing exactly once in the combined sentences.

21. **Find Players With Zero or One Losses**  
   _Medium_

   **Input**

   `matches=[[1,3],[2,3],[3,6],[5,6],[5,7],[4,5],[4,8],[4,9],[10,4]]`

   **Output**

   `[[1,2,10],[4,5,7,8]]`

   **Problem:** Return sorted player lists for those with zero losses and exactly one loss.

---

### Prefix Sum + HashMap

**Priority:** Should  
**Core technique:** Prefix Sum + HashMap

1. **Check if All the Integers in a Range Are Covered**  
   _Easy_

   **Input**

   `ranges=[[1,2],[3,4]], left=1, right=4`

   **Output**

   `true`

   **Problem:** Check that every integer from left through right belongs to at least one interval.

2. **Continuous Subarray Sum**  
   _Medium_

   **Input**

   `nums=[23,2,4,6,7], k=6`

   **Output**

   `true`

   **Problem:** Check for a contiguous subarray of length at least two with sum divisible by k.

3. **Subarray Sums Divisible by K**  
   _Medium_

   **Input**

   `nums = [4,5,0,-2,-3,1], k = 5`

   **Output**

   `7`

   **Problem:** Count contiguous subarrays whose sum is divisible by k.

4. **Longest Consecutive Sequence**  
   _Medium_

   **Input**

   `nums=[100,4,200,1,3,2]`

   **Output**

   `4`

   **Problem:** Return the length of the longest consecutive-value run, regardless of input order.

5. **Count Number of Nice Subarrays**  
   _Medium_

   **Input**

   `nums=[1,1,2,1,1], k=3`

   **Output**

   `2`

   **Problem:** Count contiguous subarrays containing exactly k odd values.

6. **Make Sum Divisible by P**  
   _Medium_

   **Input**

   `nums = [3,1,4,2], p = 6`

   **Output**

   `1`

   **Problem:** Remove the shortest contiguous subarray so the sum of the remaining elements is divisible by p; return -1 if the whole array would need removal.

7. **Contiguous Array**  
   _Medium_

   **Input**

   `nums = [0,1,0]`

   **Output**

   `2`

   **Problem:** Find the longest contiguous region containing an equal number of zeroes and ones.

8. **Subarray Sum Equals K**  
   _Medium_

   **Input**

   `nums = [1,1,1], k = 2`

   **Output**

   `2`

   **Problem:** Count contiguous subarrays whose elements sum to k.

---

### Top-K Frequency

**Priority:** Should  
**Core technique:** Top-K Frequency

1. **Top K Frequent Elements**  
   _Medium_

   **Input**

   `nums = [1,1,1,2,2,3], k = 2`

   **Output**

   `[1,2]`

   **Problem:** Return the k values with the highest occurrence counts.

2. **Sort Characters by Frequency**  
   _Medium_

   **Input**

   `s="tree"`

   **Output**

   `"eert"`

   **Problem:** Reorder characters by decreasing frequency; any ordering of ties is acceptable.

3. **Top K Frequent Words**  
   _Medium_

   **Input**

   `words = ["i","love","leetcode","i","love","coding"], k = 2`

   **Output**

   `["i","love"]`

   **Problem:** Return the k most common words, ordering tied frequencies lexicographically.

4. **K Closest Points to Origin**  
   _Medium_

   **Input**

   `points=[[1,3],[-2,2]], k=1`

   **Output**

   `[[-2,2]]`

   **Problem:** Return the k points nearest the origin by Euclidean distance; order is unrestricted.

5. **Frequency of the Most Frequent Element**  
   _Medium_

   **Input**

   `nums=[1,2,4], k=5`

   **Output**

   `3`

   **Problem:** Using at most k total increments, find the largest achievable frequency of one value.

---

### Custom Hashing / Design

**Priority:** Advanced  
**Core technique:** Custom Hashing / Design

1. **Design HashMap**  
   _Easy_

   **Input**

   `put(1,10), put(2,20), get(1), get(3), remove(2), get(2)`

   **Output**

   `null, null, 10, -1, null, -1`

   **Problem:** Implement integer-key put, get, and remove operations without relying on a built-in hash map; absent keys return -1.

2. **LRU Cache**  
   _Medium_

   **Input**

   `capacity = 2; ops = ["put(1,1)","put(2,2)","get(1)","put(3,3)","get(2)"]`

   **Output**

   `[null,null,1,null,-1]`

   **Problem:** Implement a least-recently-used cache whose get and put operations run in constant time; evict the least recently used key when full.

3. **Insert Delete GetRandom O(1)**  
   _Medium_

   **Input**

   `ops = ["insert(1)","remove(2)","insert(2)","getRandom()"]`

   **Output**

   `[true,false,true,1]`

   **Problem:** Support insertion, removal, and a uniformly random choice from current distinct values, each in average constant time.

4. **Time Based Key-Value Store**  
   _Medium_

   **Input**

   `ops = ["set(foo,bar,1)","get(foo,1)","get(foo,3)"]`

   **Output**

   `[null,"bar","bar"]`

   **Problem:** Store timestamped values by key and return the value with the greatest timestamp not exceeding a requested time, or an empty string.

5. **LFU Cache**  
   _Hard_

   **Input**

   `capacity = 2; ops = ["put(1,1)","put(2,2)","get(1)","put(3,3)","get(2)"]`

   **Output**

   `[null,null,1,null,-1]`

   **Problem:** Implement a cache that evicts the least-frequently-used key, breaking frequency ties by least-recent use.

---

### Design Basics

**Priority:** Must  
**Core technique:** Design Basics

1. **Design HashSet**  
   _Easy_

   **Input**

   `operations=["MyHashSet","add","add","contains","contains","add","contains","remove","contains"], values=[[],[1],[2],[1],[3],[2],[2],[2],[2]]`

   **Output**

   `[null,null,null,true,false,null,true,null,false]`

   **Problem:** Implement integer set insertion, removal, and membership; duplicate insertion has no effect.

2. **Logger Rate Limiter**  
   _Easy_

   **Input**

   `operations=["Logger","shouldPrintMessage","shouldPrintMessage","shouldPrintMessage","shouldPrintMessage","shouldPrintMessage","shouldPrintMessage"], calls=[[],[1,"foo"],[2,"bar"],[3,"foo"],[8,"bar"],[10,"foo"],[11,"foo"]]`

   **Output**

   `[null,true,true,false,false,false,true]`

   **Problem:** Allow a message only when at least ten seconds have passed since its previous accepted print.

3. **Two Sum III - Data structure design**  
   _Medium_

   **Input**

   `operations=["TwoSum","add","add","find","find"], values=[[],[1],[3],[4],[7]]`

   **Output**

   `[null,null,null,true,false]`

   **Problem:** Store added numbers and answer whether any pair sums to the requested target.

4. **Design Underground System**  
   _Medium_

   **Input**

   `operations=["UndergroundSystem","checkIn","checkOut","getAverageTime"], calls=[[],[45,"Leyton",3],[45,"Waterloo",15],["Leyton","Waterloo"]]`

   **Output**

   `[null,null,null,12.0]`

   **Problem:** Record passenger trips and return the average time for a station-to-station route.

5. **Encode and Decode TinyURL**  
   _Medium_

   **Input**

   `url = "https://example.com/page"; short = encode(url); result = decode(short)`

   **Output**

   `"https://example.com/page"`

   **Problem:** Design an encoder and decoder such that decoding an encoded URL restores the original URL.

---

### Counting

**Priority:** Must  
**Core technique:** Counting

1. **Sum of Unique Elements**  
   _Easy_

   **Input**

   `nums=[1,2,3,2]`

   **Output**

   `4`

   **Problem:** Sum the values that occur exactly once.

2. **Find the Difference**  
   _Easy_

   **Input**

   `s="abcd", t="abcde"`

   **Output**

   `"e"`

   **Problem:** Return the extra character in t after its characters were shuffled and one character was added.

3. **Jewels and Stones**  
   _Easy_

   **Input**

   `jewels="aA", stones="aAAbbbb"`

   **Output**

   `3`

   **Problem:** Count stones whose character is listed as a jewel.

4. **Minimum Index Sum of Two Lists**  
   _Easy_

   **Input**

   `list1=["Shogun","Tapioca Express","Burger King","KFC"], list2=["Piatti","The Grill at Torrey Pines","Hungry Hunter Steakhouse","Shogun"]`

   **Output**

   `["Shogun"]`

   **Problem:** Return common restaurants whose two list indices have the minimum sum.

5. **Best Poker Hand**  
   _Easy_

   **Input**

   `ranks=[13,2,3,1,9], suits=["a","a","a","a","a"]`

   **Output**

   `"Flush"`

   **Problem:** Classify the best available hand as flush, three of a kind, pair, or high card.

6. **Check Array Formation Through Concatenation**  
   _Easy_

   **Input**

   `arr=[85], pieces=[[85]]`

   **Output**

   `true`

   **Problem:** Check whether pieces can be reordered and concatenated to form arr without reordering within a piece.

7. **Check if an Array Is Consecutive**  
   _Easy_

   **Input**

   `nums=[1,3,4,2]`

   **Output**

   `true`

   **Problem:** Check whether the array contains each integer in its minimum-to-maximum range exactly once.

8. **Check if Any Element Has Prime Frequency**  
   _Easy_

   **Input**

   `nums=[1,1,2,2,2]`

   **Output**

   `true`

   **Problem:** Return true if some value occurs a prime number of times.

9. **Check if Array is Good**  
   _Easy_

   **Input**

   `nums=[1,1,2,2,3,4,4]`

   **Output**

   `true`

   **Problem:** Check that values below the maximum occur twice and the maximum occurs once.

10. **Check if The Number is Fascinating**  
   _Easy_

   **Input**

   `n=192`

   **Output**

   `true`

   **Problem:** Check whether n, 2n, and 3n together contain digits 1 through 9 exactly once.

11. **Count Distinct Numbers on Board**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `5`

   **Problem:** Starting with n on a board, repeatedly add x-1 for every present x greater than 1; return the eventual number of distinct values.

12. **Count Integers Appearing in a Single Block**  
   _Easy_

   **Input**

   `nums = [1,2,2,1]`

   **Output**

   `1`

   **Problem:** Count the distinct values whose occurrences in the array form exactly one contiguous block.

13. **Count Largest Group**  
   _Easy_

   **Input**

   `n=13`

   **Output**

   `4`

   **Problem:** Group values from 1 to n by digit sum and count the largest groups tied in size.

14. **Count Number of Pairs With Absolute Difference K**  
   _Easy_

   **Input**

   `nums=[1,2,2,1], k=1`

   **Output**

   `4`

   **Problem:** Count index pairs whose values differ by exactly k.

15. **Count Pairs That Form a Complete Day I**  
   _Easy_

   **Input**

   `hours=[12,12,30,24,24]`

   **Output**

   `2`

   **Problem:** Count pairs of durations whose sum is divisible by 24.

16. **Count Special Quadruplets**  
   _Easy_

   **Input**

   `nums=[1,2,3,6]`

   **Output**

   `1`

   **Problem:** Count index quadruples i<j<k<l where nums[i]+nums[j]+nums[k]=nums[l].

17. **Count Values With Equally Spaced Occurrences I**  
   _Easy_

   **Input**

   `nums = [1,8,1,5,1,5,8,5]`

   **Output**

   `2`

   **Problem:** Count distinct values that occur exactly three times, with their three array indices equally spaced.

18. **Counting Elements**  
   _Easy_

   **Input**

   `nums=[1,2,3]`

   **Output**

   `2`

   **Problem:** Count values x for which x+1 also occurs in the array.

19. **Digit Frequency Score**  
   _Easy_

   **Input**

   `n = 122`

   **Output**

   `5`

   **Problem:** For every decimal digit in n, multiply its value by how many times it occurs, then return the sum of those products.

20. **Distribute Candies**  
   _Easy_

   **Input**

   `candyType=[1,1,2,2,3,3]`

   **Output**

   `3`

   **Problem:** Return the maximum number of distinct types possible in a half-size share.

21. **Fair Candy Swap**  
   _Easy_

   **Input**

   `aliceSizes=[1,1], bobSizes=[2,2]`

   **Output**

   `[1,2]`

   **Problem:** Return one pair of sizes to swap so both people have equal total candy.

22. **Find Anagram Mappings**  
   _Easy_

   **Input**

   `nums1=[12,28,46,32,50], nums2=[50,12,32,46,28]`

   **Output**

   `[1,4,3,2,0]`

   **Problem:** For each nums1 value, return an index where that value appears in nums2.

23. **Find Common Elements Between Two Arrays**  
   _Easy_

   **Input**

   `nums1 = [4,3,2,3,1], nums2 = [2,2,5,2,3,6]`

   **Output**

   `[3,4]`

   **Problem:** Return two counts: how many elements of nums1 occur in nums2, and how many elements of nums2 occur in nums1; repeated elements are counted.

24. **Find Lucky Integer in an Array**  
   _Easy_

   **Input**

   `arr=[2,2,3,4]`

   **Output**

   `2`

   **Problem:** Return the largest value whose frequency equals its value, or -1 if absent.

25. **Bulls and Cows**  
   _Medium_

   **Input**

   `secret="1807", guess="7810"`

   **Output**

   `"1A3B"`

   **Problem:** Report exact-position matches as bulls and other shared digits as cows, counting duplicates only as often as present.

---

### Window & Subarray

**Priority:** Should  
**Core technique:** Window & Subarray

1. **Maximum Size Subarray Sum Equals k**  
   _Medium_

   **Input**

   `nums=[1,-1,5,-2,3], k=3`

   **Output**

   `4`

   **Problem:** Return the longest contiguous subarray whose sum equals k.

2. **Binary Subarrays With Sum**  
   _Medium_

   **Input**

   `nums=[1,0,1,0,1], goal=2`

   **Output**

   `4`

   **Problem:** Count contiguous binary-array subarrays whose sum is goal.

3. **Make Sum Divisible by P**  
   _Medium_

   **Input**

   `nums=[3,1,4,2], p=6`

   **Output**

   `1`

   **Problem:** Remove the shortest subarray so the remaining sum is divisible by p.

4. **Subarrays with K Different Integers**  
   _Hard_

   **Input**

   `nums=[1,2,1,2,3], k=2`

   **Output**

   `7`

   **Problem:** Count contiguous subarrays containing exactly k distinct values.

---

### Pairs & Triplets

**Priority:** Should  
**Core technique:** Pairs & Triplets

1. **4Sum**  
   _Medium_

   **Input**

   `nums=[-2,-1,0,0,1,2], target=0`

   **Output**

   `[[-2,-1,1,2],[-2,0,0,2]]`

   **Problem:** Return unique quadruplets whose values sum to target.

2. **3Sum Closest**  
   _Medium_

   **Input**

   `nums=[-1,2,1,-4], target=1`

   **Output**

   `2`

   **Problem:** Return the sum of three values closest to target.

3. **Brick Wall**  
   _Medium_

   **Input**

   `wall = [[1,2,2,1],[3,1,2],[1,3,2],[2,4],[3,1,2],[1,3,1,1]]`

   **Output**

   `2`

   **Problem:** Choose a vertical line through the wall that crosses the fewest bricks; do not count the wall?s outer edges.

4. **Number of Boomerangs**  
   _Medium_

   **Input**

   `points = [[0,0],[1,0],[2,0]]`

   **Output**

   `2`

   **Problem:** Count ordered triples of distinct points whose first and second points are equally distant from the third.

5. **Max Number of K-Sum Pairs**  
   _Medium_

   **Input**

   `nums = [1,2,3,4], k = 5`

   **Output**

   `2`

   **Problem:** Remove the maximum number of disjoint pairs whose elements sum to k.

6. **Four Sum**  
   _Medium_

   **Input**

   `nums = [1,0,-1,0,-2,2], target = 0`

   **Output**

   `[[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]`

   **Problem:** Return each distinct value quadruplet whose four elements sum to target.

7. **Number of Good Pairs**  
   _Medium_

   **Input**

   `nums = [1,2,3,1,1,3]`

   **Output**

   `4`

   **Problem:** Count index pairs (i,j) with i less than j and nums[i] equal to nums[j].

8. **Pairs of Songs With Total Durations Divisible by 60**  
   _Medium_

   **Input**

   `time = [30,20,150,100,40]`

   **Output**

   `3`

   **Problem:** Count index pairs whose song durations add to a multiple of 60.

9. **Count Pairs Whose Sum Is Less than Target**  
   _Medium_

   **Input**

   `nums = [-1,1,2,3,1], target = 2`

   **Output**

   `3`

   **Problem:** Count index pairs i less than j whose values sum to less than target.

---

### Hard Hashing

**Priority:** Advanced  
**Core technique:** Hard Hashing

1. **Design Twitter**  
   _Medium_

   **Input**

   `ops = ["post(1,5)","getNewsFeed(1)","follow(1,2)","post(2,6)","getNewsFeed(1)"]`

   **Output**

   `[null,[5],null,null,[6,5]]`

   **Problem:** Design a microblog that supports posting, following, unfollowing, and returning up to ten most recent tweets from a user and followed accounts.

2. **Max Points on a Line**  
   _Hard_

   **Input**

   `points = [[1,1],[2,2],[3,3]]`

   **Output**

   `3`

   **Problem:** Return the largest number of input points lying on one straight line.

3. **All O’one Data Structure**  
   _Hard_

   **Input**

   `ops = ["inc(hello)","inc(hello)","inc(leet)","getMaxKey()","getMinKey()"]`

   **Output**

   `[null,null,null,"hello","leet"]`

   **Problem:** Maintain string counts with increment, decrement, and retrieval of any key having the minimum or maximum count, all in constant time.

4. **Find Duplicate Subtrees**  
   _Hard_

   **Input**

   `root = [1,2,3,4,null,2,4,null,null,4]`

   **Output**

   `[[2,4],[4]]`

   **Problem:** Return one root for every distinct subtree structure and value pattern that occurs more than once.

---

## 5. Linked List

_68 problem entries_

### Traversal & Basics

**Priority:** Must  
**Core technique:** Traversal & Basics

1. **Middle of the Linked List**  
   _Easy_

   **Input**

   `head = [1,2,3,4,5]`

   **Output**

   `[3,4,5]`

   **Problem:** Return the node at the midpoint of a singly linked list. If the list has an even number of nodes, return the second of its two middle nodes.

2. **Delete Node in a Linked List**  
   _Easy_

   **Input**

   `head = [4,5,1,9], node = 5`

   **Output**

   `[4,1,9]`

   **Problem:** Delete the given node from the linked list without changing any other nodes and return the updated list head.

3. **Remove Linked List Elements**  
   _Easy_

   **Input**

   `head = [1,2,6,3,4,5,6], val = 6`

   **Output**

   `[1,2,3,4,5]`

   **Problem:** Remove every node whose value equals val, preserving the order of all remaining nodes.

4. **Intersection of Two Linked Lists**  
   _Easy_

   **Input**

   `listA = [4,1,8,4,5], listB = [5,6,1,8,4,5], skipA = 2, skipB = 3, intersectVal = 8`

   **Output**

   `Intersected at node with value 8`

   **Problem:** Find the node object at which two singly linked lists join, or report that they have no shared node. Equal values alone do not establish an intersection.

5. **Remove Duplicates from Sorted List**  
   _Easy_

   **Input**

   `head = [1,1,2]`

   **Output**

   `[1,2]`

   **Problem:** Delete duplicate values from a sorted singly linked list while keeping only one copy of each distinct number.

6. **Convert Doubly Linked List to Array I**  
   _Easy_

   **Input**

   `head = 1 <-> 2 <-> 3`

   **Output**

   `[1, 2, 3]`

   **Problem:** Traverse the doubly linked list from its head and return the node values in an array.

7. **Delete N Nodes After M Nodes of a Linked List**  
   _Easy_

   **Input**

   `head = [1,2,3,4,5,6,7,8,9,10,11,12,13], m = 2, n = 3`

   **Output**

   `[1,2,6,7,11,12]`

   **Problem:** After every block of m nodes, remove the next n nodes and keep the remaining list in order.

8. **Linked List Frequency**  
   _Easy_

   **Input**

   `head = [1, 1, 2, 1]`

   **Output**

   `[3, 1]`

   **Problem:** Create a new linked list whose values are the frequencies of the distinct values in the original list, ordered by first appearance.

9. **Minimum Pair Removal to Sort Array I**  
   _Easy_

   **Input**

   `nums = [5, 2, 3, 1]`

   **Output**

   `2`

   **Problem:** Repeatedly merge an adjacent pair with the smallest sum until the array is non-decreasing; return the number of merges.

10. **Winner of the Linked List Game**  
   _Easy_

   **Input**

   `head = [2,1,4,5]`

   **Output**

   `Tie`

   **Problem:** Compare adjacent pairs and identify which position wins more often, or report a tie.

11. **Delete the Middle Node of a Linked List**  
   _Medium_

   **Input**

   `head = [1,2,3,4]`

   **Output**

   `[1,2,4]`

   **Problem:** Remove the middle node of a singly linked list, using the second middle node when the list length is even.

12. **Swapping Nodes in a Linked List**  
   _Medium_

   **Input**

   `head = [1,2,3,4,5], k = 2`

   **Output**

   `[1,4,3,2,5]`

   **Problem:** Swap the kth node from the start with the kth node from the end, counting from one.

13. **Split Linked List in Parts**  
   _Medium_

   **Input**

   `head = [1,2,3], k = 5`

   **Output**

   `[[1],[2],[3],[],[]]`

   **Problem:** Split the list into k nearly equal parts while preserving node order and leaving empty parts at the end.

14. **Convert Doubly Linked List to Array II**  
   _Medium_

   **Input**

   `head = 1 <-> 2 <-> 3 <-> 4`

   **Output**

   `[1, 2, 3, 4]`

   **Problem:** Return the values encountered by traversing the given doubly linked list from its head.

15. **Delete Nodes From Linked List Present in Array**  
   _Medium_

   **Input**

   `head = [1,2,3,4,5,6], toDelete = [1,3,5]`

   **Output**

   `[2,4,6]`

   **Problem:** Remove every node whose value appears in the deletion array while preserving the order of the remaining nodes.

16. **Design Most Recently Used Queue**  
   _Medium_

   **Input**

   `n = 7, queries = [3]`

   **Output**

   `[3]`

   **Problem:** Start with the queue [1,2,...,n]; for each query, return the value at its 1-based position and move that value to the back.

17. **Find the Minimum and Maximum Number of Nodes Between Critical Points**  
   _Medium_

   **Input**

   `head = [5,3,1,2,5,1,2]`

   **Output**

   `[1,3]`

   **Problem:** Return minimum and maximum gaps between interior local extrema; return [-1,-1] if fewer than two exist.

---

### Reversal

**Priority:** Must  
**Core technique:** Reversal

1. **Reverse Linked List**  
   _Easy_

   **Input**

   `head = [1,2,3,4,5]`

   **Output**

   `[5,4,3,2,1]`

   **Problem:** Reverse the links in a singly linked list and return its new head.

2. **Palindrome Linked List**  
   _Easy_

   **Input**

   `head = [1,2,2,1]`

   **Output**

   `true`

   **Problem:** Check whether values read from head to tail equal those read from tail to head.

3. **Reverse Linked List II**  
   _Medium_

   **Input**

   `head = [1,2,3,4,5], left = 2, right = 4`

   **Output**

   `[1,4,3,2,5]`

   **Problem:** Reverse nodes from positions left through right while preserving the rest of the list.

4. **Reverse Linked List in Groups of Given Size**  
   _Medium_

   **Input**

   `head = [1, 2, 3, 4], k = 2`

   **Output**

   `[2, 1, 4, 3]`

   **Problem:** Reverse each consecutive group of k nodes in the linked list.

5. **Swap Nodes in Pairs**  
   _Medium_

   **Input**

   `head = [1,2,3,4]`

   **Output**

   `[2,1,4,3]`

   **Problem:** Exchange adjacent nodes and leave an unpaired final node in place.

6. **Reverse Nodes in k-Group**  
   _Hard_

   **Input**

   `head = [1,2,3,4,5], k = 2`

   **Output**

   `[2,1,4,3,5]`

   **Problem:** Reverse full groups of k nodes; keep any shorter final group unchanged.

7. **Reverse Nodes in Even Length Groups**  
   _Hard_

   **Input**

   `head = [5, 2, 6, 3, 9, 1, 7, 3, 8, 4]`

   **Output**

   `[5, 6, 2, 3, 9, 1, 4, 8, 3, 7]`

   **Problem:** Group nodes in intended sizes 1, 2, 3, ...; reverse a group exactly when its actual size is even.

---

### Fast & Slow Pointers

**Priority:** Must  
**Core technique:** Fast & Slow Pointers

1. **Linked List Cycle**  
   _Easy_

   **Input**

   `head = [3,2,0,-4], pos = 1`

   **Output**

   `true`

   **Problem:** Determine whether following next pointers eventually revisits a node. Here pos indicates that the tail links back to the node at index 1.

2. **Remove Linked List Elements**  
   _Easy_

   **Input**

   `head = [1, 2, 6, 3, 4, 5, 6], val = 6`

   **Output**

   `[1, 2, 3, 4, 5]`

   **Problem:** Remove every node whose value equals val and return the resulting list.

3. **Palindrome Linked List**  
   _Easy_

   **Input**

   `head = [1, 2, 2, 1]`

   **Output**

   `true`

   **Problem:** Determine whether the list's values read the same from head to tail and from tail to head.

4. **Linked List Cycle II**  
   _Medium_

   **Input**

   `head = [3, 2, 0, -4], pos = 1`

   **Output**

   `node with value 2`

   **Problem:** Return the node where the cycle begins, or null if the list has no cycle; pos identifies the node joined by the tail.

5. **Remove Nth Node From End**  
   _Medium_

   **Input**

   `head = [1,2,3,4,5], n = 2`

   **Output**

   `[1,2,3,5]`

   **Problem:** Remove the node n positions from the tail and return the updated list.

6. **Reorder List**  
   _Medium_

   **Input**

   `head = [1, 2, 3, 4, 5]`

   **Output**

   `[1, 5, 2, 4, 3]`

   **Problem:** Reorder nodes in-place as first, last, second, second-last, continuing toward the center.

7. **Add Two Polynomials Represented as Linked Lists**  
   _Medium_

   **Input**

   `poly1=[[1,2],[2,1]], poly2=[[1,1],[3,0]]`

   **Output**

   `[[1,2],[3,1],[3,0]]`

   **Problem:** Add coefficient-exponent terms and combine terms sharing an exponent.

---

### Dummy Node

**Priority:** Must  
**Core technique:** Dummy Node

1. **Merge Two Sorted Lists**  
   _Easy_

   **Input**

   `list1 = [1,2,4], list2 = [1,3,4]`

   **Output**

   `[1,1,2,3,4,4]`

   **Problem:** Combine two nondecreasing linked lists into one nondecreasing list by reusing or linking their nodes.

2. **Remove Duplicates from Sorted List II**  
   _Medium_

   **Input**

   `head = [1,2,3,3,4,4,5]`

   **Output**

   `[1,2,5]`

   **Problem:** Remove every value occurring more than once from a sorted list.

3. **Partition List**  
   _Medium_

   **Input**

   `head = [1,4,3,2,5,2], x = 3`

   **Output**

   `[1,2,2,4,3,5]`

   **Problem:** Put nodes below x before the others, preserving relative order within each group.

4. **Add Two Numbers**  
   _Medium_

   **Input**

   `l1 = [2,4,3], l2 = [5,6,4]`

   **Output**

   `[7,0,8]`

   **Problem:** Add integers stored as reversed digit lists, with the ones digit at each list head.

---

### Reordering

**Priority:** Should  
**Core technique:** Reordering

1. **Reorder List**  
   _Medium_

   **Input**

   `head = [1,2,3,4]`

   **Output**

   `[1,4,2,3]`

   **Problem:** Rearrange a list in place by alternating nodes from its beginning and end: first, last, second, second-to-last, and so on.

2. **Odd Even Linked List**  
   _Medium_

   **Input**

   `head = [1,2,3,4,5,6,7,8,9]`

   **Output**

   `[1,3,5,7,9,2,4,6,8]`

   **Problem:** Rearrange the list so that all odd-indexed nodes come first, then all even-indexed nodes, while preserving order within each group.

3. **Rotate List**  
   _Medium_

   **Input**

   `head = [1,2,3,4,5], k = 2`

   **Output**

   `[4,5,1,2,3]`

   **Problem:** Rotate the linked list to the right by k positions and return its new head.

4. **Swap Nodes in Pairs**  
   _Medium_

   **Input**

   `head = [1, 2, 3, 4]`

   **Output**

   `[2, 1, 4, 3]`

   **Problem:** Swap each pair of adjacent nodes and leave an unpaired final node in place.

5. **Split Linked List in Parts**  
   _Medium_

   **Input**

   `head = [1, 2, 3], k = 5`

   **Output**

   `[[1], [2], [3], [], []]`

   **Problem:** Split the list into k consecutive parts whose sizes differ by at most one, with earlier parts larger when needed.

6. **Maximum Twin Sum of a Linked List**  
   _Medium_

   **Input**

   `head = [5,4,2,1]`

   **Output**

   `6`

   **Problem:** Pair nodes symmetrically from the two ends and return the largest pair sum.

---

### Sort & Copy

**Priority:** Should  
**Core technique:** Sort & Copy

1. **Sort List**  
   _Medium_

   **Input**

   `head = [4,2,1,3]`

   **Output**

   `[1,2,3,4]`

   **Problem:** Sort the linked list using a comparison-based strategy with O(n log n) time and O(1) extra space.

2. **Copy List with Random Pointer**  
   _Medium_

   **Input**

   `head = [[7,null],[13,0],[11,4],[10,2],[1,0]]`

   **Output**

   `[[7,null],[13,0],[11,4],[10,2],[1,0]]`

   **Problem:** Create a deep copy of a list whose nodes have next and random pointers. Each random index in the output must refer to the corresponding copied node.

3. **Flatten a Multilevel Doubly Linked List**  
   _Medium_

   **Input**

   `head = [1,2,3,7,8,11,12] (3.child=[7,8], 8.child=[11,12])`

   **Output**

   `[1,2,3,7,8,11,12]`

   **Problem:** Place each child list directly after its parent in the flattened next-pointer order.

---

### Merge K / Design

**Priority:** Advanced  
**Core technique:** Merge K / Design

1. **Merge Two Sorted Lists**  
   _Easy_

   **Input**

   `list1 = [1, 2, 4], list2 = [1, 3, 4]`

   **Output**

   `[1, 1, 2, 3, 4, 4]`

   **Problem:** Merge two sorted linked lists into one sorted list by reusing their nodes.

2. **Design Browser History**  
   _Medium_

   **Input**

   `visit(a.com), visit(b.com), back(1), forward(1)`

   **Output**

   `[ a.com, b.com, a.com, b.com ]`

   **Problem:** Model visits and backward/forward navigation; visiting a new page discards forward history.

3. **Design Linked List**  
   _Medium_

   **Input**

   `addAtHead(1), addAtTail(3), addAtIndex(1,2), get(1), deleteAtIndex(1), get(1)`

   **Output**

   `[null,null,null,2,null,3]`

   **Problem:** Support indexed reads, insertions, and deletions in a mutable linked list.

4. **Merge k Sorted Lists**  
   _Hard_

   **Input**

   `lists = [[1,4,5],[1,3,4],[2,6]]`

   **Output**

   `[1,1,2,3,4,4,5,6]`

   **Problem:** Combine sorted linked lists into one sorted list.

---

### Basics

**Priority:** Must  
**Core technique:** Basics

1. **Convert Binary Number in a Linked List to Integer**  
   _Easy_

   **Input**

   `head = [1,0,1]`

   **Output**

   `5`

   **Problem:** Read list values as binary digits from most significant to least significant.

2. **Remove Duplicates from Sorted List**  
   _Easy_

   **Input**

   `head = [1, 1, 2, 3, 3]`

   **Output**

   `[1, 2, 3]`

   **Problem:** Given a sorted list, remove repeated values so that one node per distinct value remains.

3. **Delete the Middle Node of a Linked List**  
   _Medium_

   **Input**

   `head = [1, 3, 4, 7, 1, 2, 6]`

   **Output**

   `[1, 3, 4, 1, 2, 6]`

   **Problem:** Delete the middle node, using the second middle for an even-length list; return the updated head.

4. **Swapping Nodes in a Linked List**  
   _Medium_

   **Input**

   `head = [1, 2, 3, 4, 5], k = 2`

   **Output**

   `[1, 4, 3, 2, 5]`

   **Problem:** Swap the values of the kth node from the beginning and the kth node from the end.

5. **Split Linked List in Parts**  
   _Medium_

   **Input**

   `head = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], k = 3`

   **Output**

   `[[1, 2, 3, 4], [5, 6, 7], [8, 9, 10]]`

   **Problem:** Divide the list into k consecutive parts with sizes differing by no more than one, favoring earlier parts.

---

### Arithmetic & Greedy

**Priority:** Should  
**Core technique:** Arithmetic & Greedy

1. **Add Two Numbers II**  
   _Medium_

   **Input**

   `l1 = [7,2,4,3], l2 = [5,6,4]`

   **Output**

   `[7,8,0,7]`

   **Problem:** Add integers represented by linked lists with the most significant digit first.

2. **Plus One Linked List**  
   _Medium_

   **Input**

   `head = [1,2,9]`

   **Output**

   `[1,3,0]`

   **Problem:** Add one to the decimal number whose most significant digit is at the head.

3. **Maximum Twin Sum of a Linked List**  
   _Medium_

   **Input**

   `head = [5, 4, 2, 1]`

   **Output**

   `6`

   **Problem:** For an even-length list, pair nodes equidistant from the ends and return the largest pair sum.

4. **Next Greater Node In Linked List**  
   _Medium_

   **Input**

   `head = [2,1,5]`

   **Output**

   `[5,5,0]`

   **Problem:** For each node, find the first greater value later in the list, or zero if absent.

5. **Remove Zero Sum Consecutive Nodes from Linked List**  
   _Medium_

   **Input**

   `head = [1,2,-3,3,1]`

   **Output**

   `[3,1]`

   **Problem:** Remove consecutive ranges summing to zero until no such range remains.

---

### Circular & Doubly

**Priority:** Should  
**Core technique:** Circular & Doubly

1. **Insert into a Sorted Circular Linked List**  
   _Medium_

   **Input**

   `head = [3,4,1], insertVal = 2`

   **Output**

   `[3,4,1,2] circular`

   **Problem:** Insert the value while preserving sorted cyclic order, including at the maximum-to-minimum boundary.

2. **Design Circular Deque**  
   _Medium_

   **Input**

   `operations = ["MyCircularDeque","insertLast","insertFront","getRear","isFull"], arguments = [[3],[1],[2],[],[]]`

   **Output**

   `[null,true,true,1,false]`

   **Problem:** Implement a fixed-capacity circular double-ended queue supporting insertion and deletion at both ends and front/rear queries.

3. **Convert BST to Sorted Doubly Linked List**  
   _Medium_

   **Input**

   `root = [4, 2, 5, 1, 3]`

   **Output**

   `1 <-> 2 <-> 3 <-> 4 <-> 5 (circular)`

   **Problem:** Convert a BST to a circular doubly linked list in which nodes appear in ascending order.

4. **Design Browser History**  
   _Medium_

   **Input**

   `homepage = "a.com", operations = [visit("b.com"), visit("c.com"), back(1), forward(1)]`

   **Output**

   `[null, null, null, "b.com", "c.com"]`

   **Problem:** Support visiting pages and moving backward or forward by a requested number of history steps.

5. **Design Front Middle Back Queue**  
   _Medium_

   **Input**

   `operations = ["FrontMiddleBackQueue","pushFront","pushBack","pushMiddle","popMiddle"], arguments = [[],[1],[2],[3],[]]`

   **Output**

   `[null,null,null,null,3]`

   **Problem:** Implement a deque supporting pushes and pops at the front, back, and middle; for even sizes, the middle is the frontmost middle.

6. **Flatten a Multilevel Doubly Linked List**  
   _Medium_

   **Input**

   `head = [1, 2, 3, null, null, 4, 5]`

   **Output**

   `[1, 2, 3, 4, 5]`

   **Problem:** Flatten child lists into the main doubly linked list using depth-first order, clearing child pointers.

---

### Hard Linked List

**Priority:** Advanced  
**Core technique:** Hard Linked List

1. **Insertion Sort List**  
   _Medium_

   **Input**

   `head = [4,2,1,3]`

   **Output**

   `[1,2,3,4]`

   **Problem:** Sort a linked list by inserting nodes into their correct positions in a sorted prefix.

2. **Linked List Components**  
   _Medium_

   **Input**

   `head = [0,1,2,3], nums = [0,1,3]`

   **Output**

   `2`

   **Problem:** Count maximal contiguous list segments whose values belong to the supplied set.

3. **Double a Number Represented as a Linked List**  
   _Medium_

   **Input**

   `head = [1,8,9]`

   **Output**

   `[3,7,8]`

   **Problem:** Double the integer represented by a most-significant-digit-first list.

4. **Reverse Nodes in Even Length Groups**  
   _Hard_

   **Input**

   `head = [1, 1, 0, 6]`

   **Output**

   `[1, 1, 0, 6]`

   **Problem:** Reverse only groups whose actual node count is even, with consecutive group sizes intended to be 1, 2, 3, and so on.

---

## 6. Stack

_75 problem entries_

### Matching

**Priority:** Must  
**Core technique:** Matching

1. **Valid Parentheses**  
   _Easy_

   **Input**

   `s = "()[]{}"`

   **Output**

   `true`

   **Problem:** Check whether every opening bracket is closed by the matching bracket type and all brackets are properly nested.

2. **Maximum Nesting Depth of the Parentheses**  
   _Easy_

   **Input**

   `s = "(1+(2*3)+((8)/4))+1"`

   **Output**

   `3`

   **Problem:** Return the maximum depth of nested parentheses in the string.

3. **Minimum Remove to Make Valid Parentheses**  
   _Medium_

   **Input**

   `s = "a)b(c)d"`

   **Output**

   `"ab(c)d"`

   **Problem:** Remove the minimum number of parentheses so the remaining string is balanced.

4. **Check if a Parentheses String Can Be Valid**  
   _Medium_

   **Input**

   `s = "())()", locked = "010100"`

   **Output**

   `true`

   **Problem:** Determine whether the parentheses string can be made valid by flipping some locked bracket positions.

5. **Longest Valid Parentheses**  
   _Hard_

   **Input**

   `s = ")()())"`

   **Output**

   `4`

   **Problem:** Find the length of the longest contiguous substring that forms a valid parentheses sequence.

---

### Expression

**Priority:** Must  
**Core technique:** Expression

1. **Clear Digits**  
   _Easy_

   **Input**

   `s = "cb34"`

   **Output**

   `"c"`

   **Problem:** Repeatedly remove a digit and the nearest preceding letter until all digits disappear.

2. **Minimum String Length After Removing Substrings**  
   _Easy_

   **Input**

   `s = "ABFCACDB"`

   **Output**

   `2`

   **Problem:** Repeatedly remove occurrences of "AB" or "CD" until neither substring remains, then return the remaining length.

3. **N-ary Tree Postorder Traversal**  
   _Easy_

   **Input**

   `root = [1,null,3,2,4,null,5,6]`

   **Output**

   `[5,6,3,2,4,1]`

   **Problem:** Return the node values in postorder traversal order for an n-ary tree.

4. **N-ary Tree Preorder Traversal**  
   _Easy_

   **Input**

   `root = [1,null,3,2,4,null,5,6]`

   **Output**

   `[1,3,5,6,2,4]`

   **Problem:** Return the node values in preorder traversal order for an n-ary tree.

5. **Remove All Adjacent Duplicates In String**  
   _Easy_

   **Input**

   `s = "abbaca"`

   **Output**

   `"ca"`

   **Problem:** Repeatedly delete adjacent duplicate characters until no such pair remains.

6. **Reverse Prefix of Word**  
   _Easy_

   **Input**

   `word = "abcdefd", ch = "d"`

   **Output**

   `"dcbaefd"`

   **Problem:** Reverse the prefix of the word up to and including the first occurrence of the given character.

7. **Evaluate Reverse Polish Notation**  
   _Medium_

   **Input**

   `tokens = ["2","1","+","3","*"]`

   **Output**

   `9`

   **Problem:** Evaluate an expression in postfix notation, applying each operator to the most recent operands. Division truncates toward zero.

8. **Simplify Path**  
   _Medium_

   **Input**

   `path = "/a/./b/../../c/"`

   **Output**

   `"/c"`

   **Problem:** Canonicalize a Unix-style path by resolving . and .. references and removing redundant separators.

9. **Basic Calculator II**  
   _Medium_

   **Input**

   `s = "3+2*2"`

   **Output**

   `7`

   **Problem:** Evaluate nonnegative integer arithmetic with +, -, *, and /, honoring precedence and truncating division toward zero.

10. **Basic Calculator IV**  
   _Medium_

   **Input**

   `expression = "e + 8 - a + 5", evalvars = ["e"], evalints = [1]`

   **Output**

   `["-1*a", "14"]`

   **Problem:** Evaluate a polynomial expression after substitutions and return its simplified terms ordered by degree then lexicographically.

11. **Brace Expansion**  
   _Medium_

   **Input**

   `expression = "{a,b}c{d,e}f"`

   **Output**

   `["acdf", "acef", "bcdf", "bcef"]`

   **Problem:** Expand comma-separated brace alternatives and return all resulting strings in lexicographic order.

12. **Build an Array With Stack Operations**  
   _Medium_

   **Input**

   `target = [1, 3], n = 3`

   **Output**

   `["Push", "Push", "Pop", "Push"]`

   **Problem:** Read values 1 through n in order and use Push/Pop operations to construct target, stopping once it is complete.

13. **Check If Word Is Valid After Substitutions**  
   _Medium_

   **Input**

   `s="aabcbc"`

   **Output**

   `true`

   **Problem:** Check whether removing occurrences of "abc" can reduce the full string to empty.

14. **Basic Calculator**  
   _Hard_

   **Input**

   `s = "(1+(4+5+2)-3)+(6+8)"`

   **Output**

   `23`

   **Problem:** Evaluate an integer expression with parentheses, addition, subtraction, spaces, and unary signs.

15. **Basic Calculator III**  
   _Hard_

   **Input**

   `s = "(2+(3-4)*5)"`

   **Output**

   `-3`

   **Problem:** Evaluate an expression containing non-negative integers, parentheses, addition, subtraction, multiplication, and division.

16. **Expression Add Operators**  
   _Hard_

   **Input**

   `num = "123", target = 6`

   **Output**

   `["1*2*3", "1+2+3"]`

   **Problem:** Insert binary +, -, or * between digits so the resulting expressions evaluate to target; do not reorder digits or create numbers with leading zeroes.

17. **Parsing A Boolean Expression**  
   _Hard_

   **Input**

   `expression = "!(f)"`

   **Output**

   `true`

   **Problem:** Evaluate a boolean expression containing true/false literals, negation, conjunction, disjunction, and parentheses.

---

### Monotonic Stack

**Priority:** Should  
**Core technique:** Monotonic Stack

1. **Next Greater Element I**  
   _Medium_

   **Input**

   `nums1=[4,1,2], nums2=[1,3,4,2]`

   **Output**

   `[-1,3,-1]`

   **Problem:** For each nums1 value, find the first greater value to its right in nums2 or -1.

2. **Next Greater Element II**  
   _Medium_

   **Input**

   `nums = [1,2,1]`

   **Output**

   `[2,-1,2]`

   **Problem:** Find each next greater value while treating the array as circular.

3. **Daily Temperatures**  
   _Medium_

   **Input**

   `temperatures = [73,74,75,71,69,72,76,73]`

   **Output**

   `[1,1,4,2,1,1,0,0]`

   **Problem:** For each day, report how many days pass until a strictly warmer temperature; use zero if no warmer day appears later.

4. **Online Stock Span**  
   _Medium_

   **Input**

   `prices=[100,80,60,70,60,75,85]`

   **Output**

   `[1,1,1,2,1,4,6]`

   **Problem:** For each price, count consecutive days ending today with price no greater than today's.

5. **Remove K Digits**  
   _Medium_

   **Input**

   `num = "1432219", k = 3`

   **Output**

   `"1219"`

   **Problem:** Remove exactly k digits while keeping their order so the resulting nonnegative integer is as small as possible. Return it without leading zeroes.

6. **132 Pattern**  
   _Medium_

   **Input**

   `nums = [3,1,4,2]`

   **Output**

   `true`

   **Problem:** Check for i<j<k with nums[i] < nums[k] < nums[j].

7. **Maximum Width Ramp**  
   _Medium_

   **Input**

   `nums = [6,0,8,2,1,5]`

   **Output**

   `4`

   **Problem:** Find the largest j-i for i<=j and nums[i]<=nums[j].

8. **Number of Visible People in a Queue**  
   _Medium_

   **Input**

   `heights=[10,6,8,5,11,9]`

   **Output**

   `[3,1,2,1,1,0]`

   **Problem:** For each person facing right, count visible people until the first at least as tall blocks the view.

9. **Steps to Make Array Non-decreasing**  
   _Medium_

   **Input**

   `nums=[5,3,4,4,7,3,6,11,8,5,11]`

   **Output**

   `3`

   **Problem:** Simultaneously remove values smaller than their left neighbor each round; return rounds until sorted.

10. **Final Prices With a Special Discount in a Shop**  
   _Medium_

   **Input**

   `prices=[8,4,6,2,3]`

   **Output**

   `[4,2,4,2,3]`

   **Problem:** Discount each price by the first later price no greater than it, if any.

11. **Car Fleet**  
   _Medium_

   **Input**

   `target=12, position=[10,8,0,5,3], speed=[2,4,1,1,3]`

   **Output**

   `3`

   **Problem:** Count groups reaching the target together when cars cannot pass one another.

12. **Beautiful Towers I**  
   _Medium_

   **Input**

   `maxHeights=[5,3,4,1,1]`

   **Output**

   `13`

   **Problem:** Choose a peak and lower other heights so they rise toward it and fall after it; maximize the sum.

13. **Beautiful Towers II**  
   _Medium_

   **Input**

   `maxHeights = [5, 3, 4, 1, 1]`

   **Output**

   `13`

   **Problem:** Choose a peak and adjust heights downward away from it so adjacent heights do not increase toward either end; maximize the total height.

14. **Binary Searchable Numbers in an Unsorted Array**  
   _Medium_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `3`

   **Problem:** Count elements that can be found at their original positions by binary search because all earlier values are smaller and all later values are larger.

15. **Buildings With an Ocean View**  
   _Medium_

   **Input**

   `heights=[4,2,3,1]`

   **Output**

   `[0,2,3]`

   **Problem:** Return indices taller than every building to their right.

16. **Sum of Subarray Ranges**  
   _Hard_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `4`

   **Problem:** Sum, over every nonempty contiguous subarray, of its maximum value minus its minimum value.

17. **Sum of Subarray Minimums**  
   _Hard_

   **Input**

   `arr = [3, 1, 2, 4]`

   **Output**

   `17`

   **Problem:** Sum the minimum value of every nonempty contiguous subarray, returning the result modulo 10^9 + 7.

---

### Histogram

**Priority:** Should  
**Core technique:** Histogram

1. **Largest Rectangle in Histogram**  
   _Hard_

   **Input**

   `heights = [2,1,5,6,2,3]`

   **Output**

   `10`

   **Problem:** Find the greatest rectangle area that can be formed beneath consecutive bars in a histogram.

2. **Sum of Subarray Minimums**  
   _Hard_

   **Input**

   `arr = [3, 1, 2, 4]`

   **Output**

   `17`

   **Problem:** Return the sum of the minimum element across all contiguous nonempty subarrays, modulo 10^9 + 7.

3. **Trapping Rain Water**  
   _Hard_

   **Input**

   `height=[0,1,0,2,1,0,1,3,2,1,2,1]`

   **Output**

   `6`

   **Problem:** Compute the water held between elevation bars after rain.

4. **Maximal Rectangle**  
   _Hard_

   **Input**

   `matrix=[[1,0,1,0,0],[1,0,1,1,1],[1,1,1,1,1],[1,0,0,1,0]]`

   **Output**

   `6`

   **Problem:** Find the largest rectangle containing only ones in a binary matrix.

5. **Number of Submatrices That Sum to Target**  
   _Hard_

   **Input**

   `matrix = [[0, 1, 0], [1, 1, 1], [0, 1, 0]], target = 0`

   **Output**

   `4`

   **Problem:** Count the nonempty rectangular submatrices whose entries sum exactly to target.

---

### Stack Design

**Priority:** Should  
**Core technique:** Stack Design

1. **Implement Queue using Stacks**  
   _Easy_

   **Input**

   `push(1),push(2),peek(),pop(),empty()`

   **Output**

   `[null,null,1,1,false]`

   **Problem:** Implement FIFO queue operations using only stack operations.

2. **Implement Stack using Queues**  
   _Easy_

   **Input**

   `push(1),push(2),top(),pop(),empty()`

   **Output**

   `[null,null,2,2,false]`

   **Problem:** Implement LIFO stack operations using queue operations.

3. **Binary Tree Inorder Traversal**  
   _Medium_

   **Input**

   `root = [1, null, 2, 3]`

   **Output**

   `[1, 3, 2]`

   **Problem:** Return the values of a binary tree in left-root-right order, using an iterative traversal with a stack.

4. **Min Stack**  
   _Medium_

   **Input**

   `operations = ["MinStack","push","push","push","getMin","pop","top","getMin"], values = [[],[-2],[0],[-3],[],[],[],[]]`

   **Output**

   `[null,null,null,null,-3,null,0,-2]`

   **Problem:** Design a stack supporting push, pop, top, and retrieving the current minimum, with each operation running in constant time.

5. **Maximum Frequency Stack**  
   _Hard_

   **Input**

   `push(5),push(7),push(5),push(7),push(4),push(5),pop() x4`

   **Output**

   `[5,7,5,4]`

   **Problem:** Remove the most frequent value, breaking ties by the most recently pushed value.

---

### Min Stack / Stack DP

**Priority:** Advanced  
**Core technique:** Min Stack / Stack DP

1. **Min Stack**  
   _Medium_

   **Input**

   `operations = ["MinStack","push","push","push","getMin","pop","top","getMin"], arguments = [[],[-2],[0],[-3],[],[],[],[]]`

   **Output**

   `[null,null,null,null,-3,null,0,-2]`

   **Problem:** Design a stack supporting push, pop, top, and retrieving the minimum element in constant time.

2. **Max Stack**  
   _Medium_

   **Input**

   `push(5),push(1),push(5),top(),peekMax(),popMax(),top()`

   **Output**

   `[5,5,5,1]`

   **Problem:** Support stack operations and retrieving/removing the topmost occurrence of the maximum.

3. **Asteroid Collision**  
   _Medium_

   **Input**

   `asteroids = [5,10,-5]`

   **Output**

   `[5,10]`

   **Problem:** Asteroids move in the direction of their sign. When opposite-moving asteroids meet, the smaller disappears; equal sizes both disappear.

4. **Car Fleet**  
   _Medium_

   **Input**

   `target = 12, position = [10, 8, 0, 5, 3], speed = [2, 4, 1, 1, 3]`

   **Output**

   `3`

   **Problem:** Count groups of cars that arrive at the target together; a faster car joining a slower one forms a single fleet.

---

### Basics

**Priority:** Must  
**Core technique:** Basics

1. **Baseball Game**  
   _Easy_

   **Input**

   `operations = ["5","2","C","D","+"]`

   **Output**

   `30`

   **Problem:** Process score operations: numeric entries add a round, C removes the last score, D doubles it, and + adds the previous two scores.

2. **Backspace String Compare**  
   _Easy_

   **Input**

   `s="ab#c", t="ad#c"`

   **Output**

   `true`

   **Problem:** Compare strings after # erases the preceding character when present.

3. **Make The String Great**  
   _Easy_

   **Input**

   `s="leEeetcode"`

   **Output**

   `leetcode`

   **Problem:** Remove adjacent same letters in opposite cases until no such pair remains.

4. **Remove Outermost Parentheses**  
   _Easy_

   **Input**

   `s="(()())(())"`

   **Output**

   `()()()`

   **Problem:** Strip the outermost pair from each primitive balanced-parentheses portion.

5. **Crawler Log Folder**  
   _Easy_

   **Input**

   `logs = ["d1/", "d2/", "../", "d21/", "./"]`

   **Output**

   `2`

   **Problem:** Process folder navigation logs and return the minimum number of parent-directory moves needed to return to the main folder.

6. **Final Prices With a Special Discount**  
   _Easy_

   **Input**

   `prices = [8, 4, 6, 2, 3]`

   **Output**

   `[4, 2, 4, 2, 3]`

   **Problem:** For each price, subtract the first later price that is less than or equal to it; leave it unchanged if no such price exists.

---

### Parentheses

**Priority:** Should  
**Core technique:** Parentheses

1. **Score of Parentheses**  
   _Medium_

   **Input**

   `s="(()(()))"`

   **Output**

   `6`

   **Problem:** Score () as one, concatenation as addition, and a wrapped score as twice its inner score.

2. **Remove Invalid Parentheses**  
   _Medium_

   **Input**

   `s = "()())()"`

   **Output**

   `["(())()", "()()()"]`

   **Problem:** Remove the minimum number of parentheses so the remaining string is valid, and return all distinct results.

3. **Minimum Add to Make Parentheses Valid**  
   _Medium_

   **Input**

   `s="()))(("`

   **Output**

   `4`

   **Problem:** Return the fewest parentheses to insert to make the string valid.

4. **Reverse Substrings Between Each Pair of Parentheses**  
   _Medium_

   **Input**

   `s="(u(love)i)"`

   **Output**

   `iloveu`

   **Problem:** Reverse parenthesized portions, including nested portions, and remove parentheses.

5. **Minimum Insertions to Balance a Parentheses String**  
   _Medium_

   **Input**

   `s="(()))"`

   **Output**

   `1`

   **Problem:** Insert the fewest right parentheses so every left parenthesis has two matching right parentheses.

6. **Minimum Remove to Make Valid Parentheses**  
   _Medium_

   **Input**

   `s = "lee(t(c)o)de)"`

   **Output**

   `"lee(t(c)o)de"`

   **Problem:** Remove the fewest parentheses needed to make the string valid and return one resulting string.

---

### Monotonic Advanced

**Priority:** Should  
**Core technique:** Monotonic Advanced

1. **132 Pattern**  
   _Medium_

   **Input**

   `nums = [3, 1, 4, 2]`

   **Output**

   `true`

   **Problem:** Determine whether there are indices i < j < k with nums[i] < nums[k] < nums[j].

2. **Maximum Width Ramp**  
   _Medium_

   **Input**

   `nums = [6, 0, 8, 2, 1, 5]`

   **Output**

   `4`

   **Problem:** Find the largest j - i for indices i < j such that nums[i] <= nums[j].

3. **Number of Visible People in a Queue**  
   _Medium_

   **Input**

   `heights = [10, 6, 8, 5, 11, 9]`

   **Output**

   `[3, 1, 2, 1, 1, 0]`

   **Problem:** For each person, count those visible to their right; a taller or equal person blocks everyone behind them.

4. **Steps to Make Array Non-decreasing**  
   _Medium_

   **Input**

   `nums = [5, 3, 4, 4, 7, 3, 6, 11, 8, 5, 11]`

   **Output**

   `3`

   **Problem:** In each simultaneous round remove every element that is smaller than its immediate left neighbor; return the number of rounds until the array is non-decreasing.

5. **Sum of Subarray Ranges**  
   _Hard_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `4`

   **Problem:** Add max(subarray) minus min(subarray) over all nonempty contiguous subarrays.

---

### Hard Stack

**Priority:** Advanced  
**Core technique:** Hard Stack

1. **Mini Parser**  
   _Medium_

   **Input**

   `s = "324"`

   **Output**

   `324`

   **Problem:** Parse a nested-integer string into its represented integer or nested list; this example is a single integer.

2. **Basic Calculator III**  
   _Hard_

   **Input**

   `s = "2*(5+5*2)/3+(6/2+8)"`

   **Output**

   `21`

   **Problem:** Evaluate an arithmetic expression with parentheses and +, -, *, and integer division.

3. **Number of Atoms**  
   _Hard_

   **Input**

   `formula = "K4(ON(SO3)2)2"`

   **Output**

   `"K4N2O14S4"`

   **Problem:** Parse a chemical formula and return its atom counts in lexicographic element order, with counts omitted when equal to one.

4. **Parsing A Boolean Expression**  
   _Hard_

   **Input**

   `expression = "!(f)"`

   **Output**

   `true`

   **Problem:** Evaluate a boolean expression using literals, !, &, and | with their parenthesized operand lists.

5. **Tag Validator**  
   _Hard_

   **Input**

   `code = "<A></A>"`

   **Output**

   `true`

   **Problem:** Check whether a code string follows the tag grammar: one valid outer tag, correctly nested tags, and valid enclosed content.

---

## 7. Queue / Deque

_49 problem entries_

### FIFO / BFS

**Priority:** Must  
**Core technique:** FIFO / BFS

1. **Number of Recent Calls**  
   _Easy_

   **Input**

   `pings = [1,100,3001,3002]`

   **Output**

   `[1,2,3,3]`

   **Problem:** For each ping time t, count calls in the inclusive interval [t - 3000, t], including the new call.

2. **Design Circular Queue**  
   _Medium_

   **Input**

   `operations = ["MyCircularQueue","enQueue","enQueue","enQueue","enQueue","Rear","isFull","deQueue","enQueue","Rear"], values = [[3],[1],[2],[3],[4],[],[],[],[4],[]]`

   **Output**

   `[null,true,true,true,false,3,true,true,true,4]`

   **Problem:** Implement a fixed-capacity circular queue with enqueue, dequeue, front, rear, and full/empty checks. Failed insertions or removals leave it unchanged.

3. **Perfect Squares**  
   _Medium_

   **Input**

   `n = 12`

   **Output**

   `3`

   **Problem:** Find the minimum number of perfect-square values whose sum equals the target integer.

---

### Level Order

**Priority:** Must  
**Core technique:** Level Order

1. **Binary Tree Level Order Traversal**  
   _Medium_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `[[3],[9,20],[15,7]]`

   **Problem:** Return the values of a binary tree grouped by depth, visiting nodes from left to right within each level.

2. **Zigzag Level Order Traversal**  
   _Medium_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `[[3],[20,9],[15,7]]`

   **Problem:** Traverse the tree level by level, alternating direction between consecutive levels.

3. **Binary Tree Right Side View**  
   _Medium_

   **Input**

   `root = [1,2,3,null,5,null,4]`

   **Output**

   `[1,3,4]`

   **Problem:** Return the values visible from the right side of a binary tree, one per depth.

4. **Binary Tree Zigzag Level Order Traversal**  
   _Medium_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `[[3],[20,9],[15,7]]`

   **Problem:** Visit the binary tree in zigzag order, switching left-to-right and right-to-left per level.

---

### Monotonic Deque

**Priority:** Should  
**Core technique:** Monotonic Deque

1. **Longest Continuous Subarray With Limit**  
   _Medium_

   **Input**

   `nums = [8,2,4,7], limit = 4`

   **Output**

   `2`

   **Problem:** Find the longest contiguous range in which the largest and smallest values differ by no more than limit.

2. **Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit**  
   _Medium_

   **Input**

   `nums = [8,2,4,7], limit = 4`

   **Output**

   `2`

   **Problem:** Find the longest subarray whose maximum and minimum differ by at most the given limit.

3. **Continuous Subarrays**  
   _Medium_

   **Input**

   `nums = [1,2,3]`

   **Output**

   `6`

   **Problem:** Count all contiguous subarrays whose maximum and minimum difference is at most 2.

4. **Count Partitions With Max-Min Difference at Most K**  
   _Medium_

   **Input**

   `nums=[9,4,1,3,7], k=4`

   **Output**

   `6`

   **Problem:** Count contiguous partitions where every part's maximum and minimum differ by at most k.

5. **Count Prime-Gap Balanced Subarrays**  
   _Medium_

   **Input**

   `nums = [2,3,5,1,4]`

   **Output**

   `2`

   **Problem:** Count the subarrays where the absolute difference between the largest prime and the smallest prime is within the allowed gap constraints.

6. **Count Subarrays With Cost Less Than or Equal to K**  
   _Medium_

   **Input**

   `nums = [1,2,3], k = 3`

   **Output**

   `3`

   **Problem:** Count subarrays whose sum of absolute differences from a chosen target is at most k.

7. **Sliding Window Maximum**  
   _Hard_

   **Input**

   `nums = [1,3,-1,-3,5,3,6,7], k = 3`

   **Output**

   `[3,3,5,5,6,7]`

   **Problem:** Return the maximum value in every contiguous window of exactly k elements as the window moves from left to right.

8. **Shortest Subarray with Sum at Least K**  
   _Hard_

   **Input**

   `nums = [2,-1,2], k = 3`

   **Output**

   `3`

   **Problem:** Find the shortest subarray whose sum is at least k or report -1 if it does not exist.

9. **Constrained Subsequence Sum**  
   _Hard_

   **Input**

   `nums=[10,2,-10,5,20], k=2`

   **Output**

   `37`

   **Problem:** Maximize a nonempty subsequence sum when successive selected indices are at most k apart.

10. **Maximum Number of Robots Within Budget**  
   _Hard_

   **Input**

   `chargeTimes=[3,6,1,3,4], runningCosts=[2,1,3,4,5], budget=25`

   **Output**

   `3`

   **Problem:** Find the longest consecutive robot range where max charge plus length times running-cost sum fits the budget.

---

### Multi-source BFS

**Priority:** Should  
**Core technique:** Multi-source BFS

1. **Walls and Gates**  
   _Medium_

   **Input**

   `rooms = [[2147483647,-1,0,2147483647],[2147483647,2147483647,2147483647,-1],[2147483647,-1,2147483647,-1],[0,-1,2147483647,2147483647]]`

   **Output**

   `[[3,-1,0,1],[2,2,1,-1],[1,-1,2,-1],[0,-1,3,4]]`

   **Problem:** Fill each empty room with the shortest distance to the nearest gate using multi-source breadth-first search.

2. **01 Matrix**  
   _Medium_

   **Input**

   `mat = [[0,0,0],[0,1,0],[0,0,0]]`

   **Output**

   `[[0,0,0],[0,1,0],[0,0,0]]`

   **Problem:** Return the distance from each cell to the nearest zero in a matrix of zeros and ones.

3. **As Far from Land as Possible**  
   _Medium_

   **Input**

   `grid = [[1,0,1],[0,0,0],[1,0,1]]`

   **Output**

   `2`

   **Problem:** Find the maximum distance from any water cell to the nearest land cell.

4. **Rotting Oranges**  
   _Medium_

   **Input**

   `grid = [[2,1,1],[1,1,0],[0,1,1]]`

   **Output**

   `4`

   **Problem:** Each minute, rotten oranges infect adjacent fresh oranges. Return the minutes needed to rot all reachable fresh oranges, or -1 if some remain.

5. **Shortest Bridge**  
   _Medium_

   **Input**

   `grid = [[0, 1], [1, 0]]`

   **Output**

   `1`

   **Problem:** Find the minimum number of water cells that must be changed to connect the two islands.

6. **Map of Highest Peak**  
   _Medium_

   **Input**

   `isWater = [[0, 1], [0, 0]]`

   **Output**

   `[[1, 0], [2, 1]]`

   **Problem:** Assign nonnegative heights so water cells have height zero, adjacent cells differ by at most one, and the maximum height is as large as possible.

---

### 0-1 BFS / Scheduling

**Priority:** Advanced  
**Core technique:** 0-1 BFS / Scheduling

1. **Minimum Obstacle Removal to Reach Corner**  
   _Medium_

   **Input**

   `grid=[[0,1,1],[1,1,0],[1,1,0]]`

   **Output**

   `2`

   **Problem:** Find the fewest blocked cells to remove on a four-direction route from top-left to bottom-right.

2. **Design Hit Counter**  
   _Medium_

   **Input**

   `operations = ["HitCounter","hit","hit","hit","getHits","hit","getHits"]`

   **Output**

   `[null,1,2,3,3,4,4]`

   **Problem:** Maintain a counter of hits from the past 300 seconds and report recent-hit counts.

---

### Deque Basics

**Priority:** Must  
**Core technique:** Deque Basics

1. **Moving Average from Data Stream**  
   _Easy_

   **Input**

   `operations = ["MovingAverage","next","next","next","next"], values = [[3],[1],[10],[3],[5]]`

   **Output**

   `[null,1.0,5.5,4.66667,6.0]`

   **Problem:** Design a data structure that returns the average of the most recent at most size values after each new value arrives.

2. **Time Needed to Buy Tickets**  
   _Easy_

   **Input**

   `tickets=[2,3,2], k=2`

   **Output**

   `6`

   **Problem:** Simulate one-ticket purchases in queue order and return when person k has bought all requested tickets.

3. **Number of Students Unable to Eat Lunch**  
   _Easy_

   **Input**

   `students=[1,1,0,0], sandwiches=[0,1,0,1]`

   **Output**

   `0`

   **Problem:** Students take a matching top sandwich or move to the queue end; count students left when nobody accepts it.

4. **First Unique Character in a String**  
   _Easy_

   **Input**

   `s="leetcode"`

   **Output**

   `0`

   **Problem:** Return the first index whose character appears once, or -1 if no such character exists.

5. **Design Circular Deque**  
   _Medium_

   **Input**

   `operations = ["MyCircularDeque","insertLast","insertFront","getRear","isFull"], arguments = [[3],[1],[2],[],[]]`

   **Output**

   `[null,true,true,1,false]`

   **Problem:** Implement a capacity-limited circular deque with insertion, deletion, front/rear access, and empty/full checks.

6. **Design Front Middle Back Queue**  
   _Medium_

   **Input**

   `operations = ["FrontMiddleBackQueue","pushFront","pushBack","pushMiddle","pushMiddle","popFront","popMiddle","popMiddle","popBack","popFront"], arguments = [[],[1],[2],[3],[4],[],[],[],[],[]]`

   **Output**

   `[null,null,null,null,null,1,3,4,2,-1]`

   **Problem:** Implement a queue with front, back, and middle operations; the middle position for insertion is the frontmost middle.

7. **Reveal Cards In Increasing Order**  
   _Medium_

   **Input**

   `deck=[17,13,11,2,3,5,7]`

   **Output**

   `[2,13,3,11,5,17,7]`

   **Problem:** Arrange the deck so revealing the top and then moving the next top to the bottom reveals increasing values.

---

### BFS Classics

**Priority:** Should  
**Core technique:** BFS Classics

1. **Minimum Genetic Mutation**  
   _Medium_

   **Input**

   `start="AACCGGTT", end="AAACGGTA", bank=["AACCGGTA","AACCGCTA","AAACGGTA"]`

   **Output**

   `2`

   **Problem:** Find the fewest one-character changes from start to end using only valid genes in the bank.

2. **Jump Game III**  
   _Medium_

   **Input**

   `arr=[4,2,3,0,3,1,2], start=5`

   **Output**

   `true`

   **Problem:** From index i jump arr[i] places either way; determine whether a zero index is reachable.

3. **Minimum Jumps to Reach Home**  
   _Medium_

   **Input**

   `forbidden = [14,4,18,1,15], a = 3, b = 2, x = 5`

   **Output**

   `3`

   **Problem:** Find the minimum number of jumps to reach position x while respecting forbidden positions and the forward-backward jump rules.

4. **Shortest Path with Alternating Colors**  
   _Medium_

   **Input**

   `n=3, redEdges=[[0,1],[1,2]], blueEdges=[]`

   **Output**

   `[0,1,-1]`

   **Problem:** Find distances from node zero where each consecutive edge must alternate colors.

5. **Word Ladder**  
   _Medium_

   **Input**

   `beginWord="hit", endWord="cog", wordList=["hot","dot","dog","lot","log","cog"]`

   **Output**

   `5`

   **Problem:** Find the shortest valid sequence changing one letter per step and using words from the list.

6. **Open the Lock**  
   _Medium_

   **Input**

   `deadends = ["0201","0101","0102","1212","2002"], target = "0202"`

   **Output**

   `6`

   **Problem:** Starting at 0000, turn one wheel one step at a time to reach target without entering a deadend. Return the fewest turns, or -1 if unreachable.

7. **Minimum Knight Moves**  
   _Medium_

   **Input**

   `x=5, y=5`

   **Output**

   `4`

   **Problem:** Find the fewest chess-knight moves from (0,0) to the target coordinate.

8. **Snakes and Ladders**  
   _Medium_

   **Input**

   `board with ladder 2->15 and snake 17->13, n=6`

   **Output**

   `4`

   **Problem:** Find the fewest die rolls to reach the last square, following a snake or ladder after landing.

9. **Jump Game IV**  
   _Hard_

   **Input**

   `arr=[100,-23,-23,404,100,23,23,23,3,404]`

   **Output**

   `3`

   **Problem:** Reach the final index with fewest jumps to adjacent or equal-valued indices.

10. **Bus Routes**  
   _Hard_

   **Input**

   `routes = [[1,2,7],[3,6,7]], source = 1, target = 6`

   **Output**

   `2`

   **Problem:** Find the fewest bus rides needed to get from source to target, given routes that each contain a sequence of stops.

---

### Monotonic Queue

**Priority:** Should  
**Core technique:** Monotonic Queue

1. **Max Value of Equation**  
   _Hard_

   **Input**

   `points = [[1, 3], [2, 0], [5, 10], [6, -10]], k = 1`

   **Output**

   `4`

   **Problem:** Maximize yi + yj + the absolute difference between xi and xj over i < j with xj - xi <= k.

2. **Constrained Subsequence Sum**  
   _Hard_

   **Input**

   `nums = [10, 2, -10, 5, 20], k = 2`

   **Output**

   `37`

   **Problem:** Find the largest sum of a nonempty subsequence whose chosen consecutive indices differ by at most k.

3. **Maximum Number of Robots Within Budget**  
   _Hard_

   **Input**

   `chargeTimes = [3, 6, 1, 3, 4], runningCosts = [2, 1, 3, 4, 5], budget = 25`

   **Output**

   `3`

   **Problem:** Return the longest contiguous robot window whose maximum charge time plus its length times the sum of running costs is within budget.

---

### Hard BFS

**Priority:** Advanced  
**Core technique:** Hard BFS

1. **Shortest Path in a Grid with Obstacles Elimination**  
   _Hard_

   **Input**

   `grid = [[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k = 1`

   **Output**

   `6`

   **Problem:** Find the shortest path from the top-left to bottom-right, where at most k obstacle cells may be removed.

2. **Escape the Spreading Fire**  
   _Hard_

   **Input**

   `grid = [[0,2,0,0,0,0,0],[0,0,0,2,2,1,0],[0,2,0,0,1,2,0],[0,0,2,2,2,0,2],[0,0,0,0,0,0,0]]`

   **Output**

   `3`

   **Problem:** Return the maximum whole minutes one may wait at the start and still reach the safehouse before fire; this grid permits a wait of three minutes.

3. **Minimum Moves to Move a Box to Their Target Location**  
   _Hard_

   **Input**

   `grid = [["#","#","#","#","#","#"],["#","T","#","#","#","#"],["#",".",".","B",".","#"],["#",".","#","#",".","#"],["#",".",".",".","S","#"],["#","#","#","#","#","#"]]`

   **Output**

   `3`

   **Problem:** Find the fewest pushes needed to move the box to the target; the player may walk through empty cells but cannot pass through walls or the box.

4. **Minimum Number of Flips to Convert Binary Matrix to Zero Matrix**  
   _Hard_

   **Input**

   `mat = [[0, 0], [0, 1]]`

   **Output**

   `3`

   **Problem:** Return the fewest cell flips needed to make the matrix all zero, where flipping a cell toggles itself and its orthogonal neighbors.

---

## 8. Binary Tree

_114 problem entries_

### DFS Traversals

**Priority:** Must  
**Core technique:** DFS Traversals

1. **Binary Tree Preorder Traversal**  
   _Easy_

   **Input**

   `root = [1,null,2,3]`

   **Output**

   `[1,2,3]`

   **Problem:** Return the node values in preorder: visit each node, then its left subtree, then its right subtree.

2. **Binary Tree Postorder Traversal**  
   _Easy_

   **Input**

   `root = [1,null,2,3]`

   **Output**

   `[3,2,1]`

   **Problem:** Return the postorder traversal of a binary tree, processing the left subtree, right subtree, and node in order.

3. **Maximum Depth of Binary Tree**  
   _Easy_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `3`

   **Problem:** Compute the number of nodes on the longest path from the root down to any leaf.

4. **Same Tree**  
   _Easy_

   **Input**

   `p = [1,2,3], q = [1,2,3]`

   **Output**

   `true`

   **Problem:** Check whether two binary trees have the same structure and values at every node.

5. **Symmetric Tree**  
   _Easy_

   **Input**

   `root = [1,2,2,3,4,4,3]`

   **Output**

   `true`

   **Problem:** Determine whether the left and right subtrees are mirror images in both structure and corresponding node values.

6. **Binary Tree Inorder Traversal**  
   _Medium_

   **Input**

   `root = [1,null,2,3]`

   **Output**

   `[1,3,2]`

   **Problem:** Return the inorder traversal of a binary tree by visiting the left subtree, node, and right subtree.

7. **Construct Quad Tree**  
   _Medium_

   **Input**

   `grid = [[0,1],[1,0],[1,1],[1,1]]`

   **Output**

   `[[0,1],[1,0],[1,1],[1,1]]`

   **Problem:** Construct a quadtree representing a region with uniform or mixed values.

8. **Count Pairs of Connectable Servers in a Weighted Tree Network**  
   _Medium_

   **Input**

   `n = 3, edges = [[0,1,1],[0,2,1]], signal = 1`

   **Output**

   `1`

   **Problem:** Count connected server pairs in a weighted tree that can communicate using a path whose total weight is divisible by the signal value.

9. **Count the Number of Good Nodes**  
   _Medium_

   **Input**

   `root = [3,1,4,3,null,1,5]`

   **Output**

   `4`

   **Problem:** Count nodes for which the value is at least the maximum value seen on the path from the root.

---

### BFS

**Priority:** Must  
**Core technique:** BFS

1. **Average of Levels in Binary Tree**  
   _Easy_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `[3.0,14.5,11.0]`

   **Problem:** Calculate the arithmetic mean of node values separately for every depth, from the root level downward.

2. **Minimum Depth of Binary Tree**  
   _Easy_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `2`

   **Problem:** Return the minimum number of nodes from the root to any leaf in the tree.

3. **Find a Corresponding Node of a Binary Tree in a Clone of That Tree**  
   _Easy_

   **Input**

   `original = [7, 4, 3, null, null, 6, 19], target = node with value 3 in original`

   **Output**

   `node with value 3 in cloned tree`

   **Problem:** Given an original tree, its clone, and a node in the original, return the corresponding node in the clone.

4. **Find All The Lonely Nodes**  
   _Easy_

   **Input**

   `root = [1,2,3,null,4]`

   **Output**

   `[4,3]`

   **Problem:** Return the values of leaves whose parent has a sibling node and is therefore not lonely.

5. **Level Order Traversal II**  
   _Medium_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `[[15,7],[9,20],[3]]`

   **Problem:** Traverse the tree level by level from bottom to top and collect each depth as a list.

6. **Add One Row to Tree**  
   _Medium_

   **Input**

   `root=[4,2,6,3,1,5], val=1, depth=2`

   **Output**

   `[4,1,1,2,null,null,6,3,1,5]`

   **Problem:** Insert a row at the requested depth, placing old subtrees beneath the new nodes.

7. **Binary Tree Level Order Traversal II**  
   _Medium_

   **Input**

   `root=[3,9,20,null,null,15,7]`

   **Output**

   `[[15,7],[9,20],[3]]`

   **Problem:** Return level values from the leaves upward, preserving left-to-right order.

8. **Check If a String Is a Valid Sequence from Root to Leaves Path in a Binary Tree**  
   _Medium_

   **Input**

   `root=[0,1,0,0,1,0,null,null,1,0,0], arr=[0,1,0,0]`

   **Output**

   `true`

   **Problem:** Check whether the array equals the values on a complete root-to-leaf path.

9. **Clone Binary Tree With Random Pointer**  
   _Medium_

   **Input**

   `root = node A with left child B and A.random = B`

   **Output**

   `cloned root A' with left child B' and A'.random = B'`

   **Problem:** Create a deep copy of a binary tree whose nodes also have random pointers, preserving child and random relationships without sharing nodes.

10. **Clone N-ary Tree**  
   _Medium_

   **Input**

   `root = [1, [3, 2, 4], [5, 6]]`

   **Output**

   `[1, [3, 2, 4], [5, 6]]`

   **Problem:** Return a deep copy of the N-ary tree with the same values and child ordering.

11. **Closest Leaf in a Binary Tree**  
   _Medium_

   **Input**

   `root = [1, 2], k = 1`

   **Output**

   `2`

   **Problem:** Return the value of a leaf node having minimum tree-edge distance from the node whose value is k.

12. **Correct a Binary Tree**  
   _Medium_

   **Input**

   `root = [1, 2, 3], invalid pointer: node 2 right points to node 3`

   **Output**

   `[1, null, 3]`

   **Problem:** Remove the invalid node and its descendants when a node's right pointer incorrectly points to a node on the same level to its right.

13. **Cousins in Binary Tree II**  
   _Medium_

   **Input**

   `root=[5,4,9,1,10,null,7]`

   **Output**

   `[0,0,0,7,7,null,11]`

   **Problem:** Replace each value with the sum of same-depth nodes having different parents.

14. **Deepest Leaves Sum**  
   _Medium_

   **Input**

   `root=[1,2,3,4,5,null,6,7,null,null,null,null,8]`

   **Output**

   `15`

   **Problem:** Sum the values at the tree's maximum depth.

15. **Delete Tree Nodes**  
   _Medium_

   **Input**

   `n = 7, parent = [-1,0,0,1,2,2,2], value = [1,-2,4,0,-2,-1,-1]`

   **Output**

   `2`

   **Problem:** Remove every subtree whose node values sum to zero and return the number of remaining nodes.

---

### Tree Properties

**Priority:** Must  
**Core technique:** Tree Properties

1. **Invert Binary Tree**  
   _Easy_

   **Input**

   `root = [4,2,7,1,3,6,9]`

   **Output**

   `[4,7,2,9,6,3,1]`

   **Problem:** Swap the left and right child links at every node and return the root of the resulting tree.

2. **Balanced Binary Tree**  
   _Easy_

   **Input**

   `root = [3,9,20,null,null,15,7]`

   **Output**

   `true`

   **Problem:** Check whether the height difference between left and right subtrees is at most one for every node.

3. **Subtree of Another Tree**  
   _Easy_

   **Input**

   `root = [3,4,5,1,2], subRoot = [4,1,2]`

   **Output**

   `true`

   **Problem:** Determine whether the smaller tree appears as a subtree within the larger tree.

4. **Extract Kth Character From The Rope Tree**  
   _Easy_

   **Input**

   `rope = concat("aaaa", "aaaa"), k = 4`

   **Output**

   `"a"`

   **Problem:** Return the kth character of the string represented by a rope tree whose internal nodes concatenate their children.

5. **Root Equals Sum of Children**  
   _Easy_

   **Input**

   `root = [10, 4, 6]`

   **Output**

   `true`

   **Problem:** Check whether the root value equals the sum of its two child values.

6. **Second Minimum Node In a Binary Tree**  
   _Easy_

   **Input**

   `root=[2,2,5,null,null,5,7]`

   **Output**

   `5`

   **Problem:** Return the smallest value greater than the root, or -1 if no such value exists.

7. **Count Complete Tree Nodes**  
   _Medium_

   **Input**

   `root=[1,2,3,4,5,6]`

   **Output**

   `6`

   **Problem:** Count nodes in a complete binary tree whose final level is left-packed.

8. **Count Good Nodes in Binary Tree**  
   _Medium_

   **Input**

   `root=[3,1,4,3,null,1,5]`

   **Output**

   `4`

   **Problem:** Count nodes no smaller than any value on their root-to-node path.

9. **Find a Corresponding Node of a Binary Tree in a Clone**  
   _Medium_

   **Input**

   `original = [7, 4, 3, null, null, 6, 19], target = node with value 3 in original`

   **Output**

   `node with value 3 in cloned tree`

   **Problem:** Find the clone node corresponding by position to the specified node in the original binary tree.

10. **Maximum Difference Between Node and Ancestor**  
   _Medium_

   **Input**

   `root=[8,3,10,1,6,null,14,null,null,4,7,13]`

   **Output**

   `7`

   **Problem:** Find the largest absolute difference between an ancestor and descendant value.

11. **Binary Tree Coloring Game**  
   _Medium_

   **Input**

   `root=[1,2,3,4,5,6,7,8,9,10,11], n=11, x=3`

   **Output**

   `true`

   **Problem:** Determine if the second player can choose a node controlling more than half the tree.

12. **Binary Tree Upside Down**  
   _Medium_

   **Input**

   `root = [1, 2, 3, 4, 5]`

   **Output**

   `[4, 5, 2, null, null, 3, 1]`

   **Problem:** Turn the tree upside down, with each original left child becoming a parent and the original right child becoming its left sibling.

13. **Change the Root of a Binary Tree**  
   _Medium_

   **Input**

   `root = [1, 2], leaf = 2`

   **Output**

   `[2, null, 1]`

   **Problem:** Reroot the binary tree at the specified leaf by reversing the parent-child path while preserving the other subtrees.

14. **Check If Two Expression Trees are Equivalent**  
   _Medium_

   **Input**

   `tree1 = a + b, tree2 = b + a`

   **Output**

   `true`

   **Problem:** Determine whether two expression trees represent the same expression when operands of addition may be reordered.

15. **Construct Binary Tree from Inorder and Postorder Traversal**  
   _Medium_

   **Input**

   `inorder=[9,3,15,20,7], postorder=[9,15,7,20,3]`

   **Output**

   `[3,9,20,null,null,15,7]`

   **Problem:** Rebuild the unique tree from its inorder and postorder traversals of distinct values.

16. **Construct Binary Tree from Preorder and Inorder Traversal**  
   _Medium_

   **Input**

   `preorder=[3,9,20,15,7], inorder=[9,3,15,20,7]`

   **Output**

   `[3,9,20,null,null,15,7]`

   **Problem:** Reconstruct a tree from preorder and inorder traversals with distinct values.

17. **Count Dominant Nodes in a Binary Tree**  
   _Medium_

   **Input**

   `root = [3, 1, 4, 3, null, 1, 5]`

   **Output**

   `3`

   **Problem:** Count nodes whose value is at least the value of every ancestor on the path from the root.

18. **Count Nodes Equal to Sum of Descendants**  
   _Medium_

   **Input**

   `root=[10,3,4,2,1]`

   **Output**

   `2`

   **Problem:** Count nodes equal to the sum of all their descendants.

19. **Create Binary Tree From Descriptions**  
   _Medium_

   **Input**

   `descriptions=[[20,15,1],[20,17,0],[15,10,1]]`

   **Output**

   `[20,15,17,10]`

   **Problem:** Build and return the tree described by parent, child, and left/right flags.

20. **Delete Leaves With a Given Value**  
   _Medium_

   **Input**

   `root=[1,2,3,2,null,2,4], target=2`

   **Output**

   `[1,null,3,null,4]`

   **Problem:** Remove target-valued leaves, repeating when their parent becomes a matching leaf.

21. **Design an Expression Tree With Evaluate Function**  
   _Medium_

   **Input**

   `postfix = ["3", "4", "+", "2", "*"]`

   **Output**

   `14`

   **Problem:** Build an expression tree from postfix tokens and evaluate its arithmetic expression.

22. **Binary Tree Cameras**  
   _Hard_

   **Input**

   `root = [0, 0, null, 0, 0]`

   **Output**

   `1`

   **Problem:** Place the fewest cameras so every tree node is monitored by a camera on itself, its parent, or a child.

---

### Path Problems

**Priority:** Should  
**Core technique:** Path Problems

1. **Path Sum**  
   _Easy_

   **Input**

   `root = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22`

   **Output**

   `true`

   **Problem:** Check whether at least one root-to-leaf path has node values that add up exactly to targetSum.

2. **Binary Tree Paths**  
   _Easy_

   **Input**

   `root = [1, 2, 3, null, 5]`

   **Output**

   `["1->2->5", "1->3"]`

   **Problem:** Return every root-to-leaf path as a string, listing values from root to leaf.

3. **Path Sum II**  
   _Medium_

   **Input**

   `root=[5,4,8,11,null,13,4,7,2,null,null,5,1], targetSum=22`

   **Output**

   `[[5,4,11,2],[5,8,4,5]]`

   **Problem:** Return every root-to-leaf path whose values sum to the target.

4. **Path Sum III**  
   _Medium_

   **Input**

   `root=[10,5,-3,3,2,null,11,3,-2,null,1], targetSum=8`

   **Output**

   `3`

   **Problem:** Count downward paths summing to target; paths may begin or end at any node.

5. **Sum Root to Leaf Numbers**  
   _Medium_

   **Input**

   `root=[1,2,3]`

   **Output**

   `25`

   **Problem:** Treat each root-to-leaf path as a decimal number and sum the numbers.

6. **Path Sum IV**  
   _Medium_

   **Input**

   `nums=[113,215,221]`

   **Output**

   `12`

   **Problem:** Sum root-to-leaf paths in a tree encoded by depth-position-value triples.

7. **Longest Univalue Path**  
   _Medium_

   **Input**

   `root=[5,4,5,1,1,null,5]`

   **Output**

   `2`

   **Problem:** Find the longest same-valued path, measured by number of edges.

8. **Binary Tree Maximum Path Sum**  
   _Hard_

   **Input**

   `root = [1,2,3]`

   **Output**

   `6`

   **Problem:** Compute the maximum possible path sum in the tree, where a path can pass through any nodes.

---

### Diameter / LCA

**Priority:** Should  
**Core technique:** Diameter / LCA

1. **Diameter of Binary Tree**  
   _Easy_

   **Input**

   `root = [1,2,3,4,5]`

   **Output**

   `3`

   **Problem:** Find the longest path between any two nodes, measuring its length in edges rather than nodes.

2. **Lowest Common Ancestor of a Binary Tree**  
   _Medium_

   **Input**

   `root = [3,5,1,6,2,0,8,null,null,7,4], p = 5, q = 1`

   **Output**

   `3`

   **Problem:** Find the lowest common ancestor of two nodes in a binary tree.

3. **LCA of Deepest Leaves**  
   _Medium_

   **Input**

   `root=[3,5,1,6,2,0,8,null,null,7,4]`

   **Output**

   `[2,7,4]`

   **Problem:** Return the lowest common ancestor of every deepest leaf.

4. **Smallest Subtree with all the Deepest Nodes**  
   _Medium_

   **Input**

   `root=[3,5,1,6,2,0,8,null,null,7,4]`

   **Output**

   `[2,7,4]`

   **Problem:** Return the root of the smallest subtree containing all deepest nodes.

---

### Tree Construction

**Priority:** Should  
**Core technique:** Tree Construction

1. **Construct from Preorder and Inorder**  
   _Medium_

   **Input**

   `preorder = [3, 9, 20, 15, 7], inorder = [9, 3, 15, 20, 7]`

   **Output**

   `[3, 9, 20, null, null, 15, 7]`

   **Problem:** Reconstruct a binary tree from its preorder and inorder traversal sequences.

2. **Construct from Inorder and Postorder**  
   _Medium_

   **Input**

   `inorder = [9, 3, 15, 20, 7], postorder = [9, 15, 7, 20, 3]`

   **Output**

   `[3, 9, 20, null, null, 15, 7]`

   **Problem:** Reconstruct a binary tree from its inorder and postorder traversal sequences.

3. **Flatten Binary Tree to Linked List**  
   _Medium_

   **Input**

   `root = [1,2,5,3,4,null,6]`

   **Output**

   `[1,null,2,null,3,null,4,null,5,null,6]`

   **Problem:** Rearrange the tree into a flattened linked list by using the left subtree as the next pointer.

4. **Construct Binary Tree from Preorder and Postorder Traversal**  
   _Medium_

   **Input**

   `preorder=[1,2,4,5,3,6,7], postorder=[4,5,2,6,7,3,1]`

   **Output**

   `[1,2,3,4,5,6,7]`

   **Problem:** Build a tree matching both traversals; return any valid answer when more than one is possible.

5. **Construct Binary Tree from String**  
   _Medium_

   **Input**

   `s="4(2(3)(1))(6(5))"`

   **Output**

   `[4,2,6,3,1,5]`

   **Problem:** Parse node values and parenthesized left and right subtrees into a binary tree.

6. **Construct Binary Search Tree from Preorder Traversal**  
   _Medium_

   **Input**

   `preorder = [8, 5, 1, 7, 10, 12]`

   **Output**

   `[8, 5, 10, 1, 7, null, 12]`

   **Problem:** Build and return the BST represented by its preorder traversal, using distinct values.

---

### Tree DP

**Priority:** Advanced  
**Core technique:** Tree DP

1. **House Robber III**  
   _Medium_

   **Input**

   `root=[3,2,3,null,3,null,1]`

   **Output**

   `7`

   **Problem:** Maximize selected node values without selecting both a node and its direct child.

2. **Longest Univalue Path**  
   _Medium_

   **Input**

   `root = [5, 4, 5, 1, 1, null, 5]`

   **Output**

   `2`

   **Problem:** Return the number of edges in the longest path whose nodes all have the same value; the path may pass through the root.

3. **All Possible Full Binary Trees**  
   _Medium_

   **Input**

   `n=7`

   **Output**

   `5 trees`

   **Problem:** Return all distinct full binary-tree shapes with n nodes, each node having zero or two children.

4. **Binary Tree Longest Consecutive Sequence**  
   _Medium_

   **Input**

   `root=[1,null,3,2,4,null,null,null,5]`

   **Output**

   `3`

   **Problem:** Find the longest parent-child chain increasing by one at every step.

5. **Binary Tree Longest Consecutive Sequence II**  
   _Medium_

   **Input**

   `root=[2,1,3]`

   **Output**

   `3`

   **Problem:** Find the longest parent-connected path increasing and then decreasing by one per edge.

6. **Choose Edges to Maximize Score in a Tree**  
   _Medium_

   **Input**

   `edges = [[0, 1, 5], [0, 2, 3]]`

   **Output**

   `5`

   **Problem:** Choose a set of tree edges with no shared endpoints to maximize the sum of their weights; negative-weight edges need not be chosen.

7. **Count Nodes With the Highest Score**  
   _Medium_

   **Input**

   `parents=[-1,2,0,2,0]`

   **Output**

   `3`

   **Problem:** Remove each node in turn and count those whose remaining component-size product is maximal.

8. **Count Univalue Subtrees**  
   _Medium_

   **Input**

   `root=[5,1,5,5,5,null,5]`

   **Output**

   `4`

   **Problem:** Count subtrees whose nodes all have the same value.

9. **Binary Tree Cameras**  
   _Hard_

   **Input**

   `root = [0, 0, null, 0, 0]`

   **Output**

   `1`

   **Problem:** Return the minimum number of cameras required to monitor every node of the binary tree.

---

### Serialization / Views

**Priority:** Advanced  
**Core technique:** Serialization / Views

1. **Find Bottom Left Tree Value**  
   _Easy_

   **Input**

   `root = [2,1,3]`

   **Output**

   `1`

   **Problem:** Return the leftmost node value on the deepest level of a nonempty binary tree.

2. **Vertical Order Traversal**  
   _Medium_

   **Input**

   `root=[3,9,20,null,null,15,7]`

   **Output**

   `[[9],[3,15],[20],[7]]`

   **Problem:** Group nodes by column, sorting by row and then value when positions coincide.

3. **Serialize and Deserialize BST**  
   _Medium_

   **Input**

   `root = [2, 1, 3]`

   **Output**

   `[2, 1, 3]`

   **Problem:** Serialize a BST to a string and deserialize that string to an equivalent BST.

4. **Binary Tree Vertical Order Traversal**  
   _Medium_

   **Input**

   `root=[3,9,20,null,null,15,7]`

   **Output**

   `[[9],[3,15],[20],[7]]`

   **Problem:** List columns left-to-right and keep breadth-first order within each column.

5. **Vertical Order Traversal of a Binary Tree**  
   _Medium_

   **Input**

   `root = [3, 9, 20, null, null, 15, 7]`

   **Output**

   `[[9], [3, 15], [20], [7]]`

   **Problem:** Group nodes by vertical column from left to right, sorting nodes in a column by row and then value.

6. **Serialize and Deserialize Binary Tree**  
   _Hard_

   **Input**

   `root=[1,2,3,null,null,4,5]`

   **Output**

   `decode(encode(root))=[1,2,3,null,null,4,5]`

   **Problem:** Design an encoding and decoder that preserve tree values and null-child structure.

7. **Boundary of Binary Tree**  
   _Hard_

   **Input**

   `root=[1,null,2,3,4]`

   **Output**

   `[1,3,4,2]`

   **Problem:** Return root, left boundary, leaves left-to-right, and reversed right boundary without duplicates.

8. **Find Duplicate Subtrees**  
   _Hard_

   **Input**

   `root=[1,2,3,4,null,2,4,null,null,4]`

   **Output**

   `duplicate roots=[2,4]`

   **Problem:** Return one root for each repeated subtree shape and value combination.

---

### Recursion Basics

**Priority:** Must  
**Core technique:** Recursion Basics

1. **Sum of Left Leaves**  
   _Easy_

   **Input**

   `root=[3,9,20,null,null,15,7]`

   **Output**

   `24`

   **Problem:** Sum values of leaves that are left children.

2. **Merge Two Binary Trees**  
   _Easy_

   **Input**

   `root1=[1,3,2,5], root2=[2,1,3,null,4,null,7]`

   **Output**

   `[3,4,5,5,4,null,7]`

   **Problem:** Add overlapping node values and retain branches present in just one input.

3. **Leaf-Similar Trees**  
   _Easy_

   **Input**

   `root1=[3,5,1,6,2,9,8,null,null,7,4], root2=[3,5,1,6,7,4,2,null,null,null,null,null,null,9,8]`

   **Output**

   `true`

   **Problem:** Compare the left-to-right sequences of leaf values.

4. **Univalued Binary Tree**  
   _Easy_

   **Input**

   `root=[1,1,1,1,1,null,1]`

   **Output**

   `true`

   **Problem:** Check whether every node stores the same value.

5. **Cousins in Binary Tree**  
   _Easy_

   **Input**

   `root=[1,2,3,4], x=4, y=3`

   **Output**

   `false`

   **Problem:** Check whether two node values have equal depth but different parents.

6. **Binary Tree Tilt**  
   _Easy_

   **Input**

   `root=[1,2,3]`

   **Output**

   `1`

   **Problem:** Sum the absolute left-subtree and right-subtree sum differences over all nodes.

7. **Maximum Depth of N-ary Tree**  
   _Easy_

   **Input**

   `root=[1,null,3,2,4,null,5,6]`

   **Output**

   `3`

   **Problem:** Return the greatest number of nodes on a root-to-leaf path in an N-ary tree.

8. **Sum Root to Leaf Numbers**  
   _Medium_

   **Input**

   `root = [1, 2, 3]`

   **Output**

   `25`

   **Problem:** Treat each root-to-leaf path as a decimal number and return the sum of all such numbers.

9. **N-ary Tree Level Order Traversal**  
   _Medium_

   **Input**

   `root=[1,null,3,2,4,null,5,6]`

   **Output**

   `[[1],[3,2,4],[5,6]]`

   **Problem:** Return values by depth, preserving the given order of each node's children.

---

### Views & Pointers

**Priority:** Should  
**Core technique:** Views & Pointers

1. **Find Bottom Left Tree Value**  
   _Easy_

   **Input**

   `root = [2, 1, 3]`

   **Output**

   `1`

   **Problem:** Return the leftmost value in the tree's deepest row.

2. **Populating Next Right Pointers in Each Node**  
   _Medium_

   **Input**

   `root = [1,2,3,4,5,6,7]`

   **Output**

   `[1,#,2,3,#,4,5,6,7,#]`

   **Problem:** Connect each node to its next right neighbor at the same depth.

3. **Populating Next Right Pointers in Each Node II**  
   _Medium_

   **Input**

   `root=[1,2,3,4,5,null,7]`

   **Output**

   `[1,#,2,3,#,4,5,7,#]`

   **Problem:** Connect each node to the next node at its depth in a tree that may be incomplete.

4. **Amount of Time for Binary Tree to Be Infected**  
   _Medium_

   **Input**

   `root=[1,5,3,null,4,10,6,9,2], start=3`

   **Output**

   `4`

   **Problem:** Return the minutes needed for infection to reach every node from the start node.

5. **Count Good Nodes in Binary Tree**  
   _Medium_

   **Input**

   `root = [3, 1, 4, 3, null, 1, 5]`

   **Output**

   `4`

   **Problem:** Count nodes whose value is at least the maximum value among the nodes from the root through that node.

6. **Vertical Order Traversal**  
   _Medium_

   **Input**

   `root = [3, 9, 20, null, null, 15, 7]`

   **Output**

   `[[9], [3, 15], [20], [7]]`

   **Problem:** Return vertical columns from left to right, ordering ties by row and then by node value.

7. **All Nodes Distance K in Binary Tree**  
   _Hard_

   **Input**

   `root=[3,5,1,6,2,0,8,null,null,7,4], target=5, k=2`

   **Output**

   `[1,4,7]`

   **Problem:** Return values exactly k edges from the target node.

---

### Construction & Variations

**Priority:** Should  
**Core technique:** Construction & Variations

1. **Maximum Binary Tree**  
   _Medium_

   **Input**

   `nums=[3,2,1,6,0,5]`

   **Output**

   `[6,3,5,null,2,0,null,null,1]`

   **Problem:** Recursively use each range's maximum as root and split remaining values around it.

2. **Construct String from Binary Tree**  
   _Medium_

   **Input**

   `root=[1,2,3,4]`

   **Output**

   `1(2(4))(3)`

   **Problem:** Encode node values with parentheses while omitting unnecessary empty-child pairs.

3. **Construct from Preorder and Postorder Traversal**  
   _Medium_

   **Input**

   `preorder = [1, 2, 4, 5, 3, 6, 7], postorder = [4, 5, 2, 6, 7, 3, 1]`

   **Output**

   `[1, 2, 3, 4, 5, 6, 7]`

   **Problem:** Construct a binary tree consistent with its preorder and postorder traversals; a full tree makes this reconstruction unambiguous.

4. **Binary Tree Pruning**  
   _Medium_

   **Input**

   `root=[1,null,0,0,1]`

   **Output**

   `[1,null,0,null,1]`

   **Problem:** Remove every subtree that contains no node valued one.

5. **Delete Nodes And Return Forest**  
   _Medium_

   **Input**

   `root=[1,2,3,4,5,6,7], to_delete=[3,5]`

   **Output**

   `[[1,2,null,4],[6],[7]]`

   **Problem:** Delete the requested values and return roots of all resulting trees.

6. **Lowest Common Ancestor of a Binary Tree III**  
   _Medium_

   **Input**

   `p = node 5, q = node 1, parent pointers lead to node 3`

   **Output**

   `node 3`

   **Problem:** Given two nodes with parent pointers, return their lowest common ancestor.

---

### Hard Trees

**Priority:** Advanced  
**Core technique:** Hard Trees

1. **Longest Zigzag Path in a Binary Tree**  
   _Medium_

   **Input**

   `root=[1,null,1,1,1,null,null,1,1,null,1]`

   **Output**

   `3`

   **Problem:** Find the longest path whose edges alternate left and right.

2. **Distribute Coins in Binary Tree**  
   _Medium_

   **Input**

   `root=[3,0,0]`

   **Output**

   `2`

   **Problem:** Find the minimum edge moves to leave one coin at each node, moving one coin per step.

3. **Count Nodes Equal to Average of Subtree**  
   _Medium_

   **Input**

   `root = [4, 8, 5, 0, 1, null, 6]`

   **Output**

   `5`

   **Problem:** Count nodes whose value equals the integer-floor average of all values in that node's subtree.

4. **Maximum Sum BST in Binary Tree**  
   _Hard_

   **Input**

   `root=[1,4,3,2,4,2,5,null,null,null,null,null,null,4,6]`

   **Output**

   `20`

   **Problem:** Return the greatest node-value sum among all subtrees satisfying strict BST order.

5. **Maximum Width of Binary Tree**  
   _Hard_

   **Input**

   `root=[1,3,2,5,3,null,9]`

   **Output**

   `4`

   **Problem:** Find the largest level width including gaps between its outermost non-null nodes.

---

### Classic Extras

**Priority:** Must  
**Core technique:** Classic Extras

1. **Sum of Root To Leaf Binary Numbers**  
   _Easy_

   **Input**

   `root = [1, 0, 1, 0, 1, 0, 1]`

   **Output**

   `22`

   **Problem:** Interpret each root-to-leaf path as a binary number and return their sum.

2. **Evaluate Boolean Binary Tree**  
   _Easy_

   **Input**

   `root = [2, 1, 3, null, null, 0, 1]`

   **Output**

   `true`

   **Problem:** Evaluate a boolean tree whose leaves are 0/1 and whose internal nodes apply OR (2) or AND (3).

3. **Flip Equivalent Binary Trees**  
   _Easy_

   **Input**

   `root1 = [1, 2, 3, 4, 5, 6, null, null, null, 7, 8], root2 = [1, 3, 2, null, 6, 4, 5, null, null, null, null, 8, 7]`

   **Output**

   `true`

   **Problem:** Check whether the trees become identical after any number of operations swapping a node's left and right children.

4. **Check Completeness of a Binary Tree**  
   _Medium_

   **Input**

   `root = [1, 2, 3, 4, 5, 6]`

   **Output**

   `true`

   **Problem:** Check whether every level except possibly the last is full and the last level is filled from left to right.

5. **Smallest String Starting From Leaf**  
   _Medium_

   **Input**

   `root = [0, 1, 2, 3, 4, 3, 4]`

   **Output**

   `"dba"`

   **Problem:** Map 0 through 25 to a through z and return the lexicographically smallest string read from any leaf up to the root.

6. **Insufficient Nodes in Root to Leaf Paths**  
   _Medium_

   **Input**

   `root = [1, 2, -3, -5, null, 4, null], limit = -1`

   **Output**

   `[1, null, -3, 4]`

   **Problem:** Remove nodes that do not lie on any root-to-leaf path whose sum is at least limit, and return the pruned tree.

---

## 9. BST

_46 problem entries_

### Search / Insert / Delete

**Priority:** Must  
**Core technique:** Search / Insert / Delete

1. **Search in a BST**  
   _Easy_

   **Input**

   `root = [4,2,7,1,3], val = 2`

   **Output**

   `[2,1,3]`

   **Problem:** Locate the node whose value is val in a binary search tree and return that node as the root of its subtree, or null if absent.

2. **Insert into a BST**  
   _Medium_

   **Input**

   `root = [4,2,7,1,3], val = 5`

   **Output**

   `[4,2,7,1,3,5]`

   **Problem:** Insert a value into a binary search tree while preserving all BST ordering constraints.

3. **Delete Node in a BST**  
   _Medium_

   **Input**

   `root = [5,3,6,2,4,null,7], key = 3`

   **Output**

   `[5,4,6,2,null,null,7]`

   **Problem:** Delete a node from a BST while keeping the remaining values in sorted order.

4. **Search in a Binary Search Tree**  
   _Medium_

   **Input**

   `root = [4,2,7,1,3], val = 2`

   **Output**

   `[2,1,3]`

   **Problem:** Search for a value in a binary search tree and return the matching subtree.

5. **Insert into a Binary Search Tree**  
   _Medium_

   **Input**

   `root=[4,2,7,1,3], val=5`

   **Output**

   `[4,2,7,1,3,5]`

   **Problem:** Insert a distinct value while preserving smaller-left and larger-right ordering.

---

### Validation & Inorder

**Priority:** Must  
**Core technique:** Validation & Inorder

1. **Minimum Absolute Difference in BST**  
   _Easy_

   **Input**

   `root = [4,2,6,1,3]`

   **Output**

   `1`

   **Problem:** Return the smallest absolute difference between values of any two distinct nodes in a BST.

2. **Convert Sorted Array to BST**  
   _Easy_

   **Input**

   `nums = [-10,-3,0,5,9]`

   **Output**

   `[0,-3,9,-10,null,5]`

   **Problem:** Build a height-balanced binary search tree containing every value of the sorted array. Multiple balanced tree shapes may be valid.

3. **Two Sum IV - BST**  
   _Easy_

   **Input**

   `root = [5,3,6,2,4,null,7], k = 9`

   **Output**

   `true`

   **Problem:** Check whether two nodes in the BST have values that sum to the target.

4. **Validate BST**  
   _Medium_

   **Input**

   `root = [2,1,3]`

   **Output**

   `true`

   **Problem:** Check whether every node satisfies the strict binary-search-tree ordering bounds imposed by all its ancestors.

---

### Kth / Range

**Priority:** Should  
**Core technique:** Kth / Range

1. **Range Sum of BST**  
   _Easy_

   **Input**

   `root = [10,5,15,3,7,null,18], low = 7, high = 15`

   **Output**

   `32`

   **Problem:** Add the values of all tree nodes that lie inclusively between low and high.

2. **Kth Smallest Element in a BST**  
   _Medium_

   **Input**

   `root = [3,1,4,null,2], k = 1`

   **Output**

   `1`

   **Problem:** Return the value occupying position k in the BST's ascending order, where k is one-based.

3. **Trim a BST**  
   _Medium_

   **Input**

   `root = [1,0,2], low = 1, high = 2`

   **Output**

   `[1,null,2]`

   **Problem:** Remove any node whose value is outside the inclusive range while keeping the BST valid.

4. **BST Iterator**  
   _Medium_

   **Input**

   `operations = ["BSTIterator","next","next","hasNext","next","hasNext","next","hasNext"], arguments = [[[7,3,15,null,null,9,20]],[],[],[],[],[],[],[]]`

   **Output**

   `[null,3,7,true,9,true,15,true]`

   **Problem:** Design an iterator over a BST that returns values in ascending order and reports whether another value remains.

5. **Count of Range Sum**  
   _Hard_

   **Input**

   `nums = [-2, 5, -1], lower = -2, upper = 2`

   **Output**

   `3`

   **Problem:** Count contiguous subarrays whose sums lie inclusively between lower and upper.

---

### LCA / Successor

**Priority:** Should  
**Core technique:** LCA / Successor

1. **LCA of a BST**  
   _Medium_

   **Input**

   `root = [6,2,8,0,4,7,9,null,null,3,5], p = 2, q = 8`

   **Output**

   `6`

   **Problem:** Find the lowest node in the BST whose subtree contains both given nodes; a node may be its own ancestor.

2. **Inorder Successor in BST**  
   _Medium_

   **Input**

   `root = [2,1,3], p = 1`

   **Output**

   `2`

   **Problem:** Return the next larger node in inorder traversal order for the given node in a BST.

3. **Recover Binary Search Tree**  
   _Medium_

   **Input**

   `root = [3,1,4,null,null,2]`

   **Output**

   `[2,1,4,null,null,3]`

   **Problem:** Restore a BST in which exactly two node values were swapped by mistake, changing only those values.

---

### Balanced / Augmented

**Priority:** Advanced  
**Core technique:** Balanced / Augmented

1. **Balance a BST**  
   _Medium_

   **Input**

   `root = [1,null,2,null,3,null,4,null,null]`

   **Output**

   `[2,1,3,4]`

   **Problem:** Rebuild the BST so it becomes height-balanced while preserving every value.

2. **Convert Sorted List to BST**  
   _Medium_

   **Input**

   `head = [-10,-3,0,5,9]`

   **Output**

   `[0,-3,9,-10,null,5]`

   **Problem:** Construct a height-balanced BST from a sorted singly linked list.

3. **Count of Smaller Numbers After Self**  
   _Hard_

   **Input**

   `nums = [5, 2, 6, 1]`

   **Output**

   `[2, 1, 1, 0]`

   **Problem:** For each array element, count later elements that are strictly smaller.

---

### BST Iterators & Queries

**Priority:** Should  
**Core technique:** BST Iterators & Queries

1. **Find Mode in Binary Search Tree**  
   _Easy_

   **Input**

   `root = [1,null,2,2]`

   **Output**

   `[2]`

   **Problem:** Return all values that occur with the greatest frequency in a BST.

2. **Convert BST to Greater Tree**  
   _Easy_

   **Input**

   `root=[4,1,6,0,2,5,7,null,null,null,3,null,null,null,8]`

   **Output**

   `[30,36,21,36,35,26,15,null,null,null,33,null,null,null,8]`

   **Problem:** Replace each value with its value plus all original values greater than or equal to it.

3. **Increasing Order Search Tree**  
   _Easy_

   **Input**

   `root=[5,3,6,2,4,null,8,1,null,null,null,7,9]`

   **Output**

   `[1,null,2,null,3,null,4,null,5,null,6,null,7,null,8,null,9]`

   **Problem:** Rewire the BST into an increasing right-only chain.

4. **Minimum Distance Between BST Nodes**  
   _Easy_

   **Input**

   `root=[4,2,6,1,3]`

   **Output**

   `1`

   **Problem:** Find the smallest difference between values of two distinct nodes.

5. **Two Sum IV - Input is a BST**  
   _Easy_

   **Input**

   `root=[5,3,6,2,4,null,7], k=9`

   **Output**

   `true`

   **Problem:** Check whether two distinct tree values sum to k.

6. **Binary Search Tree Iterator II**  
   _Medium_

   **Input**

   `inorder values=[1,2,3], calls=[next,next,prev,next]`

   **Output**

   `[1,2,1,2]`

   **Problem:** Support in-order traversal with next and backward movement among visited values.

7. **Closest Binary Search Tree Value**  
   _Medium_

   **Input**

   `root=[4,2,5,1,3], target=3.714286`

   **Output**

   `4`

   **Problem:** Return the tree value nearest to the numeric target.

8. **Closest Binary Search Tree Value II**  
   _Medium_

   **Input**

   `root = [4, 2, 5, 1, 3], target = 3.714286, k = 2`

   **Output**

   `[4, 3]`

   **Problem:** Return the k node values in the BST closest to target.

9. **Two Sum BSTs**  
   _Medium_

   **Input**

   `root1=[2,1,4], root2=[1,0,3], target=5`

   **Output**

   `true`

   **Problem:** Check if a value from each tree sums to the target.

10. **Inorder Successor in BST**  
   _Medium_

   **Input**

   `root = [2, 1, 3], p = node 1`

   **Output**

   `node 2`

   **Problem:** Return the node with the smallest value strictly greater than p's value, or null if none exists.

11. **All Elements in Two Binary Search Trees**  
   _Medium_

   **Input**

   `root1=[2,1,4], root2=[1,0,3]`

   **Output**

   `[0,1,1,2,3,4]`

   **Problem:** Return the values from both BSTs in nondecreasing order.

12. **Binary Search Tree Iterator**  
   _Medium_

   **Input**

   `root = [7,3,15,null,null,9,20]`

   **Output**

   `[3,7,9,15,20]`

   **Problem:** Design an iterator that yields the values in a BST in sorted order without flattening the tree.

13. **Binary Search Tree to Greater Sum Tree**  
   _Medium_

   **Input**

   `root = [4, 1, 6, 0, 2, 5, 7, null, null, null, 3, null, null, null, 8]`

   **Output**

   `[30, 36, 21, 36, 35, 26, 15, null, null, null, 33, null, null, null, 8]`

   **Problem:** Replace each node value by its original value plus the values of all original keys greater than it.

14. **Closest Nodes Queries in a Binary Search Tree**  
   _Medium_

   **Input**

   `root=[6,2,13,1,4,9,15,null,null,null,null,null,null,14], queries=[2,5,16]`

   **Output**

   `[[2,2],[4,6],[15,-1]]`

   **Problem:** For each query return the greatest value at most it and the least value at least it, using -1 when absent.

15. **Convert Binary Search Tree to Sorted Doubly Linked List**  
   _Medium_

   **Input**

   `root = [4, 2, 5, 1, 3]`

   **Output**

   `1 <-> 2 <-> 3 <-> 4 <-> 5 (circular)`

   **Problem:** Convert the BST in place to a circular doubly linked list ordered by node value.

16. **Convert Sorted List to Binary Search Tree**  
   _Medium_

   **Input**

   `head = [-10, -3, 0, 5, 9]`

   **Output**

   `[0, -3, 9, -10, null, 5]`

   **Problem:** Build a height-balanced BST containing all sorted linked-list values.

17. **Depth of BST Given Insertion Order**  
   _Medium_

   **Input**

   `order=[3,2,1,4]`

   **Output**

   `2`

   **Problem:** Build a BST by inserting values in order and return its maximum depth in edges.

18. **Inorder Successor in BST II**  
   _Medium_

   **Input**

   `tree = [2, 1, 3], node = 1`

   **Output**

   `node 2`

   **Problem:** Using the node's parent pointer, find its next node in inorder traversal or return null if no successor exists.

---

### BST Construction

**Priority:** Advanced  
**Core technique:** BST Construction

1. **Unique Binary Search Trees**  
   _Medium_

   **Input**

   `n=3`

   **Output**

   `5`

   **Problem:** Count structurally distinct BSTs containing values 1 through n.

2. **Unique Binary Search Trees II**  
   _Medium_

   **Input**

   `n=3`

   **Output**

   `5 trees`

   **Problem:** Generate all structurally unique BSTs containing values 1 through n.

3. **Construct BST from Preorder Traversal**  
   _Medium_

   **Input**

   `preorder = [8, 5, 1, 7, 10, 12]`

   **Output**

   `[8, 5, 10, 1, 7, null, 12]`

   **Problem:** Construct the BST whose preorder traversal is the given sequence of distinct values.

4. **Serialize and Deserialize BST**  
   _Medium_

   **Input**

   `root = [2, 1, 3]`

   **Output**

   `[2, 1, 3]`

   **Problem:** Encode a BST as a string and decode it back into an equivalent tree.

5. **Largest BST Subtree**  
   _Medium_

   **Input**

   `root=[10,5,15,1,8,null,7]`

   **Output**

   `3`

   **Problem:** Return the node count of the largest subtree satisfying strict BST order.

6. **Convert Sorted Array to Binary Search Tree**  
   _Medium_

   **Input**

   `nums=[-10,-3,0,5,9]`

   **Output**

   `[0,-3,9,-10,null,5]`

   **Problem:** Build a height-balanced BST from the sorted input values.

7. **Construct Binary Search Tree from Preorder Traversal**  
   _Medium_

   **Input**

   `preorder = [8, 5, 1, 7, 10, 12]`

   **Output**

   `[8, 5, 10, 1, 7, null, 12]`

   **Problem:** Return the BST determined by the given preorder sequence.

8. **Balance a Binary Search Tree**  
   _Medium_

   **Input**

   `root=[1,null,2,null,3,null,4]`

   **Output**

   `[2,1,3,null,null,null,4]`

   **Problem:** Rearrange the existing values into a height-balanced BST.

---

## 10. Heap / Priority Queue

_70 problem entries_

### Top-K

**Priority:** Must  
**Core technique:** Top-K

1. **Last Stone Weight**  
   _Easy_

   **Input**

   `stones = [2,7,4,1,8,1]`

   **Output**

   `1`

   **Problem:** Repeatedly smash the two heaviest stones: remove both if equal, otherwise keep their positive weight difference. Return the final weight, or zero.

2. **Kth Largest Element in a Stream**  
   _Easy_

   **Input**

   `nums = [4,5,8,2], k = 3`

   **Output**

   `[4,5,5,5]`

   **Problem:** As values are added, return the kth largest element seen so far after each insertion.

3. **The K Weakest Rows in a Matrix**  
   _Easy_

   **Input**

   `mat = [[1,1,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,1,0,0,0],[1,1,1,1,1]], k = 3`

   **Output**

   `[0,2,3]`

   **Problem:** Return the indices of the k rows with the fewest soldiers, breaking ties by smaller row index.

4. **Delete Greatest Value in Each Row**  
   _Easy_

   **Input**

   `grid = [[1,2,4],[3,3,1]]`

   **Output**

   `8`

   **Problem:** Remove the largest value from each row and sum the remaining row maxima.

5. **Final Array State After K Multiplication Operations I**  
   _Easy_

   **Input**

   `nums = [2,3,3,1,2], k = 3`

   **Output**

   `[1,1,2,2,3]`

   **Problem:** Repeatedly multiply the smallest element by 2 until k operations are performed.

6. **Find Subsequence of Length K With the Largest Sum**  
   _Easy_

   **Input**

   `nums = [2,1,3,4], k = 3`

   **Output**

   `[2,3,4]`

   **Problem:** Choose a subsequence of length k whose sum is as large as possible while preserving original order.

7. **Find X-Sum of All K-Long Subarrays I**  
   _Easy_

   **Input**

   `nums = [1,2,3,4,5], k = 2, x = 3`

   **Output**

   `28`

   **Problem:** For each window of length k, compute the sum of the largest x values and return the total across all windows.

8. **High Five**  
   _Easy_

   **Input**

   `items = [[1,95],[1,91],[1,93],[1,60],[2,75],[2,70],[2,55]], k = 5`

   **Output**

   `[[1,92],[2,70]]`

   **Problem:** For each student, keep the top five scores and return the average score for each student.

9. **Largest Number After Digit Swaps by Parity**  
   _Easy_

   **Input**

   `num = 1234`

   **Output**

   `3412`

   **Problem:** Swap digits of even and odd parity to build the largest possible number while preserving the original digit multiset.

10. **Make Array Zero by Subtracting Equal Amounts**  
   _Easy_

   **Input**

   `nums = [1,5,0,3,5]`

   **Output**

   `3`

   **Problem:** Repeat the operation of subtracting the minimum positive element from every positive value until the array becomes all zeros.

11. **Minimum Amount of Time to Fill Cups**  
   _Easy_

   **Input**

   `amount = [1,3,4]`

   **Output**

   `7`

   **Problem:** Find the minimum time needed to fill all cups when one fill operation works on only one cup at a time.

12. **Minimum Number Game**  
   _Easy_

   **Input**

   `nums = [5,4,2,3]`

   **Output**

   `[3,2,5,4]`

   **Problem:** Repeatedly take the two smallest numbers, append their sum to the answer, and then pair them in a game-like transformation.

13. **Rearrange Array by Removing Distinct Values**  
   _Easy_

   **Input**

   `nums = [2,3,1,6,5]`

   **Output**

   `[1,2,3,5,6]`

   **Problem:** Rearrange the array by repeatedly choosing the smallest remaining value after removing the distinct set of values at each step.

14. **Kth Largest Element in an Array**  
   _Medium_

   **Input**

   `nums = [3,2,1,5,6,4], k = 2`

   **Output**

   `5`

   **Problem:** Return the value that would appear at position k when the array is ordered from largest to smallest; duplicates count as separate positions.

15. **K Closest Points to Origin**  
   _Medium_

   **Input**

   `points = [[1,3],[-2,2]], k = 1`

   **Output**

   `[[-2,2]]`

   **Problem:** Return any k points with the smallest Euclidean distances to the origin; compare squared distances to avoid square roots.

16. **Find K Pairs with Smallest Sums**  
   _Medium_

   **Input**

   `nums1 = [1,7,11], nums2 = [2,4,6], k = 3`

   **Output**

   `[[1,2],[1,4],[1,6]]`

   **Problem:** Return the k pairs with the smallest sums formed by taking one number from each array.

17. **Top K Frequent Words**  
   _Medium_

   **Input**

   `words=["i","love","leetcode","i","love","coding"], k=2`

   **Output**

   `["i","love"]`

   **Problem:** Return the k most frequent words, breaking frequency ties lexicographically.

18. **Maximum Subsequence Score**  
   _Medium_

   **Input**

   `nums1 = [1,3,3,4], nums2 = [2,1,3,4], k = 2`

   **Output**

   `19`

   **Problem:** Pick k indices to maximize the sum of selected values from nums1 multiplied by the minimum selected value from nums2.

19. **Top K Frequent Elements**  
   _Medium_

   **Input**

   `nums = [1,1,1,2,2,3], k = 2`

   **Output**

   `[1,2]`

   **Problem:** Return the k values that occur most often. The result may be in any order, and the input guarantees a unique answer.

20. **Average Height of Buildings in Each Segment**  
   _Medium_

   **Input**

   `heights = [5,3,4,1,6], k = 2`

   **Output**

   `[4,3,5]`

   **Problem:** Average the height of buildings in each contiguous segment after removing the outliers, then return the resulting per-segment averages.

21. **Avoid Flood in The City**  
   _Medium_

   **Input**

   `rains = [1,2,3,4]`

   **Output**

   `[0,0,0,0]`

   **Problem:** Use dry days strategically to avoid flooding by scheduling draining events between rain days.

22. **Campus Bikes**  
   _Medium_

   **Input**

   `workers = [[0,0],[2,1]], bikes = [[1,2],[3,3]]`

   **Output**

   `[1,0]`

   **Problem:** Assign each worker to a bike to minimize total travel distance while respecting a one-to-one pairing.

23. **Choose K Elements With Maximum Sum**  
   _Medium_

   **Input**

   `nums = [1,2,3,4,5], k = 3`

   **Output**

   `12`

   **Problem:** Choose k values from the array whose sum is as large as possible while keeping the original selection process simple.

24. **Construct String With Repeat Limit**  
   _Medium_

   **Input**

   `s = "cczazcc"`

   **Output**

   `"zzccac"`

   **Problem:** Build the lexicographically largest string using all characters while limiting how many times the same character can repeat consecutively.

---

### Two Heaps

**Priority:** Should  
**Core technique:** Two Heaps

1. **Find K Pairs with Smallest Sums**  
   _Medium_

   **Input**

   `nums1 = [1, 7, 11], nums2 = [2, 4, 6], k = 3`

   **Output**

   `[[1, 2], [1, 4], [1, 6]]`

   **Problem:** Return the k pairs, one value from each sorted array, having the smallest sums.

2. **Find Median from Data Stream**  
   _Hard_

   **Input**

   `operations = ["MedianFinder","addNum","addNum","findMedian","addNum","findMedian"], values = [[],[1],[2],[],[3],[]]`

   **Output**

   `[null,null,null,1.5,null,2.0]`

   **Problem:** Support adding integers and querying the median of all values seen so far. For an even count, average the two central values.

3. **Sliding Window Median**  
   _Hard_

   **Input**

   `nums=[1,3,-1,-3,5,3,6,7], k=3`

   **Output**

   `[1,-1,-1,3,5,6]`

   **Problem:** Return each window median, averaging the middle pair when the window size is even.

4. **IPO**  
   _Hard_

   **Input**

   `k = 2, w = 0, profits = [1, 2, 3], capital = [0, 1, 1]`

   **Output**

   `4`

   **Problem:** Choose at most k feasible projects to maximize final capital; a project is feasible when current capital meets its requirement.

---

### Merge K / Scheduling

**Priority:** Should  
**Core technique:** Merge K / Scheduling

1. **Meeting Rooms II**  
   _Medium_

   **Input**

   `intervals = [[0,30],[5,10],[15,20]]`

   **Output**

   `2`

   **Problem:** Find the minimum number of rooms needed to host all meetings, with a room reusable when one meeting ends as another begins.

2. **Reorganize String**  
   _Medium_

   **Input**

   `s="aab"`

   **Output**

   `aba`

   **Problem:** Rearrange characters so equal letters are never adjacent, or return empty if impossible.

3. **Task Scheduler**  
   _Medium_

   **Input**

   `tasks = ["A","A","A","B","B","B"], n = 2`

   **Output**

   `8`

   **Problem:** Schedule unit-duration tasks so identical labels are separated by at least n intervals. Return the shortest schedule length, counting idle intervals.

4. **Find K Pairs with Smallest Sums**  
   _Medium_

   **Input**

   `nums1 = [1, 7, 11], nums2 = [2, 4, 6], k = 3`

   **Output**

   `[[1, 2], [1, 4], [1, 6]]`

   **Problem:** Return the k value pairs with the smallest pair sums from the two sorted input arrays.

5. **Meeting Rooms III**  
   _Medium_

   **Input**

   `n=2, meetings=[[0,10],[1,5],[2,7],[3,4]]`

   **Output**

   `0`

   **Problem:** Assign each meeting to the lowest-index free room, delaying it if needed, and return the most-used room.

6. **Single-Threaded CPU**  
   _Medium_

   **Input**

   `tasks=[[1,2],[2,4],[3,2],[4,1]]`

   **Output**

   `[0,2,3,1]`

   **Problem:** Schedule available tasks by shortest processing time, breaking ties by original index.

7. **Merge k Sorted Lists**  
   _Hard_

   **Input**

   `lists = [[1, 4, 5], [1, 3, 4], [2, 6]]`

   **Output**

   `[1, 1, 2, 3, 4, 4, 5, 6]`

   **Problem:** Merge all k sorted linked lists into one sorted linked list.

8. **Smallest Range Covering Elements from K Lists**  
   _Hard_

   **Input**

   `nums=[[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]`

   **Output**

   `[20,24]`

   **Problem:** Find the narrowest interval containing at least one element from each sorted list.

9. **Minimum Cost to Hire K Workers**  
   _Hard_

   **Input**

   `quality = [10, 20, 5], wage = [70, 50, 30], k = 2`

   **Output**

   `105.0`

   **Problem:** Hire exactly k workers while paying each the same wage-to-quality ratio, meeting every worker's minimum wage expectation, and minimize total cost.

10. **IPO**  
   _Hard_

   **Input**

   `k = 2, w = 0, profits = [1, 2, 3], capital = [0, 1, 1]`

   **Output**

   `4`

   **Problem:** Select up to k projects whose capital requirements are affordable, maximizing the resulting capital.

11. **Smallest Range Covering K Lists**  
   _Hard_

   **Input**

   `nums = [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]`

   **Output**

   `[20, 24]`

   **Problem:** Find the smallest inclusive range containing at least one number from each sorted list.

---

### Heap Optimization

**Priority:** Advanced  
**Core technique:** Heap Optimization

1. **Smallest Range Covering K Lists**  
   _Hard_

   **Input**

   `nums = [[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]`

   **Output**

   `[20, 24]`

   **Problem:** Find the smallest inclusive range containing at least one value from each sorted list.

2. **Minimum Cost to Hire K Workers**  
   _Hard_

   **Input**

   `quality = [10, 20, 5], wage = [70, 50, 30], k = 2`

   **Output**

   `105.0`

   **Problem:** Hire exactly k workers at a common wage-to-quality ratio satisfying every minimum wage, minimizing total payment.

3. **Trapping Rain Water II**  
   _Hard_

   **Input**

   `heightMap = [[1,4,3,1,3,2],[3,2,1,3,2,4],[2,3,3,2,3,1]]`

   **Output**

   `4`

   **Problem:** Given a 2D elevation map, return the total volume of water it can trap after raining.

---

### Heap Basics

**Priority:** Must  
**Core technique:** Heap Basics

1. **Kth Largest Element in a Stream**  
   _Easy_

   **Input**

   `k = 3, initial = [4, 5, 8, 2], add values = [3, 5, 10]`

   **Output**

   `[4, 5, 5]`

   **Problem:** After each added value, report the kth largest element among all values seen so far.

2. **Relative Ranks**  
   _Easy_

   **Input**

   `score=[5,4,3,2,1]`

   **Output**

   `["Gold Medal","Silver Medal","Bronze Medal","4","5"]`

   **Problem:** Rank scores descending, using medals for the first three and numeric ranks afterward.

3. **The K Weakest Rows in a Matrix**  
   _Easy_

   **Input**

   `mat = [[1,1,0,0,0],[1,1,1,1,0],[1,0,0,0,0],[1,1,0,0,0],[1,1,1,1,1]], k = 3`

   **Output**

   `[2, 0, 3]`

   **Problem:** Return the row indices with the fewest soldiers, breaking ties by smaller row index.

4. **Maximum Product of Two Elements in an Array**  
   _Easy_

   **Input**

   `nums=[3,4,5,2]`

   **Output**

   `12`

   **Problem:** Maximize the product of two distinct values after subtracting one from each.

5. **Last Stone Weight**  
   _Easy_

   **Input**

   `stones = [2, 7, 4, 1, 8, 1]`

   **Output**

   `1`

   **Problem:** Repeatedly smash the two heaviest stones; equal stones vanish and otherwise the difference remains.

6. **Minimum Cost to Connect Sticks**  
   _Medium_

   **Input**

   `sticks = [2,4,3]`

   **Output**

   `14`

   **Problem:** Connect all sticks by repeatedly joining the two shortest; each join costs their combined length. Return the total cost.

7. **Sort an Array**  
   _Medium_

   **Input**

   `nums=[5,2,3,1]`

   **Output**

   `[1,2,3,5]`

   **Problem:** Return all input integers in nondecreasing order.

8. **Seat Reservation Manager**  
   _Medium_

   **Input**

   `operations = ["SeatManager","reserve","reserve","unreserve","reserve"], arguments = [[5],[],[],[1],[]]`

   **Output**

   `[null,1,2,null,1]`

   **Problem:** Manage numbered seats by always reserving the smallest unreserved seat and allowing a seat to be released.

9. **Take Gifts From the Richest Pile**  
   _Medium_

   **Input**

   `gifts=[25,64,9,4,100], k=4`

   **Output**

   `29`

   **Problem:** Repeat k times: replace a largest pile by its integer square root, then sum remaining gifts.

---

### Frequency & Greedy

**Priority:** Should  
**Core technique:** Frequency & Greedy

1. **Rearrange String k Distance Apart**  
   _Medium_

   **Input**

   `s = "aabbcc", k = 3`

   **Output**

   `"abcabc"`

   **Problem:** Rearrange the characters so identical characters are at least k positions apart, or return an empty string if impossible.

2. **Least Number of Unique Integers after K Removals**  
   _Medium_

   **Input**

   `arr=[5,5,4], k=1`

   **Output**

   `1`

   **Problem:** Remove k elements to minimize the number of distinct remaining values.

3. **Furthest Building You Can Reach**  
   _Medium_

   **Input**

   `heights=[4,2,7,6,9,14,12], bricks=5, ladders=1`

   **Output**

   `4`

   **Problem:** Use bricks or ladders for climbs and return the furthest reachable building.

4. **Maximum Performance of a Team**  
   _Medium_

   **Input**

   `n = 6, speed = [2, 10, 3, 1, 5, 8], efficiency = [5, 4, 3, 9, 7, 2], k = 2`

   **Output**

   `60`

   **Problem:** Choose at most k engineers to maximize total speed times the team's minimum efficiency.

5. **Seat Reservation Manager**  
   _Medium_

   **Input**

   `operations = ["SeatManager","reserve","reserve","unreserve","reserve"], values = [[5],[2],[3],[2],[5]]`

   **Output**

   `[2,3,5]`

   **Problem:** Manage seat reservations by always allocating the smallest available seat and allowing unreservation when needed.

---

### Kth in Structures

**Priority:** Should  
**Core technique:** Kth in Structures

1. **Ugly Number II**  
   _Medium_

   **Input**

   `n=10`

   **Output**

   `12`

   **Problem:** Return the nth positive integer whose prime factors are limited to 2, 3, and 5.

2. **Super Ugly Number**  
   _Medium_

   **Input**

   `n = 12, primes = [2, 7, 13, 19]`

   **Output**

   `32`

   **Problem:** Return the nth positive integer whose prime factors all belong to the given prime list.

3. **Kth Smallest Prime Fraction**  
   _Medium_

   **Input**

   `arr = [1, 2, 3, 5], k = 3`

   **Output**

   `[2, 5]`

   **Problem:** Among fractions arr[i]/arr[j] with i < j, return the kth smallest as numerator and denominator.

4. **Find K Closest Elements**  
   _Medium_

   **Input**

   `arr=[1,2,3,4,5], k=4, x=3`

   **Output**

   `[1,2,3,4]`

   **Problem:** Return the k values closest to x, preferring smaller values on ties, in sorted order.

5. **Kth Largest Element in an Array**  
   _Medium_

   **Input**

   `nums = [3, 2, 1, 5, 6, 4], k = 2`

   **Output**

   `5`

   **Problem:** Return the kth largest value in the array, counting duplicate values separately.

6. **Kth Smallest Element in a Sorted Matrix**  
   _Medium_

   **Input**

   `matrix=[[1,5,9],[10,11,13],[12,13,15]], k=8`

   **Output**

   `13`

   **Problem:** Return the kth smallest value in a row- and column-sorted matrix.

7. **Kth Smallest Number in Multiplication Table**  
   _Hard_

   **Input**

   `m = 3, n = 3, k = 5`

   **Output**

   `3`

   **Problem:** Return the kth smallest value in the m-by-n multiplication table.

8. **Find K-th Smallest Pair Distance**  
   _Hard_

   **Input**

   `nums = [1, 3, 1], k = 1`

   **Output**

   `0`

   **Problem:** Return the kth smallest absolute difference among all pairs of distinct array positions.

---

### Hard Heap

**Priority:** Advanced  
**Core technique:** Hard Heap

1. **Process Tasks Using Servers**  
   _Medium_

   **Input**

   `servers=[3,3,2], tasks=[1,2,3,2,1,2]`

   **Output**

   `[2,2,0,2,1,2]`

   **Problem:** Assign tasks to available servers by lowest weight then index, waiting when none are free.

2. **Single-Threaded CPU**  
   _Medium_

   **Input**

   `tasks = [[1, 2], [2, 4], [3, 2], [4, 1]]`

   **Output**

   `[0, 2, 3, 1]`

   **Problem:** Process available tasks by shortest processing time, breaking ties by original index; return their execution order.

3. **Maximum Frequency Stack**  
   _Hard_

   **Input**

   `operations = ["FreqStack","push","push","push","push","push","push","pop","pop","pop","pop"], arguments = [[],[5],[7],[5],[7],[4],[5],[],[],[],[]]`

   **Output**

   `[null,null,null,null,null,null,null,5,7,4,7]`

   **Problem:** Implement a stack that pops the most frequent value, breaking frequency ties by most recent insertion.

4. **Course Schedule III**  
   _Hard_

   **Input**

   `courses=[[100,200],[200,1300],[1000,1250],[2000,3200]]`

   **Output**

   `3`

   **Problem:** Take as many courses as possible while each finishes no later than its deadline.

5. **Minimum Number of Refueling Stops**  
   _Hard_

   **Input**

   `target = 100, startFuel = 10, stations = [[10,60],[20,30],[30,30],[60,40]]`

   **Output**

   `2`

   **Problem:** Return the fewest stations required to reach the target, or -1 if it cannot be reached.

6. **The Skyline Problem**  
   _Hard_

   **Input**

   `buildings = [[2,9,10],[3,7,15],[5,12,12],[15,20,10],[19,24,8]]`

   **Output**

   `[[2,10],[3,15],[7,12],[12,0],[15,10],[20,8],[24,0]]`

   **Problem:** Return the critical points where the outline of the union of buildings changes height.

---

## 11. Graph

_122 problem entries_

### BFS / DFS

**Priority:** Must  
**Core technique:** BFS / DFS

1. **Find if Path Exists in Graph**  
   _Easy_

   **Input**

   `n = 5, edges = [[0,1],[1,2],[2,0],[3,4]], source = 0, destination = 4`

   **Output**

   `false`

   **Problem:** Given an undirected graph, determine whether a path connects the two specified vertices.

2. **Keys and Rooms**  
   _Easy_

   **Input**

   `rooms = [[1],[2],[3],[]]`

   **Output**

   `true`

   **Problem:** Starting in room 0, determine whether keys found in visited rooms let you enter every room.

3. **Clone Graph**  
   _Medium_

   **Input**

   `adjList = [[2,4],[1,3],[2,4],[1,3]], start = 1`

   **Output**

   `[[2,4],[1,3],[2,4],[1,3]]`

   **Problem:** Return a deep copy of a connected undirected graph given a reference to one of its nodes.

4. **Number of Provinces**  
   _Medium_

   **Input**

   `isConnected = [[1,1,0],[1,1,0],[0,0,1]]`

   **Output**

   `2`

   **Problem:** Count the groups of cities connected directly or through other cities.

5. **All Paths From Source to Target**  
   _Medium_

   **Input**

   `graph = [[1,2],[3],[3],[]]`

   **Output**

   `[[0,1,3],[0,2,3]]`

   **Problem:** List every path from node 0 to the final node in a directed acyclic graph.

6. **Is Graph Bipartite?**  
   _Medium_

   **Input**

   `graph = [[1,3],[0,2],[1,3],[0,2]]`

   **Output**

   `true`

   **Problem:** Determine whether an undirected graph can be split into two groups so every edge joins different groups.

7. **Possible Bipartition**  
   _Medium_

   **Input**

   `n = 4, dislikes = [[1,2],[1,3],[2,4]]`

   **Output**

   `true`

   **Problem:** Check whether people can be assigned to two groups such that no disliked pair shares a group.

8. **Minimum Genetic Mutation**  
   _Medium_

   **Input**

   `start = "AACCGGTT", end = "AACCGGTA", bank = ["AACCGGTA"]`

   **Output**

   `1`

   **Problem:** Find the fewest one-character changes needed to transform the start gene into the end gene using only valid genes in the bank.

9. **Shortest Bridge**  
   _Medium_

   **Input**

   `grid = [[0,1],[1,0]]`

   **Output**

   `1`

   **Problem:** Find the minimum number of water cells that must be changed to connect the two islands.

10. **Reorder Routes to Make All Paths Lead to the City Zero**  
   _Medium_

   **Input**

   `n = 6, connections = [[0,1],[1,3],[2,3],[4,0],[4,5]]`

   **Output**

   `3`

   **Problem:** Reverse the fewest directed roads so every city can reach city 0.

---

### Components & Cycle

**Priority:** Must  
**Core technique:** Components & Cycle

1. **Number of Connected Components**  
   _Medium_

   **Input**

   `n = 5, edges = [[0,1],[1,2],[3,4]]`

   **Output**

   `2`

   **Problem:** Count the connected components in an undirected graph with vertices numbered from 0 to n-1.

2. **Course Schedule**  
   _Medium_

   **Input**

   `numCourses = 2, prerequisites = [[1,0]]`

   **Output**

   `true`

   **Problem:** Determine whether all courses can be completed given prerequisite pairs.

3. **Is Graph Bipartite**  
   _Medium_

   **Input**

   `graph = [[1,2],[0,3],[0,3],[1,2]]`

   **Output**

   `true`

   **Problem:** Color every vertex with one of two colors so that each edge joins differently colored vertices; return whether this is possible.

4. **Graph Valid Tree**  
   _Medium_

   **Input**

   `n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]`

   **Output**

   `true`

   **Problem:** Check whether the undirected graph is connected and has no cycle.

---

### Topological Sort

**Priority:** Should  
**Core technique:** Topological Sort

1. **Course Schedule II**  
   _Medium_

   **Input**

   `numCourses = 2, prerequisites = [[1,0]]`

   **Output**

   `[0,1]`

   **Problem:** Return a valid order for completing courses, or an empty list if prerequisites form a cycle.

2. **Minimum Height Trees**  
   _Medium_

   **Input**

   `n = 4, edges = [[1,0],[1,2],[1,3]]`

   **Output**

   `[1]`

   **Problem:** Return the tree node or nodes that can serve as roots of minimum height.

3. **Parallel Courses**  
   _Medium_

   **Input**

   `n = 3, relations = [[1,3],[2,3]]`

   **Output**

   `2`

   **Problem:** Given course prerequisites, return the minimum number of semesters needed when any number of available courses may be taken together.

4. **Sequence Reconstruction**  
   _Medium_

   **Input**

   `nums = [1,2,3], sequences = [[1,2],[1,3],[2,3]]`

   **Output**

   `true`

   **Problem:** Determine whether the supplied subsequences uniquely determine the original sequence.

5. **Find All Possible Recipes from Given Supplies**  
   _Medium_

   **Input**

   `recipes = ["bread"], ingredients = [["yeast","flour"]], supplies = ["yeast","flour"]`

   **Output**

   `["bread"]`

   **Problem:** Return every recipe that can be prepared from the initial supplies and ingredients of other obtainable recipes.

6. **Course Schedule**  
   _Medium_

   **Input**

   `numCourses = 2, prerequisites = [[1,0]]`

   **Output**

   `true`

   **Problem:** Determine whether all courses can be completed given prerequisite pairs.

7. **Find Eventual Safe States**  
   _Medium_

   **Input**

   `graph = [[1,2],[2,3],[5],[0],[5],[],[]]`

   **Output**

   `[2,4,5,6]`

   **Problem:** Return the vertices from which every possible path eventually ends at a terminal vertex.

8. **Sort Items by Groups Respecting Dependencies**  
   _Medium_

   **Input**

   `n = 2, m = 1, group = [0,0], beforeItems = [[],[0]]`

   **Output**

   `[0,1]`

   **Problem:** Order items so every prerequisite comes first and items from each group remain contiguous; return any valid ordering or an empty list.

9. **All Ancestors of a Node in a Directed Acyclic Graph**  
   _Medium_

   **Input**

   `n = 4, edges = [[0,3],[0,1],[1,2],[2,3]]`

   **Output**

   `[[],[],[1],[0,1,2]]`

   **Problem:** For each node in a directed acyclic graph, return its ancestors in sorted order.

10. **All Paths from Source Lead to Destination**  
   _Medium_

   **Input**

   `n = 3, edges = [[0,1],[0,2]], source = 0, destination = 2`

   **Output**

   `false`

   **Problem:** Decide whether every route starting at source eventually reaches destination, with no dead ends or cycles.

11. **Apply Substitutions**  
   _Medium_

   **Input**

   `replacements = [["A","tea"],["B","$A$ time"]], text = "$B$!"`

   **Output**

   `"tea time!"`

   **Problem:** Replace each variable token by its replacement value, resolving references to other variables.

12. **Alien Dictionary**  
   _Hard_

   **Input**

   `words = ["wrt","wrf","er","ett","rftt"]`

   **Output**

   `"wertf"`

   **Problem:** Infer a character order consistent with the sorted alien words; return an order or an empty string if constraints conflict.

13. **Parallel Courses III**  
   _Hard_

   **Input**

   `n = 3, relations = [[1,3],[2,3]], time = [3,2,5]`

   **Output**

   `8`

   **Problem:** Return the minimum time needed to complete every course when courses may run concurrently after their prerequisites.

---

### Union-Find

**Priority:** Should  
**Core technique:** Union-Find

1. **Accounts Merge**  
   _Medium_

   **Input**

   `accounts = [["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]`

   **Output**

   `[["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],["John","johnnybravo@mail.com"],["Mary","mary@mail.com"]]`

   **Problem:** Merge accounts that share an email, sorting each merged email list and retaining the account name.

2. **Most Stones Removed**  
   _Medium_

   **Input**

   `stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]`

   **Output**

   `5`

   **Problem:** Remove as many stones as possible while leaving one stone in each connected row-or-column group.

3. **Satisfiability of Equality Equations**  
   _Medium_

   **Input**

   `equations = ["a==b","b!=a"]`

   **Output**

   `false`

   **Problem:** Determine whether all equality and inequality statements over lowercase variables can hold simultaneously.

4. **Most Stones Removed with Same Row or Column**  
   _Medium_

   **Input**

   `stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]`

   **Output**

   `5`

   **Problem:** Remove as many stones as possible while each removed stone shares a row or column with a remaining stone.

5. **Number of Operations to Make Network Connected**  
   _Medium_

   **Input**

   `n = 4, connections = [[0,1],[0,2],[1,2]]`

   **Output**

   `1`

   **Problem:** Return the fewest cable moves needed to connect all computers, or -1 when there are too few cables.

---

### BFS Shortest Path

**Priority:** Should  
**Core technique:** BFS Shortest Path

1. **Word Ladder**  
   _Medium_

   **Input**

   `beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]`

   **Output**

   `5`

   **Problem:** Find the fewest one-letter word changes from beginWord to endWord, using only words in the supplied list.

2. **Open the Lock**  
   _Medium_

   **Input**

   `deadends = ["0201","0101","0102","1212","2002"], target = "0202"`

   **Output**

   `6`

   **Problem:** Find the fewest one-wheel turns from 0000 to target without entering a forbidden lock state.

3. **Snakes and Ladders**  
   _Medium_

   **Input**

   `board = [[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1],[-1,35,-1,-1,13,-1],[-1,-1,-1,-1,-1,-1],[-1,15,-1,-1,-1,-1]]`

   **Output**

   `4`

   **Problem:** Find the fewest dice throws needed to reach the final square, following at most one snake or ladder after each throw.

4. **Shortest Path with Alternating Colors**  
   _Medium_

   **Input**

   `n = 3, redEdges = [[0,1],[1,2]], blueEdges = []`

   **Output**

   `[0,1,-1]`

   **Problem:** For each node, find the shortest path from node 0 whose consecutive edges alternate colors.

5. **Minimum Genetic Mutation**  
   _Medium_

   **Input**

   `start = "AACCGGTT", end = "AACCGGTA", bank = ["AACCGGTA"]`

   **Output**

   `1`

   **Problem:** Return the fewest single-character mutations needed to reach the target using only valid bank sequences, or -1.

6. **Shortest Bridge**  
   _Medium_

   **Input**

   `grid = [[0,1],[1,0]]`

   **Output**

   `1`

   **Problem:** Find the minimum number of water cells to flip to connect the two islands.

7. **Bulb Switcher II**  
   _Medium_

   **Input**

   `n = 1, presses = 1`

   **Output**

   `2`

   **Problem:** Count distinct bulb configurations reachable after the given number of presses on the four specified switch types.

8. **Check Knight Tour Configuration**  
   _Medium_

   **Input**

   `grid = [[0,3,6],[5,8,1],[2,7,4]]`

   **Output**

   `false`

   **Problem:** Check whether cells labeled in visit order form a valid knight's tour starting at the upper-left cell.

9. **Coloring A Border**  
   _Medium_

   **Input**

   `grid = [[1,1],[1,2]], row = 0, col = 0, color = 3`

   **Output**

   `[[3,3],[3,2]]`

   **Problem:** Recolor only the boundary cells of the connected component containing the chosen cell.

10. **Count the Number of Houses at a Certain Distance I**  
   _Medium_

   **Input**

   `n = 3, x = 1, y = 3`

   **Output**

   `[6,0,0]`

   **Problem:** For every distance from 1 through n-1, count ordered house pairs at that shortest-path distance in a line with one extra link.

11. **Detonate the Maximum Bombs**  
   _Medium_

   **Input**

   `bombs = [[2,1,3],[6,1,4]]`

   **Output**

   `2`

   **Problem:** Choose one bomb to trigger and return the largest number reachable through chained explosions.

12. **Disconnect Path in a Binary Matrix by at Most One Flip**  
   _Medium_

   **Input**

   `grid = [[1,1],[0,1]]`

   **Output**

   `true`

   **Problem:** Determine whether changing at most one land cell to water can make every top-left-to-bottom-right path impossible.

13. **Employee Importance**  
   _Medium_

   **Input**

   `employees = [[1,5,[2]],[2,3,[]]], id = 1`

   **Output**

   `8`

   **Problem:** Sum the importance of the requested employee and all employees in their reporting subtree.

14. **Even Odd Tree**  
   _Medium_

   **Input**

   `root = [1,10,4,3,5,7,9]`

   **Output**

   `true`

   **Problem:** Check that odd-numbered levels contain strictly increasing odd values and even-numbered levels strictly decreasing even values.

15. **Find All Groups of Farmland**  
   _Medium_

   **Input**

   `land = [[1,0,0],[0,1,1]]`

   **Output**

   `[[[0,0],[0,0]],[[1,1],[1,2]]]`

   **Problem:** Return the top-left and bottom-right corners of each rectangular farmland group.

16. **Find Diameter Endpoints of a Tree**  
   _Medium_

   **Input**

   `n = 4, edges = [[0,1],[1,2],[1,3]]`

   **Output**

   `[2,0]`

   **Problem:** Return endpoints of a longest path in the given tree; either valid diameter endpoint pair is accepted.

17. **Find Distance in a Binary Tree**  
   _Medium_

   **Input**

   `root = [1,2,3], p = 2, q = 3`

   **Output**

   `2`

   **Problem:** Return the number of edges on the shortest path between the two nodes in a binary tree.

18. **Find Elements in a Contaminated Binary Tree**  
   _Medium_

   **Input**

   `root = [-1,null,-1], queries = [1,2]`

   **Output**

   `[false,true]`

   **Problem:** Recover the tree's implicit values using root value 0 and child rules, then report membership for each query.

19. **Find Largest Value in Each Tree Row**  
   _Medium_

   **Input**

   `root = [1,3,2,5,3,null,9]`

   **Output**

   `[1,3,9]`

   **Problem:** Return the maximum node value at each depth of the binary tree.

20. **Find Nearest Right Node in Binary Tree**  
   _Medium_

   **Input**

   `root = [1,2,3,null,4,5,6], u = 4`

   **Output**

   `5`

   **Problem:** Return the node immediately to the right of the given node on its level, or null if none exists.

21. **Find the Level of Tree with Minimum Sum**  
   _Medium_

   **Input**

   `root = [1,7,0,7,-8,null,null]`

   **Output**

   `3`

   **Problem:** Return the one-based level number with the smallest sum of node values, choosing the earliest in a tie.

22. **Shortest Path Visiting All Nodes**  
   _Hard_

   **Input**

   `graph = [[1,2,3],[0],[0],[0]]`

   **Output**

   `4`

   **Problem:** Find the length of a shortest walk that visits every vertex at least once; the walk may start anywhere.

23. **Shortest Path in a Grid with Obstacles Elimination**  
   _Hard_

   **Input**

   `grid = [[0,0,0],[1,1,0],[0,0,0],[0,1,1],[0,0,0]], k = 1`

   **Output**

   `6`

   **Problem:** Find the shortest four-directional route from the upper-left to lower-right while removing at most k obstacle cells.

---

### Dijkstra

**Priority:** Advanced  
**Core technique:** Dijkstra

1. **Network Delay Time**  
   _Medium_

   **Input**

   `times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2`

   **Output**

   `2`

   **Problem:** Find how long a signal from node k takes to reach every node; return -1 if some node is unreachable.

2. **Path With Minimum Effort**  
   _Medium_

   **Input**

   `heights = [[1,2,2],[3,8,2],[5,3,5]]`

   **Output**

   `2`

   **Problem:** Move between adjacent grid cells while minimizing the largest height difference on any single step.

3. **Cheapest Flights Within K Stops**  
   _Medium_

   **Input**

   `n = 4, flights = [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], src = 0, dst = 3, k = 1`

   **Output**

   `700`

   **Problem:** Return the cheapest fare from source to destination using at most k intermediate stops, or -1.

4. **Digit Operations to Make Two Integers Equal**  
   _Medium_

   **Input**

   `n = 10, m = 12`

   **Output**

   `22`

   **Problem:** Find the minimum cost to change n into m by incrementing or decrementing one digit at a time without producing a number with a forbidden leading zero; each visited number costs its value.

5. **Find a Safe Walk Through a Grid**  
   _Medium_

   **Input**

   `grid = [[1,1,1],[1,0,1],[1,1,1]], health = 5`

   **Output**

   `true`

   **Problem:** Check whether a path from the upper-left to lower-right leaves health strictly positive after paying each visited cell's cost.

6. **Find Minimum Time to Reach Last Room I**  
   _Medium_

   **Input**

   `moveTime = [[0,4],[4,4]]`

   **Output**

   `6`

   **Problem:** Find the earliest arrival at the bottom-right room when entering a room requires waiting until its opening time.

7. **Find Minimum Time to Reach Last Room II**  
   _Medium_

   **Input**

   `moveTime = [[0,4],[4,4]]`

   **Output**

   `7`

   **Problem:** Find earliest arrival when room transitions alternate between one- and two-second moves and may require waiting for room opening.

8. **Find the City With the Smallest Number of Neighbors at a Threshold Distance**  
   _Medium_

   **Input**

   `n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4`

   **Output**

   `3`

   **Problem:** Choose the city that can reach the fewest other cities within the distance limit; break ties by greatest city index.

9. **Find the Closest Marked Node**  
   _Medium_

   **Input**

   `n = 4, edges = [[0,1,2],[1,2,3],[2,3,1]], marked = [0,0,1,0], start = 0`

   **Output**

   `2`

   **Problem:** Return the marked node with the least shortest-path distance from the start in a nonnegative weighted graph.

10. **Swim in Rising Water**  
   _Hard_

   **Input**

   `grid = [[0,2],[1,3]]`

   **Output**

   `3`

   **Problem:** Find the least water level that permits a four-directional path from the upper-left to the lower-right.

11. **Minimum Cost to Make at Least One Valid Path in a Grid**  
   _Hard_

   **Input**

   `grid = [[1,3],[4,2]]`

   **Output**

   `0`

   **Problem:** Find the fewest direction arrows that must be changed to create a valid route from the top-left to bottom-right.

12. **The Maze III**  
   _Hard_

   **Input**

   `maze = [[0,0,0,0,0],[1,1,0,0,1],[0,0,0,0,0],[0,1,0,0,1],[0,1,0,0,0]], ball = [4,3], hole = [0,1]`

   **Output**

   `"lul"`

   **Problem:** Roll the ball until it hits a wall; return the shortest direction string that reaches the hole, breaking equal-distance ties lexicographically.

---

### Bellman-Ford / Floyd

**Priority:** Advanced  
**Core technique:** Bellman-Ford / Floyd

1. **Find the City With Smallest Number of Neighbors**  
   _Medium_

   **Input**

   `n = 4, edges = [[0,1,3],[1,2,1],[1,3,4],[2,3,1]], distanceThreshold = 4`

   **Output**

   `3`

   **Problem:** Return the city reaching the fewest other cities within the threshold by shortest-path distance; on a tie, select the largest index.

2. **Path with Maximum Probability**  
   _Medium_

   **Input**

   `n = 3, edges = [[0,1],[1,2],[0,2]], succProb = [0.5,0.5,0.2], start = 0, end = 2`

   **Output**

   `0.25`

   **Problem:** Find a route whose edge success probabilities have the greatest product, returning 0 if no route exists.

---

### MST / SCC

**Priority:** Advanced  
**Core technique:** MST / SCC

1. **Min Cost to Connect All Points**  
   _Medium_

   **Input**

   `points = [[0,0],[2,2],[3,10],[5,2],[7,0]]`

   **Output**

   `20`

   **Problem:** Connect every point with minimum total Manhattan distance, using any set of edges that connects all points.

2. **Connecting Cities With Minimum Cost**  
   _Medium_

   **Input**

   `n = 3, connections = [[1,2,5],[1,3,6],[2,3,1]]`

   **Output**

   `6`

   **Problem:** Return the minimum cost to connect all numbered cities, or -1 if they cannot all be connected.

3. **Number of Operations to Make Network Connected**  
   _Medium_

   **Input**

   `n = 4, connections = [[0,1],[0,2],[1,2]]`

   **Output**

   `1`

   **Problem:** Return the fewest cable moves needed to connect all computers, or -1 when there are too few cables.

4. **Critical Connections in a Network**  
   _Hard_

   **Input**

   `n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]`

   **Output**

   `[[1,3]]`

   **Problem:** Return every network edge whose removal would disconnect the graph.

5. **Reconstruct Itinerary**  
   _Hard_

   **Input**

   `tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]`

   **Output**

   `["JFK","MUC","LHR","SFO","SJC"]`

   **Problem:** Use every ticket exactly once to form an itinerary from JFK; choose the lexicographically smallest valid itinerary.

6. **Optimize Water Distribution in a Village**  
   _Hard_

   **Input**

   `n = 3, wells = [1,2,2], pipes = [[1,2,1],[2,3,1]]`

   **Output**

   `3`

   **Problem:** Supply water to every house at minimum cost using wells or pipes; building a well connects that house to a virtual source.

7. **Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree**  
   _Hard_

   **Input**

   `n = 5, edges = [[0,1,1],[1,2,1],[2,3,2],[0,3,2],[0,4,3],[3,4,3],[1,4,6]]`

   **Output**

   `[[[0,1],[2,3,4,5]]]`

   **Problem:** Classify each edge as present in every minimum spanning tree or in at least one but not all such trees.

---

### Graph Basics

**Priority:** Must  
**Core technique:** Graph Basics

1. **Find the Town Judge**  
   _Easy_

   **Input**

   `n = 3, trust = [[1,3],[2,3]]`

   **Output**

   `3`

   **Problem:** Find the person trusted by everyone else who trusts nobody, or return -1 if no such person exists.

2. **Find Center of Star Graph**  
   _Easy_

   **Input**

   `edges = [[1,2],[2,3],[4,2]]`

   **Output**

   `2`

   **Problem:** Return the central vertex connected directly to every other vertex of the star.

3. **Keys and Rooms**  
   _Easy_

   **Input**

   `rooms = [[1],[2],[3],[]]`

   **Output**

   `true`

   **Problem:** Starting in room 0, determine whether keys found in visited rooms let you enter every room.

4. **Find the Degree of Each Vertex**  
   _Easy_

   **Input**

   `n = 3, edges = [[0,1],[1,2]]`

   **Output**

   `[1,2,1]`

   **Problem:** Return the number of incident edges for each vertex in the undirected graph.

5. **Possible Bipartition**  
   _Medium_

   **Input**

   `n = 4, dislikes = [[1,2],[1,3],[2,4]]`

   **Output**

   `true`

   **Problem:** Check whether people can be assigned to two groups such that no disliked pair shares a group.

6. **Number of Operations to Make Network Connected**  
   _Medium_

   **Input**

   `n = 4, connections = [[0,1],[0,2],[1,2]]`

   **Output**

   `1`

   **Problem:** Return the fewest cable moves needed to connect all computers, or -1 when there are too few cables.

7. **Detect Cycles in 2D Grid**  
   _Medium_

   **Input**

   `grid = [["a","a","a"],["a","b","a"],["a","a","a"]]`

   **Output**

   `true`

   **Problem:** Check whether equal-letter cells contain a cycle formed by orthogonally adjacent cells of length at least four.

8. **Determine if a Simple Graph Exists**  
   _Medium_

   **Input**

   `degrees = [2,2,2]`

   **Output**

   `true`

   **Problem:** Determine whether a simple undirected graph with no loops or multiple edges can have the supplied vertex degrees.

9. **Find Champion II**  
   _Medium_

   **Input**

   `n = 3, edges = [[0,1],[1,2]]`

   **Output**

   `0`

   **Problem:** Return the unique vertex with no incoming edge, or -1 if there is not exactly one.

10. **Find the Celebrity**  
   _Medium_

   **Input**

   `n = 3, knows = [[false,true,false],[false,false,false],[false,true,false]]`

   **Output**

   `1`

   **Problem:** Find the person known by everyone who knows nobody, using the provided knows relation; return -1 if absent.

---

### DFS Variants

**Priority:** Should  
**Core technique:** DFS Variants

1. **Evaluate Division**  
   _Medium_

   **Input**

   `equations = [["a","b"],["b","c"]], values = [2.0,3.0], queries = [["a","c"],["c","a"],["a","e"]]`

   **Output**

   `[6.0,0.5,-1.0]`

   **Problem:** Answer ratio queries from known variable equations, returning -1 for an unknown or disconnected pair.

2. **Course Schedule IV**  
   _Medium_

   **Input**

   `numCourses = 3, prerequisites = [[1,0],[2,1]], queries = [[0,1],[1,2],[0,2]]`

   **Output**

   `[true,true,true]`

   **Problem:** For each ordered pair, report whether the first course is a prerequisite of the second (prerequisites use [course, prerequisite] order).

3. **Time Needed to Inform All Employees**  
   _Medium_

   **Input**

   `n = 6, headID = 2, manager = [2,2,-1,2,2,2], informTime = [0,0,1,0,0,0]`

   **Output**

   `1`

   **Problem:** Return the time for the head's message to reach every employee through the management tree.

4. **Array Nesting**  
   _Medium_

   **Input**

   `nums = [5,4,0,3,1,6,2]`

   **Output**

   `4`

   **Problem:** Return the longest chain formed by repeatedly following the array value at the current index before revisiting an index.

5. **Battleships in a Board**  
   _Medium_

   **Input**

   `board = [["X",".","X"],[".",".","X"],[".",".","X"]]`

   **Output**

   `2`

   **Problem:** Count straight horizontal or vertical battleships, with ships separated by at least one empty cell.

6. **Diameter of N-Ary Tree**  
   _Medium_

   **Input**

   `root = [1,null,2,3,4,null,5,6]`

   **Output**

   `3`

   **Problem:** Return the greatest number of edges on a path between any two nodes in the N-ary tree.

7. **Equal Tree Partition**  
   _Medium_

   **Input**

   `root = [5,10,10,null,null,2,3]`

   **Output**

   `true`

   **Problem:** Check whether removing one edge can split the tree into two components with equal node-value sums.

8. **Find Closest Node to Given Two Nodes**  
   _Medium_

   **Input**

   `edges = [2,2,3,-1], node1 = 0, node2 = 1`

   **Output**

   `2`

   **Problem:** Among nodes reachable from both starts, return the one minimizing the larger of the two distances; choose the smallest index in a tie.

9. **Find Leaves of Binary Tree**  
   _Medium_

   **Input**

   `root = [1,2,3,4,5]`

   **Output**

   `[[4,5,3],[2],[1]]`

   **Problem:** Repeatedly remove all current leaves and return their values grouped by removal round.

10. **Find Root of N-Ary Tree**  
   _Medium_

   **Input**

   `nodes = [[1,null,3,2,4],[3,null,5,6]]`

   **Output**

   `1`

   **Problem:** Return the root node from a collection of tree nodes whose child references are given.

11. **Find Subtree Sizes After Changes**  
   _Medium_

   **Input**

   `parent = [-1,0,0,1,1,1], s = "abaabc"`

   **Output**

   `[4,3,1,1,1,1]`

   **Problem:** Reassign each node to its nearest ancestor with the same label, then report each resulting subtree size.

12. **Finish Time of Tasks I**  
   _Medium_

   **Input**

   `n = 3, prerequisites = [[0,1],[1,2]], duration = [3,2,4]`

   **Output**

   `[3,5,9]`

   **Problem:** For each task in a dependency DAG, report its earliest finish time when it starts after all prerequisites finish.

13. **Longest Path With Different Adjacent Characters**  
   _Hard_

   **Input**

   `parent = [-1,0,0,1,1,2], s = "abacbe"`

   **Output**

   `3`

   **Problem:** Find the longest tree path whose neighboring nodes have different characters.

14. **Sum of Distances in Tree**  
   _Hard_

   **Input**

   `n = 6, edges = [[0,1],[0,2],[2,3],[2,4],[2,5]]`

   **Output**

   `[8,12,6,10,10,10]`

   **Problem:** For every tree vertex, return the sum of its distances to all other vertices.

15. **Word Ladder II**  
   _Hard_

   **Input**

   `beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]`

   **Output**

   `[["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]`

   **Problem:** Return every shortest one-letter transformation sequence from beginWord to endWord using dictionary words.

---

### Weighted Paths

**Priority:** Advanced  
**Core technique:** Weighted Paths

1. **The Maze II**  
   _Medium_

   **Input**

   `maze = [[0,0,1,0,0],[0,0,0,0,0],[0,0,0,1,0],[1,1,0,1,1],[0,0,0,0,0]], start = [0,4], destination = [4,4]`

   **Output**

   `12`

   **Problem:** Roll in a direction until a wall stops the ball and return the fewest traveled cells needed to stop at destination, or -1.

2. **Number of Ways to Arrive at Destination**  
   _Medium_

   **Input**

   `n = 7, roads = [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]`

   **Output**

   `4`

   **Problem:** Count shortest-time routes from city 0 to city n-1, modulo 1,000,000,007.

3. **The Maze III**  
   _Hard_

   **Input**

   `maze = [[0,0,0,0,0],[1,1,0,0,1],[0,0,0,0,0],[0,1,0,0,1],[0,1,0,0,0]], ball = [4,3], hole = [0,1]`

   **Output**

   `"lul"`

   **Problem:** Roll the ball until it hits a wall; return the shortest direction string that reaches the hole, breaking equal-distance ties lexicographically.

4. **Minimum Cost to Make at Least One Valid Path in a Grid**  
   _Hard_

   **Input**

   `grid = [[1,3],[4,2]]`

   **Output**

   `0`

   **Problem:** Find the fewest direction arrows that must be changed to create a valid route from the top-left to bottom-right.

5. **Reachable Nodes In Subdivided Graph**  
   _Hard_

   **Input**

   `edges = [[0,1,10],[0,2,1],[1,2,2]], maxMoves = 6, n = 3`

   **Output**

   `13`

   **Problem:** Count original and subdivided nodes reachable from vertex 0 within the move budget.

6. **Minimum Weighted Subgraph With the Required Paths**  
   _Hard_

   **Input**

   `n = 6, edges = [[0,2,2],[0,5,6],[1,0,3],[1,4,5],[2,1,1],[2,3,3],[2,4,4],[3,4,2],[4,5,1]], src1 = 0, src2 = 1, dest = 5`

   **Output**

   `9`

   **Problem:** Find the minimum total edge weight of a subgraph containing paths from both sources to the destination, or -1.

---

### Advanced Graph

**Priority:** Advanced  
**Core technique:** Advanced Graph

1. **Maximum Candies You Can Get from Boxes**  
   _Medium_

   **Input**

   `status = [1,0,1,0], candies = [7,5,4,100], keys = [[],[],[1],[]], containedBoxes = [[1,2],[3],[],[]], initialBoxes = [0]`

   **Output**

   `16`

   **Problem:** Collect boxes that are initially open or unlocked later, using keys and boxes found inside already opened boxes.

2. **Find Eventual Safe States**  
   _Medium_

   **Input**

   `graph = [[1,2],[2,3],[5],[0],[5],[],[]]`

   **Output**

   `[2,4,5,6]`

   **Problem:** Return vertices from which every possible directed path eventually ends at a terminal vertex.

3. **Shortest Cycle in a Graph**  
   _Medium_

   **Input**

   `n = 7, edges = [[0,1],[1,2],[2,0],[3,4],[4,5],[5,3]]`

   **Output**

   `3`

   **Problem:** Return the length of the shortest simple cycle in an undirected graph, or -1 if none exists.

4. **Minimize Malware Spread**  
   _Medium_

   **Input**

   `graph = [[1,1,0],[1,1,0],[0,0,1]], initial = [0,1]`

   **Output**

   `0`

   **Problem:** Remove one initially infected node to minimize eventual infections under component-based spread; choose the smallest index in a tie.

5. **Minimum Number of Days to Disconnect Island**  
   _Hard_

   **Input**

   `grid = [[1,1],[1,1]]`

   **Output**

   `2`

   **Problem:** Find the fewest land cells to remove so the grid has zero islands or more than one island.

6. **Largest Color Value in a Directed Graph**  
   _Hard_

   **Input**

   `colors = "abaca", edges = [[0,1],[0,2],[2,3],[3,4]]`

   **Output**

   `3`

   **Problem:** Return the greatest count of one color along a directed path, or -1 if the graph has a cycle.

7. **Minimum Cost to Reach Destination in Time**  
   _Hard_

   **Input**

   `maxTime = 30, edges = [[0,1,10],[1,2,10],[2,5,10],[0,3,1],[3,4,10],[4,5,15]], passingFees = [5,1,2,20,20,3]`

   **Output**

   `11`

   **Problem:** Reach the final city within the time limit while minimizing the sum of city entry fees; return -1 if impossible.

8. **Critical Connections in a Network**  
   _Hard_

   **Input**

   `n = 4, connections = [[0,1],[1,2],[2,0],[1,3]]`

   **Output**

   `[[1,3]]`

   **Problem:** Return every network edge whose removal would disconnect the graph.

9. **Reachable Nodes In Subdivided Graph**  
   _Hard_

   **Input**

   `edges = [[0,1,10],[0,2,1],[1,2,2]], maxMoves = 6, n = 3`

   **Output**

   `13`

   **Problem:** Count original and subdivided nodes reachable from vertex 0 within the move budget.

10. **Bus Routes**  
   _Hard_

   **Input**

   `routes = [[1,2,7],[3,6,7]], source = 1, target = 6`

   **Output**

   `2`

   **Problem:** Return the fewest bus routes needed to travel from source stop to target stop, or -1.

---

### Classic Extras

**Priority:** Should  
**Core technique:** Classic Extras

1. **Minimum Number of Vertices to Reach All Nodes**  
   _Easy_

   **Input**

   `n = 6, edges = [[0,1],[0,2],[2,5],[3,4],[4,2]]`

   **Output**

   `[0,3]`

   **Problem:** Return the smallest set of vertices from which every node in the DAG is reachable.

2. **Reorder Routes to Make All Paths Lead to the City Zero**  
   _Medium_

   **Input**

   `n = 6, connections = [[0,1],[1,3],[2,3],[4,0],[4,5]]`

   **Output**

   `3`

   **Problem:** Reverse the fewest directed roads so every city can reach city 0.

3. **Count Unreachable Pairs of Nodes in an Undirected Graph**  
   _Medium_

   **Input**

   `n = 7, edges = [[0,2],[0,5],[2,4],[1,6],[5,4]]`

   **Output**

   `14`

   **Problem:** Count unordered pairs of vertices that lie in different connected components.

4. **Find All People With Secret**  
   _Medium_

   **Input**

   `n = 6, meetings = [[1,2,5],[2,3,8],[1,5,10]], firstPerson = 1`

   **Output**

   `[0,1,2,3,5]`

   **Problem:** Return people who learn a secret from person 0 and can pass it during meetings occurring at the same time.

5. **Loud and Rich**  
   _Medium_

   **Input**

   `richer = [[1,0],[2,1],[3,1]], quiet = [3,2,5,4]`

   **Output**

   `[1,1,2,3]`

   **Problem:** For each person, find the quietest person among them and everyone known to be richer than them.

---

## 12. Trie

_38 problem entries_

### Prefix Search

**Priority:** Should  
**Core technique:** Prefix Search

1. **Longest Common Prefix**  
   _Easy_

   **Input**

   `strs = ["flower","flow","flight"]`

   **Output**

   `"fl"`

   **Problem:** Return the longest prefix shared by every string in the input.

2. **Maximum Strong Pair XOR I**  
   _Easy_

   **Input**

   `nums = [1,2,3,4,5]`

   **Output**

   `7`

   **Problem:** Find the largest XOR of two numbers whose absolute difference is no greater than the smaller number.

3. **Phone Number Prefix**  
   _Easy_

   **Input**

   `numbers = ["911", "97625999", "91125426"]`

   **Output**

   `true`

   **Problem:** Determine whether any phone number in the list is a prefix of another listed number.

4. **Implement Trie**  
   _Medium_

   **Input**

   `operations = ["Trie","insert","search","search","startsWith","insert","search"], arguments = [[],["apple"],["apple"],["app"],["app"],["app"],["app"]]`

   **Output**

   `[null,null,true,false,true,null,true]`

   **Problem:** Implement a prefix tree supporting insertion, complete-word lookup, and prefix lookup.

5. **Design Add and Search Words**  
   _Medium_

   **Input**

   `operations = ["WordDictionary","addWord","addWord","addWord","search","search","search","search"], arguments = [[],["bad"],["dad"],["mad"],["pad"],["bad"],[".ad"],["b.."]]`

   **Output**

   `[null,null,null,null,false,true,true,true]`

   **Problem:** Create a dictionary that supports adding words and searching with a dot matching any single character.

6. **Replace Words**  
   _Medium_

   **Input**

   `dictionary = ["cat","bat","rat"], sentence = "the cattle was rattled by the battery"`

   **Output**

   `"the cat was rat by the bat"`

   **Problem:** Replace each sentence word with the shortest dictionary root that is its prefix, when one exists.

7. **Longest Word in Dictionary**  
   _Medium_

   **Input**

   `words = ["w","wo","wor","worl","world"]`

   **Output**

   `"world"`

   **Problem:** Return the longest word whose every nonempty prefix is also present; break ties lexicographically.

8. **Prefix and Suffix Search**  
   _Medium_

   **Input**

   `words = ["apple"], queries = [["a","e"],["b",""]]`

   **Output**

   `[0,-1]`

   **Problem:** For each prefix and suffix pair, return the greatest index of a word matching both.

9. **Map Sum Pairs**  
   _Medium_

   **Input**

   `operations = ["MapSum","insert","sum","insert","sum"], arguments = [[],["apple",3],["ap"],["app",2],["ap"]]`

   **Output**

   `[null,null,3,null,5]`

   **Problem:** Support key-value insertion and return the sum of values for all keys beginning with a given prefix.

10. **Search Suggestions System**  
   _Medium_

   **Input**

   `products = ["mobile","mouse","moneypot","monitor","mousepad"], searchWord = "mouse"`

   **Output**

   `[["mobile","moneypot","monitor"],["mobile","moneypot","monitor"],["mouse","mousepad"],["mouse","mousepad"],["mouse","mousepad"]]`

   **Problem:** For each typed prefix, suggest up to three matching product names in lexicographic order.

11. **Number of Matching Subsequences**  
   _Medium_

   **Input**

   `s = "abcde", words = ["a","bb","acd","ace"]`

   **Output**

   `3`

   **Problem:** Count how many given words are subsequences of the string.

12. **Implement Trie (Prefix Tree)**  
   _Medium_

   **Input**

   `operations = ["insert(apple)","search(apple)","search(app)","startsWith(app)"]`

   **Output**

   `[null,true,false,true]`

   **Problem:** Build a prefix tree that supports inserting words, exact-word lookup, and prefix lookup.

13. **Convert Number Words to Digits**  
   _Medium_

   **Input**

   `words = "one two three"`

   **Output**

   `"123"`

   **Problem:** Convert a sequence of English digit words from zero through nine into the corresponding digit string.

---

### Autocomplete

**Priority:** Should  
**Core technique:** Autocomplete

1. **Search Suggestions System**  
   _Medium_

   **Input**

   `products = ["mobile","mouse","moneypot","monitor","mousepad"], searchWord = "mouse"`

   **Output**

   `[["mobile","moneypot","monitor"],["mobile","moneypot","monitor"],["mouse","mousepad"],["mouse","mousepad"],["mouse","mousepad"]]`

   **Problem:** After each typed character, return up to three lexicographically smallest products with that prefix.

2. **Map Sum Pairs**  
   _Medium_

   **Input**

   `operations = ["insert(apple,3)","sum(ap)","insert(app,2)","sum(ap)"]`

   **Output**

   `[null,3,null,5]`

   **Problem:** Support key-value insertion and return the sum of values for keys beginning with a requested prefix.

3. **Typeahead Search**  
   _Medium_

   **Input**

   `dictionary = ["dog", "deer", "deal"], prefix = "de"`

   **Output**

   `["deal", "deer"]`

   **Problem:** Return the dictionary words beginning with the query prefix, in lexicographic order.

4. **Prefix and Suffix Search**  
   _Medium_

   **Input**

   `words = ["apple"], prefix = "a", suffix = "e"`

   **Output**

   `0`

   **Problem:** Return the greatest index of a word matching both the supplied prefix and suffix, or -1 if none matches.

5. **Design Search Autocomplete System**  
   _Hard_

   **Input**

   `sentences = ["i love you","island","ironman","i love leetcode"], times = [5,3,2,2], inputs = "i#"`

   **Output**

   `[["i love you","island","i love leetcode"],[]]`

   **Problem:** Return the three most frequent sentences matching the typed prefix, ordered by frequency then lexicographically.

---

### Trie + DFS / Bitwise

**Priority:** Advanced  
**Core technique:** Trie + DFS / Bitwise

1. **Maximum XOR of Two Numbers**  
   _Medium_

   **Input**

   `nums = [3,10,5,25,2,8]`

   **Output**

   `28`

   **Problem:** Find the maximum XOR obtainable from any two elements of the array.

2. **Maximum XOR of Two Numbers in an Array**  
   _Medium_

   **Input**

   `nums = [3,10,5,25,2,8]`

   **Output**

   `28`

   **Problem:** Choose two distinct array values whose bitwise XOR is as large as possible.

3. **Maximum XOR With an Element From Array**  
   _Medium_

   **Input**

   `nums = [0,1,2,3,4], queries = [[3,1],[1,3],[5,6]]`

   **Output**

   `[3,3,7]`

   **Problem:** For each query, maximize XOR with a value no greater than its limit, returning -1 if none qualifies.

4. **Word Search II**  
   _Hard_

   **Input**

   `board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]`

   **Output**

   `["eat","oath"]`

   **Problem:** Return the supplied words that can be formed by tracing horizontally or vertically adjacent board cells without reusing a cell in one word.

5. **Palindrome Pairs**  
   _Hard_

   **Input**

   `words = ["bat","tab","cat"]`

   **Output**

   `[[0,1],[1,0]]`

   **Problem:** Return all distinct ordered pairs of word indices whose concatenation forms a palindrome.

6. **Stream of Characters**  
   _Hard_

   **Input**

   `words = ["cd","f","kl"], stream = "abcdefghijkl"`

   **Output**

   `[false,false,false,true,false,true,false,false,false,false,false,true]`

   **Problem:** Process characters in a stream and report whether any suffix seen so far matches a dictionary word.

---

### Dictionary

**Priority:** Should  
**Core technique:** Dictionary

1. **Implement Magic Dictionary**  
   _Medium_

   **Input**

   `operations = ["buildDict","search","search"], arguments = [[["hello","leetcode"]],["hello"],["hhllo"]]`

   **Output**

   `[null,false,true]`

   **Problem:** Build a word dictionary and determine whether a query matches a stored word after exactly one character change.

2. **Short Encoding of Words**  
   _Medium_

   **Input**

   `words = ["time","me","bell"]`

   **Output**

   `10`

   **Problem:** Find the length of a shortest string that encodes every word as a suffix followed by a delimiter.

3. **Sum of Prefix Scores of Strings**  
   _Medium_

   **Input**

   `words = ["abc","ab","bc","b"]`

   **Output**

   `[5,4,3,2]`

   **Problem:** For each word, sum the number of input words sharing each of its nonempty prefixes.

4. **Prefix and Suffix Search**  
   _Medium_

   **Input**

   `words = ["apple", "apply"], prefix = "app", suffix = "le"`

   **Output**

   `0`

   **Problem:** For the query prefix and suffix, return the largest index of a matching word, or -1 if there is no match.

5. **Index Pairs of a String**  
   _Medium_

   **Input**

   `text = "thestoryofleetcodeandme", words = ["story","fleet","leetcode"]`

   **Output**

   `[[3,7],[9,13],[10,17]]`

   **Problem:** Return the inclusive start and end positions of every occurrence of any dictionary word in the text.

---

### Hard Trie

**Priority:** Advanced  
**Core technique:** Hard Trie

1. **Count Prefix and Suffix Pairs I**  
   _Easy_

   **Input**

   `words = ["a","aba","ababa","aa"]`

   **Output**

   `4`

   **Problem:** Count index pairs i < j where the earlier word is both a prefix and a suffix of the later word.

2. **Design File System**  
   _Medium_

   **Input**

   `operations = ["FileSystem","createPath","createPath","get"], arguments = [[],["/a",1],["/a/b",2],["/a/b"]]`

   **Output**

   `[null,true,true,2]`

   **Problem:** Create a path with an integer value only when its parent path exists and the path itself does not; support retrieving stored values.

3. **Add Bold Tag in String**  
   _Medium_

   **Input**

   `s = "abcxyz123", words = ["abc", "123"]`

   **Output**

   `"<b>abc</b>xyz<b>123</b>"`

   **Problem:** Wrap every substring occurrence of any dictionary word in bold tags, merging overlapping or adjacent bold ranges.

4. **Bold Words in String**  
   _Medium_

   **Input**

   `s = "abcxyz123", words = ["abc", "123"]`

   **Output**

   `"<b>abc</b>xyz<b>123</b>"`

   **Problem:** Add bold tags around all occurrences of the given words, combining overlapping and adjacent tagged spans.

5. **Camelcase Matching**  
   _Medium_

   **Input**

   `queries = ["FooBar","FooBarTest","FootBall","FrameBuffer","ForceFeedBack"], pattern = "FB"`

   **Output**

   `[true,false,true,true,false]`

   **Problem:** For each query, check whether inserting lowercase letters into the pattern can produce it.

6. **Concatenated Words**  
   _Hard_

   **Input**

   `words = ["cat","cats","catsdogcats","dog","dogcatsdog","hippopotamuses","rat","ratcatdogcat"]`

   **Output**

   `["catsdogcats","dogcatsdog","ratcatdogcat"]`

   **Problem:** Return words that can each be formed by concatenating at least two shorter words from the same dictionary.

7. **Word Squares**  
   _Hard_

   **Input**

   `words = ["area","lead","wall","lady","ball"]`

   **Output**

   `[["wall","area","lead","lady"],["ball","area","lead","lady"]]`

   **Problem:** Return every arrangement of words forming a square where each row equals the corresponding column.

8. **Number of Valid Words for Each Puzzle**  
   _Hard_

   **Input**

   `words = ["aaaa","asas","able","ability","actt","actor","access"], puzzles = ["aboveyz","abrodyz","abslute","absoryz","actresz","gaswxyz"]`

   **Output**

   `[1, 1, 3, 2, 4, 0]`

   **Problem:** For each puzzle, count words whose letters are a subset of its letters and that contain its first letter.

9. **Count Pairs With XOR in a Range**  
   _Hard_

   **Input**

   `nums = [1, 4, 2, 7], low = 2, high = 6`

   **Output**

   `6`

   **Problem:** Count index pairs i < j whose bitwise XOR lies inclusively between low and high.

---

## 13. DSU

_38 problem entries_

### Union-Find Basics

**Priority:** Should  
**Core technique:** Union-Find Basics

1. **Redundant Connection**  
   _Medium_

   **Input**

   `edges = [[1,2],[1,3],[2,3]]`

   **Output**

   `[2,3]`

   **Problem:** Return the edge whose addition first creates a cycle in an otherwise tree-like undirected graph.

2. **Find if Path Exists**  
   _Medium_

   **Input**

   `n = 3, edges = [[0,1],[1,2],[2,0]], source = 0, destination = 2`

   **Output**

   `true`

   **Problem:** Determine whether an undirected path connects the specified source and destination.

3. **Number of Islands II**  
   _Medium_

   **Input**

   `m = 3, n = 3, positions = [[0,0],[0,1],[1,2],[2,1],[1,1]]`

   **Output**

   `[1,1,2,3,1]`

   **Problem:** After each land cell is added to an initially water-filled grid, report the number of four-directionally connected islands.

4. **Number of Provinces**  
   _Medium_

   **Input**

   `isConnected = [[1,0,0],[0,1,1],[0,1,1]]`

   **Output**

   `2`

   **Problem:** Count groups of mutually reachable cities from the given symmetric connection matrix.

5. **Graph Valid Tree**  
   _Medium_

   **Input**

   `n = 5, edges = [[0,1],[0,2],[0,3],[1,4]]`

   **Output**

   `true`

   **Problem:** Determine whether the supplied undirected edges connect all n vertices without making a cycle.

6. **Satisfiability of Equality Equations**  
   _Medium_

   **Input**

   `equations = ["a==b","b!=a"]`

   **Output**

   `false`

   **Problem:** Determine whether all equality and inequality statements over lowercase variables can hold simultaneously.

7. **Accounts Merge**  
   _Medium_

   **Input**

   `accounts = [["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]`

   **Output**

   `[["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],["John","johnnybravo@mail.com"],["Mary","mary@mail.com"]]`

   **Problem:** Merge accounts that share an email, sorting each merged email list and retaining the account name.

8. **Number of Islands**  
   _Medium_

   **Input**

   `grid = [["1","1","0"],["0","1","0"],["0","0","1"]]`

   **Output**

   `2`

   **Problem:** Count connected groups of land cells, where adjacency is horizontal or vertical.

9. **Number of Operations to Make Network Connected**  
   _Medium_

   **Input**

   `n = 4, connections = [[0,1],[0,2],[1,2]]`

   **Output**

   `1`

   **Problem:** Find the fewest cable moves needed to connect all computers, or return -1 if there are not enough cables.

10. **Most Stones Removed with Same Row or Column**  
   _Medium_

   **Input**

   `stones = [[0,0],[0,1],[1,0],[1,2],[2,1],[2,2]]`

   **Output**

   `5`

   **Problem:** Remove as many stones as possible while each removed stone shares a row or column with a remaining stone.

11. **Check if There is a Valid Path in a Grid**  
   _Medium_

   **Input**

   `grid = [[2,4,3],[6,5,2]]`

   **Output**

   `true`

   **Problem:** Check whether street connections form a continuous path from the grid?s top-left to bottom-right cell.

12. **Count Islands With Total Value Divisible by K**  
   _Medium_

   **Input**

   `grid = [[1,2],[3,6]], k = 3`

   **Output**

   `1`

   **Problem:** Count connected land components whose sum of cell values is divisible by k.

13. **Count Servers that Communicate**  
   _Medium_

   **Input**

   `grid = [[1,0],[1,1]]`

   **Output**

   `3`

   **Problem:** Count servers that share a row or column with at least one other server.

14. **Count the Number of Complete Components**  
   _Medium_

   **Input**

   `n = 6, edges = [[0,1],[0,2],[1,2],[3,4]]`

   **Output**

   `1`

   **Problem:** Count connected components in an undirected graph where every pair of vertices is joined by an edge.

15. **Find the Safest Path in a Grid**  
   _Medium_

   **Input**

   `grid = [[0,0,1],[0,0,0],[0,0,0]]`

   **Output**

   `2`

   **Problem:** Among paths between the corners, maximize the minimum Manhattan distance from any thief cell.

16. **Lexicographically Smallest Equivalent String**  
   _Medium_

   **Input**

   `s1 = "parker", s2 = "morris", baseStr = "parser"`

   **Output**

   `"makkek"`

   **Problem:** Use character equivalences to replace letters and produce the lexicographically smallest possible result.

17. **Longest Uploaded Prefix**  
   _Medium_

   **Input**

   `n = 4, uploads = [3,1,2,4]`

   **Output**

   `[0,1,3,4]`

   **Problem:** After each upload, report the longest prefix of numbers from 1 through n that have all been uploaded.

---

### Components

**Priority:** Should  
**Core technique:** Components

1. **Longest Consecutive Sequence**  
   _Medium_

   **Input**

   `nums = [100,4,200,1,3,2]`

   **Output**

   `4`

   **Problem:** Find the length of the longest run of consecutive integer values, regardless of their order in the array.

2. **Evaluate Division**  
   _Medium_

   **Input**

   `equations = [["a","b"],["b","c"]], values = [2.0,3.0], queries = [["a","c"],["c","a"],["a","e"]]`

   **Output**

   `[6.0,0.5,-1.0]`

   **Problem:** Answer ratio queries from known variable equations, returning -1 for an unknown or disconnected pair.

3. **Smallest String With Swaps**  
   _Medium_

   **Input**

   `s = "dcab", pairs = [[0,3],[1,2]]`

   **Output**

   `"bacd"`

   **Problem:** Return the lexicographically smallest string obtainable by repeatedly swapping positions in any supplied pair.

---

### Kruskal / Rollback

**Priority:** Advanced  
**Core technique:** Kruskal / Rollback

1. **Find Critical and Pseudo-Critical Edges**  
   _Hard_

   **Input**

   `n = 5, edges = [[0,1,1],[1,2,1],[2,3,2],[0,3,2],[0,4,3],[3,4,3],[1,4,6]]`

   **Output**

   `[[0,1],[2,3,4,5]]`

   **Problem:** Classify edges that occur in every minimum spanning tree and edges that occur in at least one but not every such tree.

2. **Checking Existence of Edge Length Limited Paths**  
   _Hard_

   **Input**

   `n = 3, edgeList = [[0,1,2],[1,2,4],[2,0,8],[1,0,16]], queries = [[0,1,2],[0,2,5]]`

   **Output**

   `[false,true]`

   **Problem:** For each query, check whether a path exists using only edges whose weights are strictly below its limit.

---

### Applications

**Priority:** Should  
**Core technique:** Applications

1. **Remove Max Number of Edges to Keep Graph Fully Traversable**  
   _Medium_

   **Input**

   `n = 4, edges = [[3,1,1],[3,2,1],[1,2,1],[3,4,2],[4,1,2]]`

   **Output**

   `2`

   **Problem:** Remove the largest number of edges while keeping the graph connected for both Alice and Bob.

2. **Accounts Merge**  
   _Medium_

   **Input**

   `accounts = [["John","johnsmith@mail.com","john_newyork@mail.com"],["John","johnsmith@mail.com","john00@mail.com"],["Mary","mary@mail.com"],["John","johnnybravo@mail.com"]]`

   **Output**

   `[["John","john00@mail.com","john_newyork@mail.com","johnsmith@mail.com"],["John","johnnybravo@mail.com"],["Mary","mary@mail.com"]]`

   **Problem:** Merge accounts that share an email, sorting each merged email list and retaining the account name.

3. **Similar String Groups**  
   _Medium_

   **Input**

   `strs = ["tars","rats","arts","star"]`

   **Output**

   `2`

   **Problem:** Group strings connected by swaps of two positions; return the number of groups.

4. **Smallest String With Swaps**  
   _Medium_

   **Input**

   `s = "dcab", pairs = [[0,3],[1,2]]`

   **Output**

   `"bacd"`

   **Problem:** Return the lexicographically smallest string obtainable by repeatedly swapping positions in any supplied pair.

5. **Number of Islands II**  
   _Medium_

   **Input**

   `m = 3, n = 3, positions = [[0,0],[0,1],[1,2],[2,1],[1,1]]`

   **Output**

   `[1,1,2,3,1]`

   **Problem:** After each land cell is added to an initially water-filled grid, report the number of four-directionally connected islands.

6. **Maximize Distance to Closest Person**  
   _Medium_

   **Input**

   `seats = [1,0,0,0,1,0,1]`

   **Output**

   `2`

   **Problem:** Choose an empty seat to maximize distance to the nearest occupied seat.

7. **Last Day Where You Can Still Cross**  
   _Hard_

   **Input**

   `row = 2, col = 2, cells = [[1,1],[1,2],[2,1],[2,2]]`

   **Output**

   `2`

   **Problem:** Find the last day on which a path of land cells still connects the grid?s top row to its bottom row.

8. **Largest Component Size by Common Factor**  
   _Hard_

   **Input**

   `nums = [4,6,15,35]`

   **Output**

   `4`

   **Problem:** Return the largest connected group where numbers are linked when they share a factor greater than one.

9. **Rank Transform of a Matrix**  
   _Hard_

   **Input**

   `matrix = [[1,2],[3,4]]`

   **Output**

   `[[1,2],[2,3]]`

   **Problem:** Replace each matrix value with its rank while respecting value order and equal values in shared rows or columns.

10. **Optimize Water Distribution in a Village**  
   _Hard_

   **Input**

   `n = 3, wells = [1,2,2], pipes = [[1,2,1],[2,3,1]]`

   **Output**

   `3`

   **Problem:** Find the minimum total cost to supply water to every house using wells and connecting pipes.

---

### Hard DSU

**Priority:** Advanced  
**Core technique:** Hard DSU

1. **Minimize Malware Spread**  
   _Medium_

   **Input**

   `graph = [[1,1,0],[1,1,0],[0,0,1]], initial = [0,1]`

   **Output**

   `0`

   **Problem:** Remove one initially infected node to minimize final infection; choose the smallest index in a tie.

2. **Bricks Falling When Hit**  
   _Hard_

   **Input**

   `grid = [[1,0,0,0],[1,1,1,0]], hits = [[1,0]]`

   **Output**

   `[2]`

   **Problem:** For each hit, report how many bricks fall afterward, excluding the brick directly hit; bricks remain stable only when connected to the top.

3. **Minimize Malware Spread II**  
   _Hard_

   **Input**

   `graph = [[1,1,0],[1,1,0],[0,0,1]], initial = [0,1]`

   **Output**

   `0`

   **Problem:** Remove one initially infected node and all its incident edges to minimize eventual spread; choose the smallest index on a tie.

4. **Redundant Connection II**  
   _Hard_

   **Input**

   `edges = [[1,2],[2,3],[3,4],[4,1],[1,5]]`

   **Output**

   `[4,1]`

   **Problem:** Remove the edge that leaves a directed graph with exactly one rooted tree spanning all nodes.

5. **Process Restricted Friend Requests**  
   _Hard_

   **Input**

   `n = 3, restrictions = [[0,1]], requests = [[0,2],[2,1]]`

   **Output**

   `[true,false]`

   **Problem:** Accept a friendship request only when merging the groups would not place a restricted pair in the same component.

6. **Number of Good Paths**  
   _Hard_

   **Input**

   `vals = [1,3,2,1,3], edges = [[0,1],[0,2],[2,3],[2,4]]`

   **Output**

   `6`

   **Problem:** Count singleton paths and simple paths whose endpoints share a value and whose intermediate values do not exceed that endpoint value.

---

## 14. Bitmask / Bitset

_59 problem entries_

### Bit Manipulation

**Priority:** Should  
**Core technique:** Bit Manipulation

1. **Number of 1 Bits**  
   _Easy_

   **Input**

   `n = 11`

   **Output**

   `3`

   **Problem:** Count the set bits in the binary representation of the given unsigned integer.

2. **Counting Bits**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `[0,1,1,2,1,2]`

   **Problem:** For each integer from 0 through n, report how many 1 bits it contains.

3. **Reverse Bits**  
   _Easy_

   **Input**

   `n = 00000010100101000001111010011100`

   **Output**

   `964176192`

   **Problem:** Reverse the order of all 32 bits in an unsigned integer and return the resulting value.

4. **Power of Two**  
   _Easy_

   **Input**

   `n = 16`

   **Output**

   `true`

   **Problem:** Determine whether the positive integer is an exact power of two.

5. **Hamming Distance**  
   _Easy_

   **Input**

   `x = 1, y = 4`

   **Output**

   `2`

   **Problem:** Count the bit positions at which the two integers have different values.

6. **Binary Gap**  
   _Easy_

   **Input**

   `n = 22`

   **Output**

   `2`

   **Problem:** Return the greatest distance between consecutive set bits in the binary representation.

7. **Binary Prefix Divisible By 5**  
   _Easy_

   **Input**

   `nums = [0,1,1]`

   **Output**

   `[true,false,false]`

   **Problem:** For every prefix of a binary array, report whether its represented number is divisible by five.

8. **Binary Watch**  
   _Easy_

   **Input**

   `turnedOn = 1`

   **Output**

   `["0:01","0:02","0:04","0:08","0:16","0:32","1:00","2:00","4:00","8:00"]`

   **Problem:** Return every valid watch time whose hour and minute LEDs contain exactly the requested number of lit bits.

9. **Bitwise OR of Adjacent Elements**  
   _Easy_

   **Input**

   `nums = [1,2,3,4]`

   **Output**

   `[3,3,7]`

   **Problem:** Return the bitwise OR of each adjacent pair in order.

10. **Bitwise OR of Even Numbers in an Array**  
   _Easy_

   **Input**

   `nums = [1,2,4,3]`

   **Output**

   `6`

   **Problem:** Return the bitwise OR of all even values in the array, or zero if there are none.

11. **Check ASCII Palindromic**  
   _Easy_

   **Input**

   `s = "racecar"`

   **Output**

   `true`

   **Problem:** Check whether the supplied ASCII string reads identically from left to right and right to left.

12. **Check if Bitwise OR Has Trailing Zeros**  
   _Easy_

   **Input**

   `nums = [2,4]`

   **Output**

   `true`

   **Problem:** Return whether the bitwise OR of at least two array values is even, so its binary form ends in zero.

13. **Complement of Base 10 Integer**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `2`

   **Problem:** Flip each bit in the binary representation without leading zeroes and return the resulting integer.

14. **Construct the Minimum Bitwise Array I**  
   _Easy_

   **Input**

   `nums = [2,3,5,7]`

   **Output**

   `[-1,1,4,3]`

   **Problem:** For each odd value, return the smallest nonnegative x satisfying x OR (x+1) = that value; use -1 when no such x exists.

15. **Convert a Number to Hexadecimal**  
   _Easy_

   **Input**

   `num = 26`

   **Output**

   `"1a"`

   **Problem:** Return the lowercase hexadecimal representation of a signed 32-bit integer.

16. **Count Monobit Integers**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `2`

   **Problem:** Count positive integers at most n whose binary representation consists entirely of one bits.

17. **Count Pairs Of Similar Strings**  
   _Easy_

   **Input**

   `words = ["aba","aabb","abcd","bac","aabc"]`

   **Output**

   `2`

   **Problem:** Count pairs of words containing exactly the same set of distinct letters.

18. **Count the Number of Consistent Strings**  
   _Easy_

   **Input**

   `allowed = "ab", words = ["ad","bd","aaab","baa","badab"]`

   **Output**

   `2`

   **Problem:** Count words containing only characters from the allowed-character set.

19. **Count Triplets with Even XOR Set Bits I**  
   _Easy_

   **Input**

   `nums = [0,0,0]`

   **Output**

   `1`

   **Problem:** Count index triples i < j < k whose XOR has an even number of set bits.

20. **Decode XORed Array**  
   _Easy_

   **Input**

   `encoded = [1,2,3], first = 1`

   **Output**

   `[1,0,2,1]`

   **Problem:** Reconstruct the original array when each encoded value is the XOR of adjacent original values.

21. **Divide Array Into Equal Pairs**  
   _Easy_

   **Input**

   `nums = [3,2,3,2,2,2]`

   **Output**

   `true`

   **Problem:** Check whether the array can be split into pairs of equal values.

22. **Exactly One Consecutive Set Bits Pair**  
   _Easy_

   **Input**

   `n = 6`

   **Output**

   `true`

   **Problem:** Check whether the binary representation has exactly one adjacent pair of set bits.

23. **Find the K-or of an Array**  
   _Easy_

   **Input**

   `nums = [7,12,9,8,9,15], k = 4`

   **Output**

   `9`

   **Problem:** For each bit position, set that bit in the result when it appears in at least k array values.

24. **Find the K-th Character in String Game I**  
   _Easy_

   **Input**

   `k = 5`

   **Output**

   `"b"`

   **Problem:** In the recursively expanded game string, each new block is formed by incrementing every letter in the previous block cyclically; return its kth character.

25. **Find the XOR of Numbers Which Appear Twice**  
   _Easy_

   **Input**

   `nums = [1,2,1,3,2,5]`

   **Output**

   `3`

   **Problem:** XOR together the distinct values that occur exactly twice in the array.

26. **Bitwise ORs of Subarrays**  
   _Medium_

   **Input**

   `arr = [1,2,4]`

   **Output**

   `6`

   **Problem:** Return the number of distinct bitwise-OR values produced by all nonempty contiguous subarrays.

27. **Minimum One Bit Operations to Make Integers Zero**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `2`

   **Problem:** Under the allowed rule?toggle bit 0, or toggle bit i when bit i-1 is set and every lower bit is zero?return the fewest operations needed to change n to zero.

28. **Find the K-th Character in String Game II**  
   _Medium_

   **Input**

   `k = 2, operations = [1]`

   **Output**

   `"b"`

   **Problem:** Return the kth character after each operation either duplicates the current string or appends a letter-incremented copy.

29. **Maximum XOR for Each Query**  
   _Medium_

   **Input**

   `nums = [0,1,1,3], maximumBit = 2`

   **Output**

   `[0,3,2,3]`

   **Problem:** For each query, choose a value below 2^maximumBit maximizing its XOR with the remaining array prefix, then remove the prefix's last value.

---

### XOR Patterns

**Priority:** Should  
**Core technique:** XOR Patterns

1. **Single Number**  
   _Easy_

   **Input**

   `nums = [4,1,2,1,2]`

   **Output**

   `4`

   **Problem:** In an array where every value except one occurs twice, return the value that occurs once.

2. **Missing Number**  
   _Easy_

   **Input**

   `nums = [3,0,1]`

   **Output**

   `2`

   **Problem:** Return the missing value from the distinct numbers spanning the range 0 through the array length.

3. **Single Number II**  
   _Medium_

   **Input**

   `nums = [2,2,3,2]`

   **Output**

   `3`

   **Problem:** Find the value appearing once when every other value appears exactly three times.

4. **Single Number III**  
   _Medium_

   **Input**

   `nums = [1,2,1,3,2,5]`

   **Output**

   `[3,5]`

   **Problem:** Return the two values appearing once when all other values appear exactly twice.

5. **Maximum XOR of Two Numbers in an Array**  
   _Medium_

   **Input**

   `nums = [3,10,5,25,2,8]`

   **Output**

   `28`

   **Problem:** Return the largest XOR obtainable from any two distinct array elements.

---

### Subsets / Bitmask DP

**Priority:** Advanced  
**Core technique:** Subsets / Bitmask DP

1. **Subsets**  
   _Medium_

   **Input**

   `nums = [1,2]`

   **Output**

   `[[],[1],[2],[1,2]]`

   **Problem:** Return every subset of the distinct input values.

2. **Maximum Product of Word Lengths**  
   _Medium_

   **Input**

   `words = ["abcw","baz","foo","bar","xtfn","abcdef"]`

   **Output**

   `16`

   **Problem:** Find the largest product of lengths among two words that share no letters.

3. **Partition to K Equal Sum Subsets**  
   _Medium_

   **Input**

   `nums = [4,3,2,3,5,2,1], k = 4`

   **Output**

   `true`

   **Problem:** Determine whether all numbers can be partitioned into k nonempty subsets with equal sums.

4. **Maximum Length of a Concatenated String with Unique Characters**  
   _Medium_

   **Input**

   `arr = ["un","iq","ue"]`

   **Output**

   `4`

   **Problem:** Choose strings whose concatenation has no repeated characters and return its maximum possible length.

5. **Can I Win**  
   _Medium_

   **Input**

   `maxChoosableInteger = 10, desiredTotal = 11`

   **Output**

   `false`

   **Problem:** Determine whether the first player can force the running total to reach the target by choosing unused integers.

6. **Shortest Path Visiting All Nodes**  
   _Hard_

   **Input**

   `graph = [[1,2,3],[0],[0],[0]]`

   **Output**

   `4`

   **Problem:** Find the length of a shortest walk that visits every vertex at least once; the walk may start anywhere.

7. **Minimum Incompatibility**  
   _Hard_

   **Input**

   `nums = [1,2,1,4], k = 2`

   **Output**

   `4`

   **Problem:** Partition the values into k equal-sized groups with no duplicates in a group, minimizing the sum of each group's maximum-minus-minimum; return -1 if impossible.

---

### Bit Tricks

**Priority:** Should  
**Core technique:** Bit Tricks

1. **Power of Four**  
   _Easy_

   **Input**

   `n = 16`

   **Output**

   `true`

   **Problem:** Determine whether an integer is a power of four.

2. **Number Complement**  
   _Easy_

   **Input**

   `num = 5`

   **Output**

   `2`

   **Problem:** Flip every bit in the binary representation up to its most significant set bit and return the resulting integer.

3. **Binary Number with Alternating Bits**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `true`

   **Problem:** Check whether every adjacent pair of bits in the positive integer differs.

4. **Sum of Two Integers**  
   _Medium_

   **Input**

   `a = 2, b = 3`

   **Output**

   `5`

   **Problem:** Compute the sum of two integers without using the plus or minus operators.

5. **Bitwise AND of Numbers Range**  
   _Medium_

   **Input**

   `left = 5, right = 7`

   **Output**

   `4`

   **Problem:** Compute the bitwise AND of every integer in the inclusive interval from left to right.

6. **Minimum Flips to Make a OR b Equal to c**  
   _Medium_

   **Input**

   `a = 2, b = 6, c = 5`

   **Output**

   `3`

   **Problem:** Find the fewest individual bit flips in a or b needed to make their bitwise OR equal c.

---

### Bitmask DP

**Priority:** Advanced  
**Core technique:** Bitmask DP

1. **Beautiful Arrangement**  
   _Medium_

   **Input**

   `n = 2`

   **Output**

   `2`

   **Problem:** Count permutations of 1 through n where each position and its value divide one another.

2. **Smallest Sufficient Team**  
   _Hard_

   **Input**

   `reqSkills = ["java","nodejs","reactjs"], people = [["java"],["nodejs"],["nodejs","reactjs"]]`

   **Output**

   `[0,2]`

   **Problem:** Return a minimum-size set of people whose combined skills cover every required skill.

3. **Find the Shortest Superstring**  
   _Hard_

   **Input**

   `words = ["alex","loves","leetcode"]`

   **Output**

   `"alexleetcodeloves"`

   **Problem:** Return a shortest string containing every input word as a substring; any shortest answer is accepted.

4. **Number of Ways to Wear Different Hats**  
   _Hard_

   **Input**

   `hats = [[3,4],[4,5],[5]]`

   **Output**

   `1`

   **Problem:** Assign one distinct acceptable hat to each person and count valid assignments modulo 1,000,000,007.

5. **Minimum Number of Work Sessions to Finish the Tasks**  
   _Hard_

   **Input**

   `tasks = [1,2,3], sessionTime = 3`

   **Output**

   `2`

   **Problem:** Complete all tasks in the fewest sessions, with total task duration in each session no greater than the limit.

6. **Parallel Courses II**  
   _Hard_

   **Input**

   `n = 4, relations = [[2,1],[3,1],[1,4]], k = 2`

   **Output**

   `3`

   **Problem:** Find the fewest semesters needed to finish all courses, taking at most k available courses per semester.

7. **Maximum Students Taking Exam**  
   _Hard_

   **Input**

   `seats = [["#",".","#","#",".","#"],[".","#","#","#","#","."],["#",".","#","#",".","#"]]`

   **Output**

   `4`

   **Problem:** Seat the maximum number of students without placing two students so they can copy from one another horizontally or diagonally.

8. **Minimum Cost to Connect Two Groups of Points**  
   _Hard_

   **Input**

   `cost = [[15,96],[36,2]]`

   **Output**

   `17`

   **Problem:** Connect every point in both groups with minimum edge cost, ensuring each point has at least one connection.

9. **Shortest Path Visiting All Nodes**  
   _Hard_

   **Input**

   `graph = [[1,2,3],[0],[0],[0]]`

   **Output**

   `4`

   **Problem:** Find the length of a shortest walk that visits every vertex at least once; the walk may start anywhere.

---

### Meet in the Middle

**Priority:** Should  
**Core technique:** Meet in the Middle

1. **Closest Subsequence Sum**  
   _Medium_

   **Input**

   `nums = [5,-7,3,5], goal = 6`

   **Output**

   `0`

   **Problem:** Choose any subsequence whose sum is as close as possible to goal and return the absolute difference.

2. **Split Array With Same Average**  
   _Medium_

   **Input**

   `nums = [1,2,3,4,5,6,7,8]`

   **Output**

   `true`

   **Problem:** Determine whether the array can be split into two nonempty parts with equal average.

3. **Partition Array Into Two Arrays to Minimize Sum Difference**  
   _Medium_

   **Input**

   `nums = [3,9,7,3]`

   **Output**

   `2`

   **Problem:** Split the even-length array into equal-sized groups minimizing the absolute difference between their sums.

---

## 15. Recursion & Backtracking

_76 problem entries_

### Subsets / Combinations

**Priority:** Must  
**Core technique:** Subsets / Combinations

1. **Subsets**  
   _Medium_

   **Input**

   `nums = [1,2]`

   **Output**

   `[[],[1],[2],[1,2]]`

   **Problem:** Generate all subsets of the input list, with no value used more than once in a subset.

2. **Subsets II**  
   _Medium_

   **Input**

   `nums = [1,2,2]`

   **Output**

   `[[],[1],[1,2],[1,2,2],[2],[2,2]]`

   **Problem:** Return unique subsets when the input may contain repeated values.

3. **Combinations**  
   _Medium_

   **Input**

   `n = 4, k = 2`

   **Output**

   `[[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]`

   **Problem:** List every selection of k distinct numbers from the range 1 through n.

4. **Combination Sum**  
   _Medium_

   **Input**

   `candidates = [2,3,6,7], target = 7`

   **Output**

   `[[2,2,3],[7]]`

   **Problem:** Return unique candidate combinations summing to target; each candidate may be reused.

5. **Combination Sum II**  
   _Medium_

   **Input**

   `candidates = [10,1,2,7,6,1,5], target = 8`

   **Output**

   `[[1,1,6],[1,2,5],[1,7],[2,6]]`

   **Problem:** Return unique combinations that sum to the target, using each candidate at most once.

6. **Combination Sum III**  
   _Medium_

   **Input**

   `k = 3, n = 7`

   **Output**

   `[[1,2,4]]`

   **Problem:** Find combinations of k distinct digits from 1 through 9 whose sum is n.

7. **Combination Sum IV**  
   _Medium_

   **Input**

   `nums = [1,2,3], target = 4`

   **Output**

   `7`

   **Problem:** Count ordered sequences of the given positive numbers whose sum is the target.

8. **Letter Combinations of a Phone Number**  
   _Medium_

   **Input**

   `digits = "23"`

   **Output**

   `["ad","ae","af","bd","be","bf","cd","ce","cf"]`

   **Problem:** Return all letter strings represented by the digit sequence using standard phone keypad mappings.

9. **The Number of Beautiful Subsets**  
   _Medium_

   **Input**

   `nums = [2,4,6], k = 2`

   **Output**

   `4`

   **Problem:** Count nonempty subsets in which no two selected values differ by exactly k.

---

### Permutations

**Priority:** Must  
**Core technique:** Permutations

1. **Permutations**  
   _Medium_

   **Input**

   `nums = [1,2,3]`

   **Output**

   `[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]`

   **Problem:** Return all orderings of the distinct input values.

2. **Permutations II**  
   _Medium_

   **Input**

   `nums = [1,1,2]`

   **Output**

   `[[1,1,2],[1,2,1],[2,1,1]]`

   **Problem:** Return every distinct permutation of a collection that may contain duplicate values.

3. **Letter Case Permutation**  
   _Medium_

   **Input**

   `s = "a1b2"`

   **Output**

   `["a1b2","a1B2","A1b2","A1B2"]`

   **Problem:** Generate all strings formed by independently changing each letter?s case while leaving digits unchanged.

4. **Next Permutation**  
   _Medium_

   **Input**

   `nums = [1,2,3]`

   **Output**

   `[1,3,2]`

   **Problem:** Rearrange the values into the next lexicographically larger permutation, wrapping to the smallest order when necessary.

---

### Constraint Backtracking

**Priority:** Should  
**Core technique:** Constraint Backtracking

1. **Palindrome Partitioning**  
   _Medium_

   **Input**

   `s = "aab"`

   **Output**

   `[["a","a","b"],["aa","b"]]`

   **Problem:** Split the string into substrings so every piece is a palindrome, and return all valid splits.

2. **Generate Parentheses**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `["((()))","(()())","(())()","()(())","()()()"]`

   **Problem:** Generate all strings containing n pairs of parentheses that are correctly balanced.

3. **Word Search**  
   _Medium_

   **Input**

   `board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"`

   **Output**

   `true`

   **Problem:** Determine whether the word can be traced through neighboring grid cells without reusing a cell.

4. **Restore IP Addresses**  
   _Medium_

   **Input**

   `s = "25525511135"`

   **Output**

   `["255.255.11.135","255.255.111.35"]`

   **Problem:** Insert three dots to form all valid IPv4 addresses from the digit string.

5. **N-Queens**  
   _Hard_

   **Input**

   `n = 4`

   **Output**

   `[[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]`

   **Problem:** Place n queens on an n-by-n board so that no two attack each other, and return every board layout.

6. **Sudoku Solver**  
   _Hard_

   **Input**

   `board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]`

   **Output**

   `[["5","3","4","6","7","8","9","1","2"],["6","7","2","1","9","5","3","4","8"],["1","9","8","3","4","2","5","6","7"],["8","5","9","7","6","1","4","2","3"],["4","2","6","8","5","3","7","9","1"],["7","1","3","9","2","4","8","5","6"],["9","6","1","5","3","7","2","8","4"],["2","8","7","4","1","9","6","3","5"],["3","4","5","2","8","6","1","7","9"]]`

   **Problem:** Fill the empty cells so each row, column, and 3-by-3 box contains digits 1 through 9 exactly once.

7. **Word Break II**  
   _Hard_

   **Input**

   `s = "catsanddog", wordDict = ["cat","cats","and","sand","dog"]`

   **Output**

   `["cats and dog","cat sand dog"]`

   **Problem:** Return all sentences that split the input string into dictionary words.

8. **Word Search II**  
   _Hard_

   **Input**

   `board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]`

   **Output**

   `["eat","oath"]`

   **Problem:** Return the supplied words that can be formed by tracing horizontally or vertically adjacent board cells without reusing a cell in one word.

9. **N-Queens II**  
   _Hard_

   **Input**

   `n = 4`

   **Output**

   `2`

   **Problem:** Count the distinct ways to place n queens on an n-by-n board so none attack one another.

---

### Basic Recursion

**Priority:** Must  
**Core technique:** Basic Recursion

1. **Fibonacci Number**  
   _Easy_

   **Input**

   `n = 6`

   **Output**

   `8`

   **Problem:** Return the n-th Fibonacci value, with F(0)=0 and F(1)=1.

2. **Power of Three**  
   _Easy_

   **Input**

   `n = 27`

   **Output**

   `true`

   **Problem:** Return whether the integer is an exact power of three.

3. **Reverse Linked List**  
   _Easy_

   **Input**

   `head = [1,2,3,4,5]`

   **Output**

   `[5,4,3,2,1]`

   **Problem:** Reverse the links in a singly linked list and return its new head.

4. **Finding 3-Digit Even Numbers**  
   _Easy_

   **Input**

   `digits = [2,1,3,0]`

   **Output**

   `[102,120,130,132,210,230,302,310,312,320]`

   **Problem:** Form all distinct three-digit even numbers from the supplied digits, without reusing an index, and return them in increasing order.

5. **Unique 3-Digit Even Numbers**  
   _Easy_

   **Input**

   `digits = [1,2,3]`

   **Output**

   `[132,312]`

   **Problem:** Return all distinct three-digit even numbers that can be formed from the available digits without reusing an occurrence.

6. **Different Ways to Add Parentheses**  
   _Medium_

   **Input**

   `expression = "2-1-1"`

   **Output**

   `[0,2]`

   **Problem:** Return every result obtainable by parenthesizing the expression in all valid ways.

7. **K-th Symbol in Grammar**  
   _Medium_

   **Input**

   `n = 4, k = 5`

   **Output**

   `1`

   **Problem:** Return the k-th symbol in the recursively generated binary row n.

8. **Beautiful Array**  
   _Medium_

   **Input**

   `n = 4`

   **Output**

   `[2,1,4,3]`

   **Problem:** Return a permutation of 1 through n with no indices i < j < k satisfying 2 * A[j] = A[i] + A[k].

9. **Pow(x, n)**  
   _Medium_

   **Input**

   `x = 2.0, n = -2`

   **Output**

   `0.25`

   **Problem:** Compute x raised to the integer exponent n, including negative exponents.

10. **Swap Nodes in Pairs**  
   _Medium_

   **Input**

   `head = [1,2,3,4]`

   **Output**

   `[2,1,4,3]`

   **Problem:** Exchange adjacent nodes and leave an unpaired final node in place.

11. **Count Collisions of Monkeys on a Polygon**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `6`

   **Problem:** Count ways for monkeys at polygon vertices to choose clockwise or counterclockwise motion such that at least two eventually collide; return the count modulo 1,000,000,007.

12. **Count Good Numbers**  
   _Medium_

   **Input**

   `n = 1`

   **Output**

   `5`

   **Problem:** Count digit strings of length n whose even positions use even digits and odd positions use prime digits, modulo 1,000,000,007.

13. **Elimination Game**  
   _Medium_

   **Input**

   `n = 9`

   **Output**

   `6`

   **Problem:** Starting with 1 through n, repeatedly remove every other number while alternating left-to-right and right-to-left; return the last remaining value.

14. **Find Kth Bit in Nth Binary String**  
   _Medium_

   **Input**

   `n = 3, k = 4`

   **Output**

   `"1"`

   **Problem:** Build the recursively defined binary string and return its one-based kth bit.

15. **Find the Winner of the Circular Game**  
   _Medium_

   **Input**

   `n = 5, k = 2`

   **Output**

   `3`

   **Problem:** Find the last remaining player when every k-th player is eliminated in a circle.

---

### Backtracking Problems

**Priority:** Should  
**Core technique:** Backtracking Problems

1. **Sum of All Subset XOR Totals**  
   _Easy_

   **Input**

   `nums = [1,3]`

   **Output**

   `6`

   **Problem:** Compute the sum of the bitwise XOR values of every subset of the input array.

2. **Letter Combinations of a Phone Number**  
   _Medium_

   **Input**

   `digits = "23"`

   **Output**

   `["ad","ae","af","bd","be","bf","cd","ce","cf"]`

   **Problem:** Return all letter strings represented by the digit sequence using standard phone keypad mappings.

3. **Restore IP Addresses**  
   _Medium_

   **Input**

   `s = "25525511135"`

   **Output**

   `["255.255.11.135","255.255.111.35"]`

   **Problem:** Insert three dots to form all valid IPv4 addresses from the digit string.

4. **Combination Sum III**  
   _Medium_

   **Input**

   `k = 3, n = 7`

   **Output**

   `[[1,2,4]]`

   **Problem:** Find combinations of k distinct digits from 1 through 9 whose sum is n.

5. **Gray Code**  
   _Medium_

   **Input**

   `n = 2`

   **Output**

   `[0,1,3,2]`

   **Problem:** Return a Gray code sequence of length 2^n in which neighboring values differ by one bit.

6. **Matchsticks to Square**  
   _Medium_

   **Input**

   `matchsticks = [1,1,2,2,2]`

   **Output**

   `true`

   **Problem:** Determine whether every matchstick can be used to form four equal-length sides.

7. **Additive Number**  
   _Medium_

   **Input**

   `num = "112358"`

   **Output**

   `true`

   **Problem:** Check whether the digits can form an additive sequence where each term is the sum of the previous two.

8. **Ambiguous Coordinates**  
   _Medium_

   **Input**

   `s = "(123)"`

   **Output**

   `["(1, 2.3)","(1, 23)","(1.2, 3)","(12, 3)"]`

   **Problem:** Insert a comma and valid decimal points between the digits to generate every coordinate represented by the parenthesized string.

9. **Android Unlock Patterns**  
   _Medium_

   **Input**

   `m = 1, n = 1`

   **Output**

   `9`

   **Problem:** Count valid Android unlock patterns using between m and n keys, respecting skipped-key restrictions.

10. **Balanced K-Factor Decomposition**  
   _Medium_

   **Input**

   `n = 12, k = 3`

   **Output**

   `[2,2,3]`

   **Problem:** Return k positive factors whose product is n and whose largest and smallest values are as close as possible.

11. **Circular Permutation in Binary Representation**  
   _Medium_

   **Input**

   `n = 2, start = 3`

   **Output**

   `[3,2,0,1]`

   **Problem:** Return a circular ordering of all n-bit values in which consecutive values, including the wraparound pair, differ by one bit, starting at start.

12. **Closest Dessert Cost**  
   _Medium_

   **Input**

   `baseCosts = [1,7], toppingCosts = [3,4], target = 10`

   **Output**

   `10`

   **Problem:** Choose one base and zero, one, or two of each topping to make a cost closest to target; choose the lower cost on a tie.

13. **Construct Smallest Number From DI String**  
   _Medium_

   **Input**

   `pattern = "IIIDIDDD"`

   **Output**

   `"123549876"`

   **Problem:** Construct the smallest positive number with distinct digits that follows each increasing or decreasing instruction.

14. **Construct the Lexicographically Largest Valid Sequence**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `[3,1,2,3,2]`

   **Problem:** Build the lexicographically largest sequence where 1 appears once and each value i greater than 1 appears twice, i positions apart.

15. **Count Number of Maximum Bitwise-OR Subsets**  
   _Medium_

   **Input**

   `nums = [3,1]`

   **Output**

   `2`

   **Problem:** Count nonempty subsequences whose bitwise OR equals the greatest OR obtainable from any subsequence.

16. **Factor Combinations**  
   _Medium_

   **Input**

   `n = 12`

   **Output**

   `[[2,6],[2,2,3],[3,4]]`

   **Problem:** List multiplicative decompositions of n into factors greater than one, excluding the single-factor form n itself.

17. **Find the Punishment Number of an Integer**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `182`

   **Problem:** Sum i squared for positive i at most n when the decimal digits of i squared can be partitioned into pieces summing to i.

18. **Flip Game II**  
   _Medium_

   **Input**

   `s = "++++"`

   **Output**

   `true`

   **Problem:** Determine whether the first player can force a win by repeatedly changing an adjacent "++" pair to "--".

19. **Generalized Abbreviation**  
   _Medium_

   **Input**

   `word = "word"`

   **Output**

   `["4","1ord","w1rd","wo1d","wor1","2rd","1o1d","1or1","1o2","w2d","w1r1","wo2","2r1","3d","w3","word"]`

   **Problem:** Return all strings formed by replacing any set of nonoverlapping letter runs with their lengths.

20. **Generate Binary Strings Without Adjacent Zeros**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `["010","011","101","110","111"]`

   **Problem:** Generate all length-n binary strings that contain no adjacent zero bits.

21. **Iterator for Combination**  
   _Medium_

   **Input**

   `characters = "abc", combinationLength = 2, calls = ["next","hasNext","next","next","hasNext"]`

   **Output**

   `[null,"ab",true,"ac","bc",false]`

   **Problem:** Provide combinations in lexicographic order through next and hasNext calls; the constructor has no returned value.

22. **Largest Time for Given Digits**  
   _Medium_

   **Input**

   `arr = [1,2,3,4]`

   **Output**

   `"23:41"`

   **Problem:** Arrange all four digits to form the latest valid 24-hour time, or return an empty string if none is possible.

23. **Letter Tile Possibilities**  
   _Medium_

   **Input**

   `tiles = "AAB"`

   **Output**

   `8`

   **Problem:** Count distinct nonempty strings that can be formed by arranging any number of the letter tiles.

24. **Maximum Compatibility Score Sum**  
   _Medium_

   **Input**

   `students = [[1,1,0],[1,0,1]], mentors = [[1,0,0],[0,0,1]]`

   **Output**

   `4`

   **Problem:** Pair each student with one mentor to maximize the total number of matching answers.

25. **Expression Add Operators**  
   _Hard_

   **Input**

   `num = "123", target = 6`

   **Output**

   `["1*2*3", "1+2+3"]`

   **Problem:** Insert binary +, -, or * between digits so the resulting expressions evaluate to target; do not reorder digits or create numbers with leading zeroes.

---

### Search & Partition

**Priority:** Should  
**Core technique:** Search & Partition

1. **Splitting a String Into Descending Consecutive Values**  
   _Medium_

   **Input**

   `s = "050043"`

   **Output**

   `true`

   **Problem:** Check whether the string can be split into at least two positive integers, each one less than its predecessor.

2. **Maximum Length of a Concatenated String with Unique Characters**  
   _Medium_

   **Input**

   `arr = ["un","iq","ue"]`

   **Output**

   `4`

   **Problem:** Choose strings whose concatenation has no repeated characters and return its maximum possible length.

3. **Beautiful Arrangement**  
   _Medium_

   **Input**

   `n = 2`

   **Output**

   `2`

   **Problem:** Count permutations of 1 through n where each position and its value divide one another.

4. **Campus Bikes II**  
   _Medium_

   **Input**

   `workers = [[0,0],[2,1]], bikes = [[1,2],[3,3]]`

   **Output**

   `6`

   **Problem:** Assign one distinct bike to each worker while minimizing the total Manhattan distance.

5. **Find Unique Binary String**  
   _Medium_

   **Input**

   `nums = ["01","10"]`

   **Output**

   `"00"`

   **Problem:** Return a binary string of length n that differs from every string in the given n-element list.

6. **Split a String Into the Max Number of Unique Substrings**  
   _Medium_

   **Input**

   `s = "ababccc"`

   **Output**

   `5`

   **Problem:** Split the string into the greatest possible number of nonempty, pairwise-distinct substrings.

7. **Palindrome Partitioning II**  
   _Hard_

   **Input**

   `s = "aab"`

   **Output**

   `1`

   **Problem:** Return the minimum number of cuts needed to divide the string into palindromic substrings.

---

### Hard Backtracking

**Priority:** Advanced  
**Core technique:** Hard Backtracking

1. **Fair Distribution of Cookies**  
   _Medium_

   **Input**

   `cookies = [8,15,10,20,8], k = 2`

   **Output**

   `31`

   **Problem:** Assign every bag to one of k children to minimize the largest total amount received by any child.

2. **The k-th Lexicographical String of All Happy Strings of Length n**  
   _Medium_

   **Input**

   `n = 3, k = 9`

   **Output**

   `"cab"`

   **Problem:** Return the kth lexicographically ordered length-n string over a,b,c with no equal adjacent letters, or empty if fewer than k exist.

3. **N-Queens II**  
   _Hard_

   **Input**

   `n = 4`

   **Output**

   `2`

   **Problem:** Count distinct placements of n queens on an n-by-n board with no shared row, column, or diagonal.

4. **Robot Room Cleaner**  
   _Hard_

   **Input**

   `room = [[1,1],[1,1]], start = [0,0]`

   **Output**

   `void; all four reachable open cells are cleaned`

   **Problem:** Use only the robot control API to clean every reachable open cell in the unknown room; the method returns no value.

5. **Stickers to Spell Word**  
   _Hard_

   **Input**

   `stickers = ["with","example","science"], target = "thehat"`

   **Output**

   `3`

   **Problem:** Return the fewest stickers needed to assemble the target letters, or -1 if impossible.

6. **Expression Add Operators**  
   _Hard_

   **Input**

   `num = "123", target = 6`

   **Output**

   `["1*2*3", "1+2+3"]`

   **Problem:** Insert binary +, -, or * between digits so the resulting expressions evaluate to target; do not reorder digits or create numbers with leading zeroes.

7. **Word Search II**  
   _Hard_

   **Input**

   `board = [["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], words = ["oath","pea","eat","rain"]`

   **Output**

   `["eat","oath"]`

   **Problem:** Return the supplied words that can be formed by tracing horizontally or vertically adjacent board cells without reusing a cell in one word.

---

## 16. Dynamic Programming

_157 problem entries_

### Fibonacci Style

**Priority:** Must  
**Core technique:** Fibonacci Style

1. **Min Cost Climbing Stairs**  
   _Easy_

   **Input**

   `cost = [10,15,20]`

   **Output**

   `15`

   **Problem:** Reach the top by paying the listed cost when stepping on each stair, moving one or two stairs at a time.

2. **N-th Tribonacci Number**  
   _Easy_

   **Input**

   `n = 4`

   **Output**

   `4`

   **Problem:** Return the n-th value in a sequence where each term after the first three sums the previous three.

3. **Delete and Earn**  
   _Medium_

   **Input**

   `nums = [3, 4, 2]`

   **Output**

   `6`

   **Problem:** Choose numbers to earn their value times its frequency. Choosing a value removes every occurrence of the adjacent values one less and one greater; return the maximum points.

4. **House Robber II**  
   _Medium_

   **Input**

   `nums = [2,3,2]`

   **Output**

   `3`

   **Problem:** Choose nonadjacent houses for the largest total; the first and last houses also count as adjacent.

5. **Paint House**  
   _Medium_

   **Input**

   `costs = [[17,2,17],[16,16,5],[14,3,19]]`

   **Output**

   `10`

   **Problem:** Paint each house one of three colors at the lowest total cost, with neighboring houses assigned different colors.

6. **Paint Fence**  
   _Medium_

   **Input**

   `n = 3, k = 2`

   **Output**

   `6`

   **Problem:** Count fence colorings in which no three consecutive posts share one color.

7. **Domino and Tromino Tiling**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `5`

   **Problem:** Count ways to cover a 2-by-n board using dominoes and L-shaped trominoes.

8. **House Robber**  
   _Medium_

   **Input**

   `nums = [2, 7, 9, 3, 1]`

   **Output**

   `12`

   **Problem:** Choose non-adjacent houses to maximize the total money taken.

---

### 1D DP

**Priority:** Must  
**Core technique:** 1D DP

1. **Climbing Stairs**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `8`

   **Problem:** Count distinct ways to reach the top when each move advances one or two steps.

2. **Count Numbers With Unique Digits II**  
   _Easy_

   **Input**

   `a = 1, b = 20`

   **Output**

   `19`

   **Problem:** Count the integers in the inclusive range [a,b] whose decimal digits are all distinct.

3. **Divisor Game**  
   _Easy_

   **Input**

   `n = 2`

   **Output**

   `true`

   **Problem:** Two players alternately subtract a proper positive divisor of the current number, starting from n. Determine whether the first player can force a win when a player unable to move loses.

4. **Longest Unequal Adjacent Groups Subsequence I**  
   _Easy_

   **Input**

   `words = ["e", "a", "b"], groups = [0, 0, 1]`

   **Output**

   `["e", "b"]`

   **Problem:** Choose the longest subsequence of words, keeping their original order, such that every pair of consecutive chosen words has different group values.

5. **Maximum Repeating Substring**  
   _Easy_

   **Input**

   `sequence = "ababc", word = "ab"`

   **Output**

   `2`

   **Problem:** Find the greatest number of consecutive copies of word occurring in sequence.

6. **Sum of Compatible Numbers in Range I**  
   _Easy_

   **Input**

   `n = 2, k = 3`

   **Output**

   `10`

   **Problem:** Sum the positive integers x within k of n for which the bitwise AND of n and x is zero.

7. **House Robber**  
   _Medium_

   **Input**

   `nums = [2, 7, 9, 3, 1]`

   **Output**

   `12`

   **Problem:** Choose non-adjacent houses to maximize the total money taken.

8. **Coin Change**  
   _Medium_

   **Input**

   `coins = [1,2,5], amount = 11`

   **Output**

   `3`

   **Problem:** Find the fewest coins needed to form the amount, or report that it cannot be formed.

9. **Decode Ways**  
   _Medium_

   **Input**

   `s = "226"`

   **Output**

   `3`

   **Problem:** Count interpretations of a digit string when 1 through 26 map to letters.

10. **Longest Increasing Subsequence**  
   _Medium_

   **Input**

   `nums = [10,9,2,5,3,7,101,18]`

   **Output**

   `4`

   **Problem:** Return the length of the longest strictly increasing subsequence.

11. **Word Break**  
   _Medium_

   **Input**

   `s = "leetcode", wordDict = ["leet","code"]`

   **Output**

   `true`

   **Problem:** Determine whether dictionary words can be concatenated to form the entire string.

12. **Minimum Cost For Tickets**  
   _Medium_

   **Input**

   `days = [1, 4, 6, 7, 8, 20], costs = [2, 7, 15]`

   **Output**

   `11`

   **Problem:** Buy 1-day, 7-day, or 30-day transit passes at the given prices so every travel day is covered, and return the least total cost.

13. **Maximum Alternating Subsequence Sum**  
   _Medium_

   **Input**

   `nums = [4, 2, 5, 3]`

   **Output**

   `7`

   **Problem:** Choose a subsequence whose signed sum alternates from addition to subtraction, starting with addition, and maximize it.

14. **Longest Ideal Subsequence**  
   _Medium_

   **Input**

   `s = "acfgbd", k = 2`

   **Output**

   `4`

   **Problem:** Find the longest subsequence whose consecutive letters differ in alphabet position by at most k.

15. **Integer Break**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `36`

   **Problem:** Split the integer n into at least two positive integers and return the largest product their parts can have.

16. **Maximum Product Subarray**  
   _Medium_

   **Input**

   `nums = [2, 3, -2, 4]`

   **Output**

   `6`

   **Problem:** Find a contiguous, non-empty subarray whose elements have the largest product, and return that product.

17. **Perfect Squares**  
   _Medium_

   **Input**

   `n = 12`

   **Output**

   `3`

   **Problem:** Return the fewest perfect-square numbers whose sum is n.

18. **Combination Sum IV**  
   _Medium_

   **Input**

   `nums = [1, 2, 3], target = 4`

   **Output**

   `7`

   **Problem:** Count ordered sequences of the supplied positive values that sum to target.

19. **2 Keys Keyboard**  
   _Medium_

   **Input**

   `n = 9`

   **Output**

   `6`

   **Problem:** Starting with one A, find the fewest copy-all and paste operations needed to display n As.

20. **4 Keys Keyboard**  
   _Medium_

   **Input**

   `n = 3`

   **Output**

   `3`

   **Problem:** Use n keystrokes to maximize As with A, select-all, copy, and paste.

21. **Airplane Seat Assignment Probability**  
   _Medium_

   **Input**

   `n = 2`

   **Output**

   `0.50000`

   **Problem:** Find the last passenger?s chance of getting their assigned seat when the first chooses randomly and later passengers take their own seat if free.

22. **Apply Operations to Make Two Strings Equal**  
   _Medium_

   **Input**

   `s1 = "1100011000", s2 = "0101001010", x = 2`

   **Output**

   `4`

   **Problem:** Make two equal-length binary strings identical at minimum cost. An operation flips two adjacent bits for cost 1, or flips any two positions for cost x.

23. **Best Sightseeing Pair**  
   _Medium_

   **Input**

   `values = [8, 1, 5, 2, 6]`

   **Output**

   `11`

   **Problem:** Choose i < j to maximize values[i] + values[j] + i - j.

24. **Best Time to Buy and Sell Stock V**  
   _Medium_

   **Input**

   `prices = [1,7,9,8,2], k = 2`

   **Output**

   `14`

   **Problem:** Maximize profit using at most k completed transactions. A transaction may either buy then later sell, or short-sell then later buy back; transactions cannot overlap.

25. **Best Time to Buy and Sell Stock with Cooldown II**  
   _Medium_

   **Input**

   `prices = [1,5,3], cooldown = 1, costs = [2,0,1]`

   **Output**

   `4`

   **Problem:** Maximize stock-trading profit with at most one share held at once, a required cooldown after each sale, and a holding fee based on the number of days each share is held.

26. **Binary Trees With Factors**  
   _Medium_

   **Input**

   `arr = [2, 4]`

   **Output**

   `3`

   **Problem:** Count binary trees whose values come from arr and whose internal nodes equal the product of their children.

27. **Bomb Enemy**  
   _Medium_

   **Input**

   `grid = [["0","E","0","0"],["E","0","W","E"],["0","E","0","0"]]`

   **Output**

   `3`

   **Problem:** Place one bomb in an empty cell to kill the greatest number of enemies in its row and column; walls stop the blast in either direction.

28. **Champagne Tower**  
   _Medium_

   **Input**

   `poured = 2, query_row = 1, query_glass = 1`

   **Output**

   `0.50000`

   **Problem:** Report the fill amount of a glass after champagne overflows downward from the top.

29. **Check if it is Possible to Split Array**  
   _Medium_

   **Input**

   `nums = [2, 2, 1], m = 4`

   **Output**

   `true`

   **Problem:** Check whether repeated splits can reduce the array to singletons under the allowed adjacent-sum rule.

30. **Check if There is a Path With Equal Number of 0's And 1's**  
   _Medium_

   **Input**

   `grid = [[0,1,0],[1,0,1]]`

   **Output**

   `true`

   **Problem:** Determine whether a path from the top-left to bottom-right, moving only right or down, visits the same number of zeroes and ones.

31. **Check if There is a Valid Partition For The Array**  
   _Medium_

   **Input**

   `nums = [4, 4, 4, 5, 6]`

   **Output**

   `true`

   **Problem:** Check whether the array partitions into groups of two equal or three equal/consecutive values.

32. **Climbing Stairs II**  
   _Medium_

   **Input**

   `n = 4, costs = [1,2,3,4]`

   **Output**

   `13`

   **Problem:** Reach step n from step 0 using jumps of one, two, or three steps. A jump from i to j costs costs[j] plus the square of its length; return the minimum total cost.

33. **Construct the Longest New String**  
   _Medium_

   **Input**

   `x = 1, y = 1, z = 0`

   **Output**

   `4`

   **Problem:** Use at most x copies of "AA", y copies of "BB", and z copies of "AB" to form the longest string possible without three identical consecutive letters.

34. **Count Beautiful Splits in an Array**  
   _Medium_

   **Input**

   `nums = [1,1,2,1]`

   **Output**

   `2`

   **Problem:** Split the array into three nonempty contiguous parts. Count splits where the first part is a prefix of the second or the second is a prefix of the third.

35. **Count Distinct Integers After Removing Zeros**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `9`

   **Problem:** For every integer from 1 through n, remove all zero digits and count how many distinct resulting integers there are.

36. **Count Number of Texts**  
   _Medium_

   **Input**

   `pressedKeys = "22233"`

   **Output**

   `12`

   **Problem:** Count letter strings represented by key presses, allowing up to three or four repetitions per key.

37. **Count Number of Ways to Place Houses**  
   _Medium_

   **Input**

   `n = 1`

   **Output**

   `4`

   **Problem:** Count placements on both street sides with no adjacent houses on either side.

38. **Count Paths With the Given XOR Value**  
   _Medium_

   **Input**

   `grid = [[1,2],[3,4]], k = 7`

   **Output**

   `1`

   **Problem:** Count top-left to bottom-right paths that move only right or down and whose visited cell values have bitwise XOR equal to k.

39. **Count Strictly Increasing Subarrays**  
   _Medium_

   **Input**

   `nums = [1,3,5,4]`

   **Output**

   `7`

   **Problem:** Count contiguous subarrays whose values are strictly increasing; every single-element subarray is included.

40. **Count Submatrices With All Ones**  
   _Medium_

   **Input**

   `mat = [[1,0,1],[1,1,0],[1,1,0]]`

   **Output**

   `13`

   **Problem:** Count all nonempty rectangular submatrices whose entries are all 1.

41. **Count Substrings That Differ by One Character**  
   _Medium_

   **Input**

   `s = "aba", t = "baba"`

   **Output**

   `6`

   **Problem:** Count equal-length substring pairs from the two strings that differ at exactly one position.

42. **Count the Number of K-Free Subsets**  
   _Medium_

   **Input**

   `nums = [2,3,4], k = 2`

   **Output**

   `7`

   **Problem:** Count subsets that contain no pair of elements whose difference is exactly k.

43. **Count the Number of Square-Free Subsets**  
   _Medium_

   **Input**

   `nums = [3,4,4,5]`

   **Output**

   `3`

   **Problem:** Count nonempty subsets whose product is not divisible by the square of any prime.

44. **Decremental String Concatenation**  
   _Medium_

   **Input**

   `words = ["aa","ab","bc"]`

   **Output**

   `4`

   **Problem:** Process the words in order, joining each new word to either end of the current string. If the adjoining characters match, overlap that one character; return the minimum possible final length.

45. **Divisible Game**  
   _Medium_

   **Input**

   `nums = [1,4,6,8]`

   **Output**

   `36`

   **Problem:** Choose a divisor k greater than one and a subarray; values divisible by k score for Alice and the rest for Bob. Maximize the score difference, break ties by the smallest k, multiply the two, and return the result modulo 1,000,000,007.

46. **Egg Drop With 2 Eggs and N Floors**  
   _Medium_

   **Input**

   `n = 100`

   **Output**

   `14`

   **Problem:** Find the fewest drops needed in the worst case to determine the critical floor using two eggs and a building with n floors.

47. **Equalize Strings by Adding or Removing Characters at Ends**  
   _Medium_

   **Input**

   `initial = "abcde", target = "cdef"`

   **Output**

   `3`

   **Problem:** Find the fewest operations to transform initial into target when each operation adds or removes one character at either end.

48. **Extra Characters in a String**  
   _Medium_

   **Input**

   `s = "leetscode", dictionary = ["leet", "code", "leetcode"]`

   **Output**

   `1`

   **Problem:** Split s into dictionary words while minimizing unused characters.

49. **Filling Bookcase Shelves**  
   _Medium_

   **Input**

   `books = [[1,1],[2,3],[2,3]], shelfWidth = 4`

   **Output**

   `4`

   **Problem:** Place books in their given order on shelves of width shelfWidth, choosing where each shelf ends to minimize the total stack height.

50. **Find All Good Indices**  
   _Medium_

   **Input**

   `nums = [2, 1, 1, 1, 3, 4, 1], k = 2`

   **Output**

   `[2, 3]`

   **Problem:** Return indices with k preceding non-increasing values and k following non-decreasing values.

51. **Find All Possible Stable Binary Arrays I**  
   _Medium_

   **Input**

   `zero = 1, one = 1, limit = 1`

   **Output**

   `2`

   **Problem:** Count binary arrays containing exactly zero zeroes and one ones in which no run of identical values is longer than limit.

52. **Find Good Days to Rob the Bank**  
   _Medium_

   **Input**

   `security = [5, 3, 3, 3, 5, 6, 2], time = 2`

   **Output**

   `[2, 3]`

   **Problem:** Return days whose preceding security values do not rise and following values do not fall, over the required window.

53. **Find Maximum Number of Non Intersecting Substrings**  
   _Medium_

   **Input**

   `s = "adefaddaccc"`

   **Output**

   `["e","f","ccc"]`

   **Problem:** Select the largest possible collection of non-overlapping substrings such that every occurrence in the string of each character in a selected substring lies inside that substring.

54. **Find Maximum Removals From Source String**  
   _Medium_

   **Input**

   `source = "abcacb", pattern = "ab", targetIndices = [3,1,0]`

   **Output**

   `2`

   **Problem:** Remove as many characters as possible from the allowed indices while keeping pattern as a subsequence of source.

55. **Find Minimum Cost to Remove Array Elements**  
   _Medium_

   **Input**

   `nums = [6,2,8,4]`

   **Output**

   `12`

   **Problem:** Remove every array element at minimum cost: while at least three remain, remove any two among the first three and pay their maximum; remove all remaining values together when fewer than three remain.

56. **Find the Derangement of An Array**  
   _Medium_

   **Input**

   `n = 4`

   **Output**

   `9`

   **Problem:** Count permutations of the integers from 1 to n in which no value remains at its original index.

57. **Frog Jump**  
   _Hard_

   **Input**

   `stones = [0, 1, 3, 5, 6, 8, 12, 17]`

   **Output**

   `true`

   **Problem:** Check if the frog can reach the last stone with each jump one greater, equal, or one less than its previous jump.

---

### 2D / Grid DP

**Priority:** Should  
**Core technique:** 2D / Grid DP

1. **Triangle**  
   _Medium_

   **Input**

   `triangle = [[2],[3,4],[6,5,7],[4,1,8,3]]`

   **Output**

   `11`

   **Problem:** Find the smallest top-to-bottom path sum, moving to an adjacent entry in the next row.

2. **Longest Common Subsequence**  
   _Medium_

   **Input**

   `text1 = "abcde", text2 = "ace"`

   **Output**

   `3`

   **Problem:** Find the greatest length of a sequence appearing in order within both strings.

3. **Maximal Square**  
   _Medium_

   **Input**

   `matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]`

   **Output**

   `4`

   **Problem:** In a binary matrix, find the largest square containing only 1s and return its area.

4. **Minimum Falling Path Sum**  
   _Medium_

   **Input**

   `matrix = [[2, 1, 3], [6, 5, 4], [7, 8, 9]]`

   **Output**

   `13`

   **Problem:** Choose one value from each row of a square matrix, moving to the same or an adjacent column in the next row. Return the smallest possible path sum.

5. **Out of Boundary Paths**  
   _Medium_

   **Input**

   `m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0`

   **Output**

   `6`

   **Problem:** Count paths leaving the grid within maxMove moves from the given starting cell.

6. **Number of Increasing Paths in a Grid**  
   _Medium_

   **Input**

   `grid = [[1, 1], [3, 4]]`

   **Output**

   `8`

   **Problem:** Count nonempty paths of strictly increasing adjacent grid cells.

7. **Edit Distance**  
   _Hard_

   **Input**

   `word1 = "horse", word2 = "ros"`

   **Output**

   `3`

   **Problem:** Find the fewest insertions, deletions, or substitutions that transform one word into the other.

8. **Dungeon Game**  
   _Hard_

   **Input**

   `dungeon = [[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]`

   **Output**

   `7`

   **Problem:** Find the minimum initial health needed to move from the dungeon's upper-left cell to its lower-right cell, moving only right or down and keeping health positive throughout.

9. **Cherry Pickup**  
   _Hard_

   **Input**

   `grid = [[0,1,-1],[1,0,-1],[1,1,1]]`

   **Output**

   `5`

   **Problem:** Find the maximum cherries collected on a valid top-left-to-bottom-right trip and its return along valid grid moves; blocked cells cannot be entered.

---

### Knapsack

**Priority:** Should  
**Core technique:** Knapsack

1. **Partition Equal Subset Sum**  
   _Medium_

   **Input**

   `nums = [1, 5, 11, 5]`

   **Output**

   `true`

   **Problem:** Determine whether the array can be split into two subsets with equal sums.

2. **Target Sum**  
   _Medium_

   **Input**

   `nums = [1,1,1,1,1], target = 3`

   **Output**

   `5`

   **Problem:** Count assignments of plus and minus signs that produce the requested total.

3. **Coin Change II**  
   _Medium_

   **Input**

   `amount = 5, coins = [1, 2, 5]`

   **Output**

   `4`

   **Problem:** Count the distinct combinations of the supplied coin denominations that add up to amount. Coins of the same denomination may be used repeatedly, and order does not distinguish combinations.

4. **Ones and Zeroes**  
   _Medium_

   **Input**

   `strs = ["10", "0001", "111001", "1", "0"], m = 5, n = 3`

   **Output**

   `4`

   **Problem:** Choose the largest subset of binary strings whose total number of zeroes is at most m and total number of ones is at most n.

---

### Interval / Stock DP

**Priority:** Advanced  
**Core technique:** Interval / Stock DP

1. **Burst Balloons**  
   _Hard_

   **Input**

   `nums = [3, 1, 5, 8]`

   **Output**

   `167`

   **Problem:** Choose an order for bursting balloons to maximize the total coins earned.

2. **Best Time to Buy and Sell Stock IV**  
   _Hard_

   **Input**

   `k = 2, prices = [2, 4, 1, 7]`

   **Output**

   `8`

   **Problem:** Maximize profit using at most k stock transactions.

3. **Palindrome Partitioning II**  
   _Hard_

   **Input**

   `s = "aab"`

   **Output**

   `1`

   **Problem:** Split the string into palindromic substrings using the fewest possible cuts, and return that minimum number of cuts.

4. **Regular Expression Matching**  
   _Hard_

   **Input**

   `s = "aab", p = "c*a*b"`

   **Output**

   `true`

   **Problem:** Check a full-string match where dot matches one character and star repeats its preceding token.

---

### More 1D DP

**Priority:** Must  
**Core technique:** More 1D DP

1. **Number of Longest Increasing Subsequence**  
   _Medium_

   **Input**

   `nums = [1,3,5,4,7]`

   **Output**

   `2`

   **Problem:** Count how many subsequences attain the maximum strictly increasing length.

2. **Russian Doll Envelopes**  
   _Medium_

   **Input**

   `envelopes = [[5, 4], [6, 4], [6, 7], [2, 3]]`

   **Output**

   `3`

   **Problem:** Find the longest chain of envelopes strictly increasing in both dimensions.

3. **Maximum Length of Pair Chain**  
   _Medium_

   **Input**

   `pairs = [[1, 2], [2, 3], [3, 4]]`

   **Output**

   `2`

   **Problem:** Find the longest chain where each next pair starts after the prior pair ends.

4. **Longest Arithmetic Subsequence**  
   _Medium_

   **Input**

   `nums = [3, 6, 9, 12]`

   **Output**

   `4`

   **Problem:** Return the longest subsequence with a constant difference between consecutive values.

5. **Arithmetic Slices**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `3`

   **Problem:** Count contiguous subarrays of length at least three whose consecutive differences are all equal.

6. **Unique Paths II**  
   _Medium_

   **Input**

   `obstacleGrid = [[0, 0, 0], [0, 1, 0], [0, 0, 0]]`

   **Output**

   `2`

   **Problem:** Count paths from the top-left to the bottom-right of a grid, moving only right or down and never entering an obstacle cell.

7. **Best Team With No Conflicts**  
   _Medium_

   **Input**

   `scores = [1, 3, 5, 10, 15], ages = [1, 2, 3, 4, 5]`

   **Output**

   `34`

   **Problem:** Choose a maximum-score team with no younger player scoring more than an older player.

---

### String DP

**Priority:** Should  
**Core technique:** String DP

1. **Delete Operation for Two Strings**  
   _Medium_

   **Input**

   `word1 = "sea", word2 = "eat"`

   **Output**

   `2`

   **Problem:** Return the minimum total number of character deletions needed to make the two strings equal.

2. **Minimum ASCII Delete Sum for Two Strings**  
   _Medium_

   **Input**

   `s1 = "sea", s2 = "eat"`

   **Output**

   `231`

   **Problem:** Delete characters from either string at minimum ASCII cost until the strings are equal.

3. **Maximum Length of Repeated Subarray**  
   _Medium_

   **Input**

   `nums1 = [1, 2, 3, 2, 1], nums2 = [3, 2, 1, 4, 7]`

   **Output**

   `3`

   **Problem:** Find the longest contiguous subarray occurring in both arrays.

4. **Uncrossed Lines**  
   _Medium_

   **Input**

   `nums1 = [1, 4, 2], nums2 = [1, 2, 4]`

   **Output**

   `2`

   **Problem:** Connect equal values in order between arrays without crossing and maximize connections.

5. **Longest Palindromic Subsequence**  
   _Medium_

   **Input**

   `s = "bbbab"`

   **Output**

   `4`

   **Problem:** Return the maximum length of a subsequence that reads the same forward and backward.

6. **Shortest Common Supersequence**  
   _Hard_

   **Input**

   `str1 = "abac", str2 = "cab"`

   **Output**

   `"cabac"`

   **Problem:** Return a shortest string containing both inputs as subsequences.

7. **Scramble String**  
   _Hard_

   **Input**

   `s1 = "great", s2 = "rgeat"`

   **Output**

   `true`

   **Problem:** Check whether one string can be transformed into the other by repeatedly splitting a substring into two nonempty parts and optionally swapping those parts.

8. **Distinct Subsequences**  
   _Hard_

   **Input**

   `s = "rabbbit", t = "rabbit"`

   **Output**

   `3`

   **Problem:** Count the distinct ways to delete characters from s, without changing the order of the remaining characters, to obtain t.

9. **Interleaving String**  
   _Hard_

   **Input**

   `s1 = "aabcc", s2 = "dbbca", s3 = "aadbbcbcac"`

   **Output**

   `true`

   **Problem:** Check whether a third string preserves the character order of both source strings as they are interwoven.

10. **Regular Expression Matching**  
   _Hard_

   **Input**

   `s = "aab", p = "c*a*b"`

   **Output**

   `true`

   **Problem:** Check a full-string match where dot matches one character and star repeats its preceding token.

11. **Wildcard Matching**  
   _Hard_

   **Input**

   `s = "adceb", p = "*a*b"`

   **Output**

   `true`

   **Problem:** Match the full string where ? matches one character and * matches any sequence.

---

### Knapsack Variants

**Priority:** Should  
**Core technique:** Knapsack Variants

1. **Last Stone Weight II**  
   _Medium_

   **Input**

   `stones = [2, 7, 4, 1, 8, 1]`

   **Output**

   `1`

   **Problem:** Partition stones to minimize the remaining weight difference after smashing.

2. **Combination Sum IV**  
   _Medium_

   **Input**

   `nums = [1,2,3], target = 4`

   **Output**

   `7`

   **Problem:** Count ordered sequences of the given positive numbers whose sum is the target.

3. **Minimum Cost For Tickets**  
   _Medium_

   **Input**

   `days = [1,4,6,7,8,20], costs = [2,7,15]`

   **Output**

   `11`

   **Problem:** Cover all travel days with one-day, seven-day, or thirty-day passes at minimum expense.

4. **Number of Dice Rolls With Target Sum**  
   _Medium_

   **Input**

   `n = 2, k = 6, target = 7`

   **Output**

   `6`

   **Problem:** Count outcomes of n k-sided dice whose face values sum to target.

5. **Partition Equal Subset Sum**  
   _Medium_

   **Input**

   `nums = [1,5,11,5]`

   **Output**

   `true`

   **Problem:** Check whether the numbers can be split into two groups with equal totals.

6. **Profitable Schemes**  
   _Hard_

   **Input**

   `n = 5, minProfit = 3, group = [2, 2], profit = [2, 3]`

   **Output**

   `2`

   **Problem:** Count job subsets using at most n members and earning at least minProfit.

7. **Tallest Billboard**  
   _Hard_

   **Input**

   `rods = [1,2,3,6]`

   **Output**

   `6`

   **Problem:** Partition some rods into two groups with equal total height and return the greatest height either group can reach.

8. **Maximum Value of K Coins From Piles**  
   _Hard_

   **Input**

   `piles = [[1, 100, 3], [7, 8, 9]], k = 2`

   **Output**

   `101`

   **Problem:** Take exactly k top coins from the piles to maximize their value.

9. **Minimum Incompatibility**  
   _Hard_

   **Input**

   `nums = [1,2,1,4], k = 2`

   **Output**

   `4`

   **Problem:** Partition the array into k equal-sized groups with no repeated value within a group. The incompatibility of a group is its maximum minus minimum; return the smallest total incompatibility, or -1 if no valid partition exists.

---

### Grid DP More

**Priority:** Should  
**Core technique:** Grid DP More

1. **Minimum Falling Path Sum**  
   _Medium_

   **Input**

   `matrix = [[2, 1, 3], [6, 5, 4], [7, 8, 9]]`

   **Output**

   `13`

   **Problem:** Choose one cell per row, moving at most one column each step, to minimize the path sum.

2. **Out of Boundary Paths**  
   _Medium_

   **Input**

   `m = 2, n = 2, maxMove = 2, startRow = 0, startColumn = 0`

   **Output**

   `6`

   **Problem:** Count paths that leave the grid within maxMove moves from the given starting cell.

3. **Knight Probability in Chessboard**  
   _Medium_

   **Input**

   `n = 3, k = 2, row = 0, column = 0`

   **Output**

   `0.06250`

   **Problem:** Find the probability a knight remains on the board after k random legal-move attempts.

4. **Count Square Submatrices with All Ones**  
   _Medium_

   **Input**

   `matrix = [[0, 1, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]`

   **Output**

   `15`

   **Problem:** Count every square submatrix whose cells are all 1, including squares of every possible size.

5. **Longest Line of Consecutive One in Matrix**  
   _Medium_

   **Input**

   `mat = [[0, 1, 1, 0], [0, 1, 1, 0], [0, 0, 0, 1]]`

   **Output**

   `3`

   **Problem:** Return the longest run of ones horizontally, vertically, or along either diagonal.

6. **Maximum Non-Negative Product in a Matrix**  
   _Medium_

   **Input**

   `grid = [[-1, -2, -3], [-2, -3, -3], [-3, -3, -2]]`

   **Output**

   `-1`

   **Problem:** Find the greatest product along a top-left to bottom-right right/down path; return -1 if negative.

7. **Cherry Pickup II**  
   _Hard_

   **Input**

   `grid = [[3, 1, 1], [2, 5, 1], [1, 5, 5], [2, 1, 1]]`

   **Output**

   `24`

   **Problem:** Move two robots from opposite top corners to the bottom, counting each cell?s cherries once.

8. **Cherry Pickup**  
   _Hard_

   **Input**

   `grid = [[0,1,-1],[1,0,-1],[1,1,1]]`

   **Output**

   `5`

   **Problem:** Find the maximum cherries collected on a valid top-left-to-bottom-right trip and its return along valid grid moves; blocked cells cannot be entered.

9. **Longest Increasing Path in a Matrix**  
   _Hard_

   **Input**

   `matrix = [[9,9,4],[6,6,8],[2,1,1]]`

   **Output**

   `4`

   **Problem:** Find the length of the longest path through the matrix by moving between horizontally or vertically adjacent cells, with each successive value strictly larger.

---

### Stock Problems

**Priority:** Should  
**Core technique:** Stock Problems

1. **Best Time to Buy and Sell Stock**  
   _Easy_

   **Input**

   `prices = [7, 1, 5, 3, 6, 4]`

   **Output**

   `5`

   **Problem:** Choose one buy day and a later sell day to maximize profit.

2. **Best Time to Buy and Sell Stock II**  
   _Medium_

   **Input**

   `prices = [7, 1, 5, 3, 6, 4]`

   **Output**

   `7`

   **Problem:** Maximize profit by making as many non-overlapping buy-then-sell transactions as desired, with at most one share held at a time.

3. **Best Time to Buy and Sell Stock III**  
   _Medium_

   **Input**

   `prices = [3, 3, 5, 0, 0, 3, 1, 4]`

   **Output**

   `6`

   **Problem:** Maximize profit using at most two buy-sell transactions.

4. **Best Time to Buy and Sell Stock with Cooldown**  
   _Medium_

   **Input**

   `prices = [1,2,3,0,2]`

   **Output**

   `3`

   **Problem:** Maximize trading profit when selling a share requires one day of cooldown before buying again.

5. **Best Time to Buy and Sell Stock with Transaction Fee**  
   _Medium_

   **Input**

   `prices = [1, 3, 2, 8, 4, 9], fee = 2`

   **Output**

   `8`

   **Problem:** Maximize profit from multiple trades, paying fee for each completed sale.

6. **Best Time to Buy and Sell Stock IV**  
   _Hard_

   **Input**

   `k = 2, prices = [2, 4, 1, 7]`

   **Output**

   `8`

   **Problem:** Maximize profit using at most k stock transactions.

---

### Interval DP

**Priority:** Advanced  
**Core technique:** Interval DP

1. **Guess Number Higher or Lower II**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `16`

   **Problem:** Minimize the money needed to guarantee guessing a hidden number from 1 through n; a wrong guess costs its value.

2. **Predict the Winner**  
   _Medium_

   **Input**

   `nums = [1, 5, 2]`

   **Output**

   `false`

   **Problem:** Two players alternately take a number from either end of the array. Assuming optimal play, determine whether the first player can finish with at least as many points as the second.

3. **Stone Game**  
   _Medium_

   **Input**

   `piles = [5, 3, 4, 5]`

   **Output**

   `true`

   **Problem:** Determine whether the first player can take more stones when each turn removes a pile from either end.

4. **Minimum Cost Tree From Leaf Values**  
   _Hard_

   **Input**

   `arr = [6, 2, 4]`

   **Output**

   `32`

   **Problem:** Build an order-preserving binary tree minimizing the sum of internal nodes, each a product of largest descendant leaves.

5. **Minimum Score Triangulation of Polygon**  
   _Hard_

   **Input**

   `values = [1, 2, 3]`

   **Output**

   `6`

   **Problem:** Triangulate a convex polygon minimizing the sum of triangle scores (product of vertex values).

6. **Strange Printer**  
   _Hard_

   **Input**

   `s = "aaabbb"`

   **Output**

   `2`

   **Problem:** Find the fewest turns for a printer that paints one repeated character over any interval.

7. **Remove Boxes**  
   _Hard_

   **Input**

   `boxes = [1,3,2,2,2,3,4,3,1]`

   **Output**

   `23`

   **Problem:** Remove groups of adjacent boxes of the same color, earning k squared points for removing a group of k, and maximize the total score.

8. **Minimum Cost to Merge Stones**  
   _Hard_

   **Input**

   `stones = [3, 2, 4, 1], k = 2`

   **Output**

   `20`

   **Problem:** Merge exactly k adjacent piles at their total weight cost until one remains; find the minimum cost.

9. **Minimum Cost to Cut a Stick**  
   _Hard_

   **Input**

   `n = 7, cuts = [1, 3, 4, 5]`

   **Output**

   `16`

   **Problem:** Make every listed cut, paying the current segment length per cut, at minimum total cost.

---

### Digit & Subset DP

**Priority:** Advanced  
**Core technique:** Digit & Subset DP

1. **Largest Divisible Subset**  
   _Medium_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `[1, 2]`

   **Problem:** Return a largest subset where every pair is divisible in one direction.

2. **Longest String Chain**  
   _Medium_

   **Input**

   `words = ["a", "b", "ba", "bca", "bda", "bdca"]`

   **Output**

   `4`

   **Problem:** Find the longest chain where each word is formed by inserting one letter into its predecessor.

3. **Number of Digit One**  
   _Hard_

   **Input**

   `n = 13`

   **Output**

   `6`

   **Problem:** Count occurrences of digit 1 in decimal representations from 0 through n.

4. **Numbers With Repeated Digits**  
   _Hard_

   **Input**

   `n = 20`

   **Output**

   `1`

   **Problem:** Count positive integers less than or equal to n that contain at least one repeated digit.

5. **Count Numbers with Unique Digits**  
   _Hard_

   **Input**

   `n = 2`

   **Output**

   `91`

   **Problem:** Count integers in the range from 0 to 10^n - 1 whose decimal digits are all distinct.

6. **Count Special Integers**  
   _Hard_

   **Input**

   `n = 20`

   **Output**

   `19`

   **Problem:** Count positive integers less than or equal to n whose decimal digits are all distinct.

7. **Count Vowels Permutation**  
   _Hard_

   **Input**

   `n = 2`

   **Output**

   `10`

   **Problem:** Count length-n vowel strings obeying the allowed transitions between consecutive vowels.

8. **Frog Jump**  
   _Hard_

   **Input**

   `stones = [0, 1, 3, 5, 6, 8, 12, 17]`

   **Output**

   `true`

   **Problem:** Determine whether the frog can reach the last stone when each jump is one more, equal to, or one less than its previous jump.

---

### Hard DP

**Priority:** Advanced  
**Core technique:** Hard DP

1. **Maximum Profit in Job Scheduling**  
   _Hard_

   **Input**

   `startTime = [1, 2, 3, 3], endTime = [3, 4, 5, 6], profit = [50, 10, 40, 70]`

   **Output**

   `120`

   **Problem:** Choose non-overlapping jobs to maximize total profit.

2. **Minimum Cost to Cut a Stick**  
   _Hard_

   **Input**

   `n = 7, cuts = [1, 3, 4, 5]`

   **Output**

   `16`

   **Problem:** Make every listed cut, paying the current segment length per cut, at minimum total cost.

3. **Super Egg Drop**  
   _Hard_

   **Input**

   `eggs = 2, floors = 6`

   **Output**

   `3`

   **Problem:** Find the fewest worst-case drops needed to identify the highest safe floor.

4. **Student Attendance Record II**  
   _Hard_

   **Input**

   `n = 2`

   **Output**

   `8`

   **Problem:** Count length-n records with fewer than two absences and no three consecutive late marks.

5. **Count All Valid Pickup and Delivery Options**  
   _Hard_

   **Input**

   `n = 2`

   **Output**

   `6`

   **Problem:** Count event orders in which each order?s pickup precedes its delivery.

6. **Non-negative Integers without Consecutive Ones**  
   _Hard_

   **Input**

   `n = 5`

   **Output**

   `5`

   **Problem:** Count integers from zero through n whose binary form has no adjacent ones.

7. **Burst Balloons**  
   _Hard_

   **Input**

   `nums = [3,1,5,8]`

   **Output**

   `167`

   **Problem:** Choose an order for bursting balloons to maximize the coins earned from each burst.

8. **Regular Expression Matching**  
   _Hard_

   **Input**

   `s = "aab", p = "c*a*b"`

   **Output**

   `true`

   **Problem:** Check a full-string match where dot matches one character and star repeats its preceding token.

9. **Distinct Subsequences**  
   _Hard_

   **Input**

   `s = "rabbbit", t = "rabbit"`

   **Output**

   `3`

   **Problem:** Count ways to delete characters from s to obtain t while preserving order.

10. **Cherry Pickup**  
   _Hard_

   **Input**

   `grid = [[0,1,-1],[1,0,-1],[1,1,1]]`

   **Output**

   `5`

   **Problem:** Find the maximum cherries collected on a valid trip from the top-left to bottom-right and back, counting each visited cell at most once.

---

### Classic Extras

**Priority:** Should  
**Core technique:** Classic Extras

1. **Counting Bits**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `[0, 1, 1, 2, 1, 2]`

   **Problem:** For each integer from 0 through n, return the number of 1 bits in its binary representation.

2. **Wiggle Subsequence**  
   _Medium_

   **Input**

   `nums = [1, 7, 4, 9, 2, 5]`

   **Output**

   `6`

   **Problem:** Find the longest subsequence whose successive differences alternate strictly in sign.

3. **Maximum Alternating Subsequence Sum**  
   _Medium_

   **Input**

   `nums = [4,2,5,3]`

   **Output**

   `7`

   **Problem:** Select a subsequence maximizing its alternating sum, starting with addition.

4. **Longest Ideal Subsequence**  
   _Medium_

   **Input**

   `s = "acfgbd", k = 2`

   **Output**

   `4`

   **Problem:** Find the longest subsequence whose consecutive letters differ in alphabet position by at most k.

5. **Perfect Squares**  
   _Medium_

   **Input**

   `n = 12`

   **Output**

   `3`

   **Problem:** Return the fewest perfect squares whose sum is n.

6. **Number of Ways to Stay in the Same Place After Some Steps**  
   _Hard_

   **Input**

   `steps = 2, arrLen = 3`

   **Output**

   `2`

   **Problem:** Count step sequences that start and finish at index zero without leaving the array.

---

## 17. Segment Tree / Fenwick

_27 problem entries_

### Fenwick Tree (BIT)

**Priority:** Advanced  
**Core technique:** Fenwick Tree (BIT)

1. **Subarrays Distinct Element Sum of Squares I**  
   _Easy_

   **Input**

   `nums = [1, 2, 1]`

   **Output**

   `15`

   **Problem:** Sum the square of the distinct-value count over all contiguous subarrays.

2. **Range Sum Query - Mutable**  
   _Medium_

   **Input**

   `operations = ["NumArray","sumRange","update","sumRange"], arguments = [[[1,3,5]],[0,2],[1,2],[0,2]]`

   **Output**

   `[null,9,null,8]`

   **Problem:** Support point updates on an integer array and return sums over requested inclusive ranges.

3. **Count Number of Rectangles Containing Each Point**  
   _Medium_

   **Input**

   `rectangles = [[1, 2], [2, 3], [2, 5]], points = [[2, 1], [1, 4]]`

   **Output**

   `[2, 1]`

   **Problem:** For each point, count the axis-aligned rectangles anchored at the origin whose width and height are both at least the point's coordinates.

4. **Count Subarrays With Even Odd Ratio I**  
   _Medium_

   **Input**

   `nums = [1,2,1,2], a = 3, b = 2`

   **Output**

   `7`

   **Problem:** Count nonempty subarrays with at least one odd value where the even-to-odd count ratio is at most a/b, comparing ratios exactly.

5. **Count Subarrays With More Ones Than Zeros**  
   _Medium_

   **Input**

   `nums = [0, 1, 1, 0]`

   **Output**

   `5`

   **Problem:** Count contiguous subarrays in a binary array that contain strictly more 1s than 0s.

6. **Find the Index of Permutation**  
   _Medium_

   **Input**

   `perm = [3,1,2]`

   **Output**

   `4`

   **Problem:** Return the zero-based lexicographic position of the given permutation among all permutations of [1..n], modulo 1,000,000,007.

7. **Reverse Pairs**  
   _Hard_

   **Input**

   `nums = [1, 3, 2, 3, 1]`

   **Output**

   `2`

   **Problem:** Count index pairs (i, j) with i < j for which nums[i] is greater than twice nums[j].

8. **Count of Range Sum**  
   _Hard_

   **Input**

   `nums = [-2,5,-1], lower = -2, upper = 2`

   **Output**

   `3`

   **Problem:** Count contiguous subarrays whose sums fall within the inclusive lower and upper bounds.

9. **Count of Smaller Numbers After Self**  
   _Hard_

   **Input**

   `nums = [5, 2, 6, 1]`

   **Output**

   `[2, 1, 1, 0]`

   **Problem:** For each array position, count the values strictly smaller than its value that occur to its right.

10. **Create Sorted Array through Instructions**  
   _Hard_

   **Input**

   `instructions = [1,5,6,2]`

   **Output**

   `1`

   **Problem:** Insert each value in order and sum, modulo 1,000,000,007, the smaller of prior lower and higher counts.

---

### Segment Tree

**Priority:** Advanced  
**Core technique:** Segment Tree

1. **Fruits Into Baskets II**  
   _Easy_

   **Input**

   `fruits = [4, 2, 5], baskets = [3, 5, 4]`

   **Output**

   `1`

   **Problem:** Process fruit types in order, placing each in the leftmost unused basket with enough capacity. Return how many fruit types cannot be placed.

2. **My Calendar II**  
   _Medium_

   **Input**

   `bookings = [[10, 20], [50, 60], [10, 40], [5, 15], [5, 10], [25, 55]]`

   **Output**

   `[true, true, true, false, true, true]`

   **Problem:** Process booking intervals as half-open ranges. Accept a booking only if it would not cause any time to have three overlapping events.

3. **Count Subarrays With Majority Element I**  
   _Medium_

   **Input**

   `nums = [1,2,2,3], target = 2`

   **Output**

   `5`

   **Problem:** Count nonempty subarrays in which target occurs strictly more than half of the elements.

4. **Fruits Into Baskets III**  
   _Medium_

   **Input**

   `fruits = [4, 2, 5], baskets = [3, 5, 4]`

   **Output**

   `1`

   **Problem:** Process fruit types in order, placing each in the leftmost remaining basket whose capacity is at least the fruit quantity. Return the number that remain unplaced.

5. **The Skyline Problem**  
   _Hard_

   **Input**

   `buildings = [[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]`

   **Output**

   `[[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]]`

   **Problem:** Given buildings represented by left edge, right edge, and height, return the key points of their combined skyline from left to right.

6. **Falling Squares**  
   _Hard_

   **Input**

   `positions = [[1,2],[2,3],[6,1]]`

   **Output**

   `[2,5,5]`

   **Problem:** Drop squares onto a horizontal line and report the maximum stack height after each drop.

7. **My Calendar III**  
   _Hard_

   **Input**

   `bookings = [[10, 20], [50, 60], [10, 40]]`

   **Output**

   `[1, 1, 2]`

   **Problem:** After each half-open interval booking, report the maximum number of concurrent events.

8. **Count of Smaller Numbers After Self**  
   _Hard_

   **Input**

   `nums = [5, 2, 6, 1]`

   **Output**

   `[2, 1, 1, 0]`

   **Problem:** For every position, count how many later elements are strictly smaller.

---

### Range Queries

**Priority:** Advanced  
**Core technique:** Range Queries

1. **Range Sum Query 2D - Mutable**  
   _Medium_

   **Input**

   `matrix = [[3,0,1],[5,6,3],[1,2,0]], operations = ["NumMatrix","sumRegion","update","sumRegion"], arguments = [[matrix],[0,0,1,2],[0,1,2],[0,0,1,2]]`

   **Output**

   `[null,18,null,20]`

   **Problem:** Maintain a matrix under cell changes and compute sums within inclusive rectangular regions.

2. **Queue Reconstruction by Height**  
   _Medium_

   **Input**

   `people = [[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]`

   **Output**

   `[[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]]`

   **Problem:** Arrange people so each second value equals the number of preceding people at least as tall.

3. **Range Module**  
   _Hard_

   **Input**

   `operations = ["RangeModule","addRange","removeRange","queryRange","queryRange","queryRange"], arguments = [[],[10,20],[14,16],[10,14],[13,15],[16,17]]`

   **Output**

   `[null,null,null,true,false,true]`

   **Problem:** Track covered half-open intervals while supporting additions, removals, and coverage checks.

4. **Rectangle Area II**  
   _Hard_

   **Input**

   `rectangles = [[0, 0, 2, 2], [1, 0, 2, 3], [1, 0, 3, 1]]`

   **Output**

   `6`

   **Problem:** Compute the union area of axis-aligned rectangles, counting overlaps once.

5. **Online Majority Element In Subarray**  
   _Hard_

   **Input**

   `arr = [1, 1, 2, 2, 1, 1], query = [0, 5, 4]`

   **Output**

   `1`

   **Problem:** For a range and threshold, return a value occurring at least that many times, or -1.

6. **Handling Sum Queries After Update**  
   _Hard_

   **Input**

   `nums1 = [1, 0, 1], nums2 = [0, 0, 0], queries = [[1, 1, 1], [2, 1, 0], [3, 0, 0]]`

   **Output**

   `[3]`

   **Problem:** Process bit flips, add a chosen multiple of nums1?s sum to nums2, and report totals when queried.

7. **Booking Concert Tickets in Groups**  
   _Hard_

   **Input**

   `["BookMyShow","gather","scatter"], args = [[5,10],[4,0],[5,1]]`

   **Output**

   `[null,[0,0],true]`

   **Problem:** Manage seats in rows: gather reserves a consecutive block in one eligible row, while scatter reserves a total number of seats across eligible rows; report each operation's result.

8. **Count of Smaller Numbers After Self**  
   _Hard_

   **Input**

   `nums = [5,2,6,1]`

   **Output**

   `[2,1,1,0]`

   **Problem:** For each array position, count how many later values are strictly smaller than the value at that position.

9. **My Calendar III**  
   _Hard_

   **Input**

   `bookings = [[10,20],[50,60],[10,40],[5,15],[5,10],[25,55]]`

   **Output**

   `[1,1,2,3,3,3]`

   **Problem:** After each booking, report the greatest number of events overlapping at one time.

---

## 18. Math & Number Theory

_85 problem entries_

### Basic Math

**Priority:** Must  
**Core technique:** Basic Math

1. **Palindrome Number**  
   _Easy_

   **Input**

   `x = 121`

   **Output**

   `true`

   **Problem:** Determine whether an integer reads identically from either direction.

2. **Add Digits**  
   _Easy_

   **Input**

   `num = 38`

   **Output**

   `2`

   **Problem:** Repeatedly add the decimal digits of a non-negative integer until one digit remains, and return that digit.

3. **Ugly Number**  
   _Easy_

   **Input**

   `n = 6`

   **Output**

   `true`

   **Problem:** Check whether n is positive and has no prime factors except 2, 3, and 5.

4. **Fizz Buzz**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `["1", "2", "Fizz", "4", "Buzz"]`

   **Problem:** For each integer from 1 through n, emit its decimal form, except use Fizz for multiples of 3, Buzz for multiples of 5, and FizzBuzz for multiples of both.

5. **Count Symmetric Integers**  
   _Easy_

   **Input**

   `low = 1, high = 100`

   **Output**

   `9`

   **Problem:** Count even-digit integers in the range whose two halves have equal digit sums.

6. **A Number After a Double Reversal**  
   _Easy_

   **Input**

   `num = 526`

   **Output**

   `true`

   **Problem:** Check whether reversing the decimal digits of num twice restores it.

7. **Account Balance After Rounded Purchase**  
   _Easy_

   **Input**

   `purchaseAmount = 15`

   **Output**

   `80`

   **Problem:** Subtract the purchase rounded to the nearest ten (ties upward) from a balance of 100.

8. **Add to Array-Form of Integer**  
   _Easy_

   **Input**

   `num = [1, 2, 0, 0], k = 34`

   **Output**

   `[1, 2, 3, 4]`

   **Problem:** Add k to an integer represented by its most-significant-digit-first array.

9. **Add Two Integers**  
   _Easy_

   **Input**

   `num1 = 12, num2 = 5`

   **Output**

   `17`

   **Problem:** Return the sum of the two integers.

10. **Alternating Digit Sum**  
   _Easy_

   **Input**

   `n = 521`

   **Output**

   `4`

   **Problem:** Add and subtract digits alternately from left to right, beginning with addition.

11. **Armstrong Number**  
   _Easy_

   **Input**

   `n = 153`

   **Output**

   `true`

   **Problem:** Check whether n equals the sum of its digits raised to the number of digits.

12. **Average Value of Even Numbers That Are Divisible by Three**  
   _Easy_

   **Input**

   `nums = [1, 3, 6, 10, 12, 15]`

   **Output**

   `9`

   **Problem:** Return the integer average of values divisible by six, or zero if none qualify.

13. **Calculate Delayed Arrival Time**  
   _Easy_

   **Input**

   `arrivalTime = 15, delayedTime = 5`

   **Output**

   `20`

   **Problem:** Return the arrival hour after a delay, wrapping around a 24-hour clock.

14. **Calculate Money in Leetcode Bank**  
   _Easy_

   **Input**

   `n = 4`

   **Output**

   `10`

   **Problem:** Sum n daily deposits when each week starts one unit higher than the previous week.

15. **Categorize Box According to Criteria**  
   _Easy_

   **Input**

   `length = 10000, width = 35, height = 700, mass = 300`

   **Output**

   `"Both"`

   **Problem:** Classify a box using the specified dimension/volume thresholds for bulky and mass threshold for heavy.

16. **Cells with Odd Values in a Matrix**  
   _Easy_

   **Input**

   `m = 2, n = 3, indices = [[0, 1], [1, 1]]`

   **Output**

   `4`

   **Problem:** Increment each listed row and column, then count cells with odd values.

17. **Check Divisibility by Digit Sum and Product**  
   _Easy_

   **Input**

   `n = 99`

   **Output**

   `false`

   **Problem:** Check whether n is divisible by both its digit sum and its digit product.

18. **Check Good Integer**  
   _Easy_

   **Input**

   `num = 777`

   **Output**

   `true`

   **Problem:** Check whether any digit appears in three consecutive positions.

19. **Compute Decimal Representation**  
   _Easy_

   **Input**

   `n = 537`

   **Output**

   `[500,30,7]`

   **Problem:** Express a positive integer as the fewest sum of nonzero single-digit multiples of powers of ten, and return those components in descending order.

20. **Concatenate Non-Zero Digits and Multiply by Sum I**  
   _Easy_

   **Input**

   `n = 10203`

   **Output**

   `738`

   **Problem:** Remove zero digits from the number while preserving order, interpret the remaining digits as an integer, and multiply it by the sum of those digits.

21. **Confusing Number**  
   _Easy_

   **Input**

   `n = 6`

   **Output**

   `true`

   **Problem:** Rotate every digit by 180 degrees (only 0, 1, 6, 8, and 9 are valid), reverse their order, and determine whether the resulting number differs from the original.

22. **Construct the Rectangle**  
   _Easy_

   **Input**

   `area = 4`

   **Output**

   `[2, 2]`

   **Problem:** Choose integer dimensions multiplying to area with the smallest difference, length at least width.

23. **Construct Uniform Parity Array I**  
   _Easy_

   **Input**

   `nums1 = [2,3]`

   **Output**

   `true`

   **Problem:** Determine whether each value can be kept or replaced by its difference with a different array value so that the resulting array has a uniform parity.

24. **Convert Integer to the Sum of Two No-Zero Integers**  
   _Easy_

   **Input**

   `n = 2`

   **Output**

   `[1, 1]`

   **Problem:** Find positive addends summing to n whose decimal representations contain no zero.

25. **Convert the Temperature**  
   _Easy_

   **Input**

   `celsius = 36.50`

   **Output**

   `[309.65, 97.7]`

   **Problem:** Convert the supplied Celsius temperature to Kelvin and Fahrenheit, returning the two values in that order.

26. **Count Commas in Range**  
   _Easy_

   **Input**

   `n = 1000`

   **Output**

   `1`

   **Problem:** Count thousands-separator commas used to write the integers from 1 through n.

27. **Count Integers With Even Digit Sum**  
   _Easy_

   **Input**

   `num1 = 1, num2 = 4`

   **Output**

   `2`

   **Problem:** Count values in the inclusive range whose decimal digit sum is even.

28. **Count Odd Numbers in an Interval Range**  
   _Easy_

   **Input**

   `low = 3, high = 7`

   **Output**

   `3`

   **Problem:** Count the odd integers in the inclusive interval from low to high.

29. **Count of Matches in Tournament**  
   _Easy_

   **Input**

   `n = 7`

   **Output**

   `6`

   **Problem:** Count matches needed to produce one winner when each match eliminates one team.

30. **Count Operations to Obtain Zero**  
   _Easy_

   **Input**

   `num1 = 2, num2 = 3`

   **Output**

   `3`

   **Problem:** Repeatedly subtract the smaller positive value from the larger and count operations until one is zero.

31. **Count Partitions with Even Sum Difference**  
   _Easy_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `2`

   **Problem:** Count valid split positions where left and right sums differ by an even value.

32. **Count Square Sum Triples**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `2`

   **Problem:** Count ordered positive triples satisfying a? + b? = c? with c at most n.

33. **Count the Digits That Divide a Number**  
   _Easy_

   **Input**

   `num = 7`

   **Output**

   `1`

   **Problem:** Count nonzero digits of num that divide num evenly.

34. **Reverse Integer**  
   _Medium_

   **Input**

   `x = 123`

   **Output**

   `321`

   **Problem:** Reverse the decimal digits of a signed 32-bit integer. Return 0 if the reversed value falls outside the signed 32-bit range.

35. **Excel Sheet Column Title**  
   _Medium_

   **Input**

   `columnNumber = 28`

   **Output**

   `"AB"`

   **Problem:** Convert a positive column number to its spreadsheet label, where the alphabet runs from A through Z and there is no zero digit.

36. **Integer Break**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `36`

   **Problem:** Split an integer into at least two positive parts to maximize their product.

37. **Bulb Switcher**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `3`

   **Problem:** After n rounds of toggling bulbs by round divisibility, return how many remain on.

---

### Number Basics

**Priority:** Should  
**Core technique:** Number Basics

1. **Sqrt(x)**  
   _Easy_

   **Input**

   `x = 8`

   **Output**

   `2`

   **Problem:** Return the non-negative integer part of the square root of x.

2. **Happy Number**  
   _Easy_

   **Input**

   `n = 19`

   **Output**

   `true`

   **Problem:** Repeatedly replace a number by the sum of the squares of its digits and determine whether the process reaches one.

3. **Add Digits**  
   _Easy_

   **Input**

   `num = 38`

   **Output**

   `2`

   **Problem:** Repeatedly sum a number?s decimal digits until only one digit remains.

4. **Count Primes**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `4`

   **Problem:** Count the prime numbers strictly less than n.

5. **Pow(x, n)**  
   _Medium_

   **Input**

   `x = 2.0, n = 10`

   **Output**

   `1024.0`

   **Problem:** Compute x raised to the integer power n, including negative exponents.

6. **Excel Sheet Column Number**  
   _Medium_

   **Input**

   `columnTitle = "ZY"`

   **Output**

   `701`

   **Problem:** Convert an uppercase spreadsheet column label into its one-based numeric index.

7. **Factorial Trailing Zeroes**  
   _Medium_

   **Input**

   `n = 25`

   **Output**

   `6`

   **Problem:** Count the zero digits at the end of n factorial.

8. **Minimum Moves to Equal Array Elements**  
   _Medium_

   **Input**

   `nums = [1, 2, 3]`

   **Output**

   `3`

   **Problem:** Find the fewest moves to equalize values when each move increments n-1 elements.

9. **Integer to English Words**  
   _Hard_

   **Input**

   `num = 123`

   **Output**

   `"One Hundred Twenty Three"`

   **Problem:** Spell a nonnegative integer below one billion in English, omitting zero-valued groups.

---

### GCD / Modular

**Priority:** Should  
**Core technique:** GCD / Modular

1. **Greatest Common Divisor of Strings**  
   _Medium_

   **Input**

   `str1 = "ABCABC", str2 = "ABC"`

   **Output**

   `"ABC"`

   **Problem:** Return the longest non-empty string that can be repeated to form both input strings, or the empty string if no such string exists.

2. **Fraction to Recurring Decimal**  
   _Medium_

   **Input**

   `numerator = 1, denominator = 6`

   **Output**

   `"0.1(6)"`

   **Problem:** Convert a fraction to decimal notation, enclosing any repeating digit cycle in parentheses.

3. **Super Pow**  
   _Medium_

   **Input**

   `a = 2, b = [1, 0]`

   **Output**

   `1024`

   **Problem:** Compute a raised to the exponent encoded by b modulo 1337.

4. **Water and Jug Problem**  
   _Medium_

   **Input**

   `x = 3, y = 5, target = 4`

   **Output**

   `true`

   **Problem:** Determine whether jugs of capacities x and y can be used to measure exactly target liters using fills, emptying, and transfers.

5. **Fraction Addition and Subtraction**  
   _Medium_

   **Input**

   `expression = "1/3-1/2"`

   **Output**

   `"-1/6"`

   **Problem:** Evaluate signed rational terms and return the reduced fraction with positive denominator.

6. **Multiply Strings**  
   _Medium_

   **Input**

   `num1 = "123", num2 = "456"`

   **Output**

   `"56088"`

   **Problem:** Multiply decimal integer strings without converting them to machine integers.

7. **Basic Calculator**  
   _Hard_

   **Input**

   `s = "1 + 1"`

   **Output**

   `2`

   **Problem:** Evaluate an expression containing integers, plus/minus signs, parentheses, and spaces.

---

### Geometry & Sampling

**Priority:** Should  
**Core technique:** Geometry & Sampling

1. **Rectangle Overlap**  
   _Easy_

   **Input**

   `rec1 = [0, 0, 2, 2], rec2 = [1, 1, 3, 3]`

   **Output**

   `true`

   **Problem:** Determine whether two axis-aligned rectangles with coordinates [left, bottom, right, top] have positive-area overlap.

2. **Minimum Time Visiting All Points**  
   _Easy_

   **Input**

   `points = [[1, 1], [3, 4], [-1, 0]]`

   **Output**

   `7`

   **Problem:** Visit the points in the given order, moving at most one unit horizontally, vertically, or diagonally per second. Return the minimum time.

3. **Check If It Is a Straight Line**  
   _Easy_

   **Input**

   `coordinates = [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7]]`

   **Output**

   `true`

   **Problem:** Determine whether all supplied distinct points lie on one straight line.

4. **Valid Square**  
   _Medium_

   **Input**

   `p1 = [0, 0], p2 = [1, 1], p3 = [1, 0], p4 = [0, 1]`

   **Output**

   `true`

   **Problem:** Check whether four distinct planar points form a square.

5. **Rectangle Area**  
   _Medium_

   **Input**

   `ax1 = -3, ay1 = 0, ax2 = 3, ay2 = 4, bx1 = 0, by1 = -1, bx2 = 9, by2 = 2`

   **Output**

   `45`

   **Problem:** Return the total area covered by two axis-aligned rectangles, counting any overlapping area only once.

6. **Random Pick with Weight**  
   _Medium_

   **Input**

   `w = [1, 3]; call = "pickIndex()"`

   **Output**

   `0 with probability 1/4; 1 with probability 3/4`

   **Problem:** Design a picker that returns each index with probability proportional to its positive weight.

7. **Implement Rand10() Using Rand7()**  
   _Medium_

   **Input**

   `call rand10()`

   **Output**

   `7 (one possible result)`

   **Problem:** Use only a uniform rand7() source to produce a uniformly distributed integer from 1 through 10.

8. **Generate Random Point in a Circle**  
   _Medium_

   **Input**

   `radius = 1, x_center = 0, y_center = 0; call randPoint()`

   **Output**

   `[0.5,0.5] (one possible point)`

   **Problem:** Generate a point uniformly at random from inside or on the boundary of a circle with the given radius and center.

9. **Random Pick Index**  
   _Medium_

   **Input**

   `nums = [1, 2, 3, 3]; target = 3; call = "pick(3)"`

   **Output**

   `2 or 3, each with probability 1/2`

   **Problem:** Given a target value, return one of its matching array indices uniformly at random.

10. **Shuffle an Array**  
   _Medium_

   **Input**

   `nums = [1,2,3]; call shuffle()`

   **Output**

   `[3,1,2] (one possible shuffle)`

   **Problem:** Design an array shuffler that returns a uniformly random permutation of the original values and can also restore the original order.

11. **Line Reflection**  
   _Medium_

   **Input**

   `points = [[1, 1], [-1, 1]]`

   **Output**

   `true`

   **Problem:** Check whether the point set is symmetric about some vertical line.

12. **Minimum Area Rectangle**  
   _Medium_

   **Input**

   `points = [[1, 1], [1, 3], [3, 1], [3, 3], [2, 2]]`

   **Output**

   `4`

   **Problem:** Find the smallest area of an axis-aligned rectangle whose four corners are input points, or zero if none exists.

13. **Detect Squares**  
   _Medium_

   **Input**

   `points = [[3, 10], [11, 2], [3, 2]], query = [11, 10]`

   **Output**

   `1`

   **Problem:** Count axis-aligned squares using the query point as a corner and supplied points as the other corners.

14. **Max Points on a Line**  
   _Hard_

   **Input**

   `points = [[1, 1], [2, 2], [3, 3]]`

   **Output**

   `3`

   **Problem:** Return the maximum number of points lying on one straight line.

15. **Erect the Fence**  
   _Hard_

   **Input**

   `trees = [[0,0],[1,0],[0,1]]`

   **Output**

   `[[0,0],[1,0],[0,1]]`

   **Problem:** Return the coordinates of every tree on the boundary of the smallest convex fence enclosing all trees.

---

### Combinatorics

**Priority:** Should  
**Core technique:** Combinatorics

1. **Pascal's Triangle**  
   _Easy_

   **Input**

   `numRows = 5`

   **Output**

   `[[1], [1, 1], [1, 2, 1], [1, 3, 3, 1], [1, 4, 6, 4, 1]]`

   **Problem:** Generate the first numRows of Pascal's triangle, with each interior value equal to the sum of the two values above it.

2. **Pascal's Triangle II**  
   _Easy_

   **Input**

   `rowIndex = 3`

   **Output**

   `[1, 3, 3, 1]`

   **Problem:** Return the row at the zero-based rowIndex of Pascal's triangle.

3. **Permutation Sequence**  
   _Medium_

   **Input**

   `n = 3, k = 3`

   **Output**

   `"213"`

   **Problem:** Return the kth lexicographic permutation of 1 through n, with k one-based.

4. **Count Sorted Vowel Strings**  
   _Medium_

   **Input**

   `n = 1`

   **Output**

   `5`

   **Problem:** Count length-n strings of vowels whose letters appear in nondecreasing order.

5. **Unique Paths**  
   _Medium_

   **Input**

   `m = 3, n = 7`

   **Output**

   `28`

   **Problem:** Count paths from the upper-left to the lower-right of an m-by-n grid when each move goes only right or down.

6. **Unique Paths II**  
   _Medium_

   **Input**

   `obstacleGrid = [[0, 0], [0, 0]]`

   **Output**

   `2`

   **Problem:** Count top-left to bottom-right paths using right/down moves while avoiding obstacles.

7. **Number of Ways to Form a Target String Given a Dictionary**  
   _Hard_

   **Input**

   `words = ["acca","bbbb","caca"], target = "aba"`

   **Output**

   `6`

   **Problem:** Count ways to build the target from left to right by choosing matching characters from dictionary columns with strictly increasing column indices; return the count modulo 1,000,000,007.

8. **Count Ways to Build Good Strings**  
   _Hard_

   **Input**

   `low = 3, high = 3, zero = 1, one = 1`

   **Output**

   `8`

   **Problem:** Count binary strings whose lengths are between low and high, inclusive, when each construction step appends zero zeroes or one ones; return the count modulo 1,000,000,007.

---

### Number Theory

**Priority:** Advanced  
**Core technique:** Number Theory

1. **Ugly Number III**  
   _Medium_

   **Input**

   `n = 3, a = 2, b = 3, c = 5`

   **Output**

   `4`

   **Problem:** Return the nth positive integer divisible by at least one of a, b, or c.

2. **Nth Digit**  
   _Medium_

   **Input**

   `n = 11`

   **Output**

   `0`

   **Problem:** Find the digit at one-based position n in the concatenation of positive integers.

3. **Super Pow**  
   _Medium_

   **Input**

   `a = 2, b = [1,0]`

   **Output**

   `1024`

   **Problem:** Compute a raised to the power represented by the digit array, modulo 1337.

4. **Find the Smallest Divisor Given a Threshold**  
   _Medium_

   **Input**

   `nums = [1, 2, 5, 9], threshold = 6`

   **Output**

   `5`

   **Problem:** Find the smallest positive divisor whose rounded-up quotient sum is no greater than threshold.

5. **Count Primes**  
   _Medium_

   **Input**

   `n = 10`

   **Output**

   `4`

   **Problem:** Count prime numbers strictly smaller than the given bound.

6. **Smallest Good Base**  
   _Hard_

   **Input**

   `n = "13"`

   **Output**

   `"3"`

   **Problem:** Find the smallest base where n is represented by at least two consecutive one digits.

7. **Largest Palindrome Product**  
   _Hard_

   **Input**

   `n = 2`

   **Output**

   `987`

   **Problem:** Return modulo 1337 the largest palindrome formed by multiplying two n-digit numbers.

8. **Consecutive Numbers Sum**  
   _Hard_

   **Input**

   `n = 15`

   **Output**

   `4`

   **Problem:** Count the ways to express positive integer n as a sum of one or more consecutive positive integers.

9. **Minimum Number of Operations to Make Array Empty**  
   _Hard_

   **Input**

   `nums = [2, 3, 2, 3]`

   **Output**

   `2`

   **Problem:** Remove all values in groups of two or three equal elements using the fewest operations, or return -1.

---

## 19. Sorting & Binary Search

_69 problem entries_

### Sorting Problems

**Priority:** Must  
**Core technique:** Sorting Problems

1. **Intersection of Two Arrays II**  
   _Easy_

   **Input**

   `nums1 = [1, 2, 2, 1], nums2 = [2, 2]`

   **Output**

   `[2, 2]`

   **Problem:** Return the multiset intersection of two arrays: each value appears as many times as it occurs in both arrays.

2. **Minimum Absolute Difference**  
   _Easy_

   **Input**

   `arr = [4, 2, 1, 3]`

   **Output**

   `[[1, 2], [2, 3], [3, 4]]`

   **Problem:** Return every pair of distinct array values whose absolute difference is the smallest possible, with each pair ordered increasingly.

3. **Height Checker**  
   _Easy_

   **Input**

   `heights = [1, 1, 4, 2, 1, 3]`

   **Output**

   `3`

   **Problem:** Compare the given height order with the order obtained by sorting it, and count the indices where the values differ.

4. **Array Partition**  
   _Easy_

   **Input**

   `nums = [6, 2, 6, 5, 1, 2]`

   **Output**

   `9`

   **Problem:** Pair the 2n values into n pairs to maximize the sum of the smaller value in each pair.

5. **Absolute Difference Between Maximum and Minimum K Elements**  
   _Easy_

   **Input**

   `nums = [9, 4, 1, 7], k = 2`

   **Output**

   `2`

   **Problem:** Minimize the max-minus-min difference among selections of k values.

6. **Apple Redistribution into Boxes**  
   _Easy_

   **Input**

   `apple = [5, 5, 5], capacity = [4, 5, 6]`

   **Output**

   `3`

   **Problem:** Find the fewest boxes needed to store all apples when they may be redistributed freely.

7. **Assign Cookies**  
   _Easy_

   **Input**

   `g = [1, 2, 3], s = [1, 1]`

   **Output**

   `1`

   **Problem:** Each child has a minimum cookie size they will accept, and each cookie can go to one child. Return the greatest number of children who can be satisfied.

8. **Average Salary Excluding the Minimum and Maximum Salary**  
   _Easy_

   **Input**

   `salary = [4000, 3000, 1000, 2000]`

   **Output**

   `2500.0`

   **Problem:** Average all salaries after removing one minimum and one maximum.

9. **Buy Two Chocolates**  
   _Easy_

   **Input**

   `prices = [1, 2, 2], money = 3`

   **Output**

   `0`

   **Problem:** Buy the two cheapest distinct chocolates and return remaining money, or return money if unaffordable.

10. **Count Elements With Strictly Smaller and Greater Elements**  
   _Easy_

   **Input**

   `nums = [11, 7, 2, 15]`

   **Output**

   `2`

   **Problem:** Count values with at least one strictly smaller and one strictly larger array value.

11. **Divide an Array Into Subarrays With Minimum Cost I**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 12]`

   **Output**

   `6`

   **Problem:** Split into three nonempty contiguous parts minimizing the sum of their first values.

12. **Find Missing Elements**  
   _Easy_

   **Input**

   `nums = [1, 4, 2, 5]`

   **Output**

   `[3]`

   **Problem:** Return the values missing between the minimum and maximum array values, inclusive.

13. **How Many Apples Can You Put into the Basket**  
   _Easy_

   **Input**

   `weight = [100, 200, 150, 1000]`

   **Output**

   `4`

   **Problem:** Choose as many apples as possible without exceeding total weight 5000.

14. **How Many Numbers Are Smaller Than the Current Number**  
   _Easy_

   **Input**

   `nums = [8, 1, 2, 2, 3]`

   **Output**

   `[4, 0, 1, 1, 3]`

   **Problem:** For each array element, count how many other elements have a strictly smaller value.

15. **Intersection of Multiple Arrays**  
   _Easy_

   **Input**

   `nums = [[3, 1, 2, 4, 5], [1, 2, 3, 4], [3, 4, 5, 6]]`

   **Output**

   `[3, 4]`

   **Problem:** Return the values present in every input array, sorted in increasing order.

16. **Keep Multiplying Found Values by Two**  
   _Easy_

   **Input**

   `nums = [5, 3, 6, 1, 12], original = 3`

   **Output**

   `24`

   **Problem:** Double original while it occurs in nums, then return the first absent value.

17. **Largest Number At Least Twice of Others**  
   _Easy_

   **Input**

   `nums = [3, 6, 1, 0]`

   **Output**

   `1`

   **Problem:** Return the largest value?s index if it is at least twice all other values, else -1.

18. **Largest Positive Integer That Exists With Its Negative**  
   _Easy_

   **Input**

   `nums = [-1, 2, -3, 3]`

   **Output**

   `3`

   **Problem:** Find the greatest positive x for which both x and -x are present, or -1.

19. **Largest Unique Number**  
   _Easy_

   **Input**

   `nums = [5, 7, 3, 9, 4, 9, 8, 3, 1]`

   **Output**

   `8`

   **Problem:** Return the largest value occurring once, or -1 if there is none.

20. **Make Two Arrays Equal by Reversing Subarrays**  
   _Easy_

   **Input**

   `target = [1, 2, 3, 4], arr = [2, 4, 1, 3]`

   **Output**

   `true`

   **Problem:** Check whether reversing any number of subarrays can transform arr into target.

21. **Maximize Expression of Three Elements**  
   _Easy_

   **Input**

   `nums = [1,4,2,5]`

   **Output**

   `8`

   **Problem:** Choose three values at distinct indices to maximize a + b - c, and return the maximum expression value.

22. **Wiggle Sort**  
   _Medium_

   **Input**

   `nums = [3,5,2,1,6,4]`

   **Output**

   `[3,5,2,6,1,4]`

   **Problem:** Reorder the values in place so adjacent entries alternate between less-than and greater-than, beginning with nums[0] < nums[1] > nums[2].

23. **Wiggle Sort II**  
   _Medium_

   **Input**

   `nums = [1, 5, 1, 1, 6, 4]`

   **Output**

   `[1, 6, 1, 5, 1, 4]`

   **Problem:** Rearrange values to satisfy nums[0] < nums[1] > nums[2] < nums[3] and so forth.

24. **Reorder Data in Log Files**  
   _Medium_

   **Input**

   `logs = ["dig1 8 1 5 1", "let1 art can", "dig2 3 6", "let2 own kit dig", "let3 art zero"]`

   **Output**

   `["let1 art can", "let3 art zero", "let2 own kit dig", "dig1 8 1 5 1", "dig2 3 6"]`

   **Problem:** Place letter-logs before digit-logs, sorting letter-logs by content and then identifier while keeping digit-logs in their original relative order.

25. **Sort an Array**  
   _Medium_

   **Input**

   `nums = [5, 2, 3, 1]`

   **Output**

   `[1, 2, 3, 5]`

   **Problem:** Return the integers in ascending order.

26. **Sort Colors**  
   _Medium_

   **Input**

   `nums = [2, 0, 2, 1, 1, 0]`

   **Output**

   `[0, 0, 1, 1, 2, 2]`

   **Problem:** Sort an array containing only 0, 1, and 2 in-place so equal values are grouped in ascending order.

27. **Sort List**  
   _Medium_

   **Input**

   `head = [4, 2, 1, 3]`

   **Output**

   `[1, 2, 3, 4]`

   **Problem:** Sort a singly linked list into ascending order.

28. **Largest Number**  
   _Medium_

   **Input**

   `nums = [10, 2]`

   **Output**

   `"210"`

   **Problem:** Arrange nonnegative integers to form the largest possible concatenated number.

29. **Maximum Gap**  
   _Medium_

   **Input**

   `nums = [3, 6, 9, 1]`

   **Output**

   `3`

   **Problem:** After sorting, return the largest difference between adjacent values.

30. **Merge Triplets to Form Target Triplet**  
   _Hard_

   **Input**

   `triplets = [[2, 5, 3], [1, 8, 4], [1, 7, 5]], target = [2, 7, 5]`

   **Output**

   `true`

   **Problem:** Determine whether a subset of triplets can be combined by taking the coordinate-wise maximum to produce the target triplet.

---

### Binary Search Basics

**Priority:** Must  
**Core technique:** Binary Search Basics

1. **Sqrt(x)**  
   _Easy_

   **Input**

   `x = 8`

   **Output**

   `2`

   **Problem:** Return the integer square root, rounding down rather than returning a fractional value.

2. **Guess Number Higher or Lower**  
   _Easy_

   **Input**

   `n = 10, pick = 6`

   **Output**

   `6`

   **Problem:** Identify the chosen number by binary searching a range with higher-or-lower feedback.

3. **First Bad Version**  
   _Easy_

   **Input**

   `n = 5, firstBad = 4`

   **Output**

   `4`

   **Problem:** Find the earliest failing version using an oracle that identifies whether a version is bad.

4. **Search Insert Position**  
   _Easy_

   **Input**

   `nums = [1,3,5,6], target = 2`

   **Output**

   `1`

   **Problem:** Return the target?s index in a sorted array or the position where it belongs.

5. **Peak Index in a Mountain Array**  
   _Easy_

   **Input**

   `arr = [0, 1, 0]`

   **Output**

   `1`

   **Problem:** Given an array that strictly increases to one peak and then strictly decreases, return the peak's index.

6. **Valid Perfect Square**  
   _Easy_

   **Input**

   `num = 16`

   **Output**

   `true`

   **Problem:** Determine whether the non-negative integer num is the square of an integer without using a built-in square-root operation.

7. **Find Smallest Letter Greater Than Target**  
   _Easy_

   **Input**

   `letters = ["c", "f", "j"], target = "c"`

   **Output**

   `"f"`

   **Problem:** Return the smallest letter in the sorted array that is strictly greater than target, wrapping to the first letter if none is greater.

8. **Arranging Coins**  
   _Easy_

   **Input**

   `n = 5`

   **Output**

   `2`

   **Problem:** Arrange n coins into complete staircase rows, using one more coin in each successive row, and return the number of complete rows.

9. **Check If a Number Is Majority Element in a Sorted Array**  
   _Easy_

   **Input**

   `nums = [2, 4, 5, 5, 5, 5, 5, 6, 6], target = 5`

   **Output**

   `true`

   **Problem:** Check whether target occurs more than half the time in the sorted array.

10. **Count the Number of Incremovable Subarrays I**  
   _Easy_

   **Input**

   `nums = [1, 2, 3, 4]`

   **Output**

   `10`

   **Problem:** Count nonempty contiguous removals leaving the remaining values strictly increasing.

11. **Earliest Finish Time for Land and Water Rides I**  
   _Easy_

   **Input**

   `landStartTime = [2,8], landDuration = [4,1], waterStartTime = [6], waterDuration = [3]`

   **Output**

   `9`

   **Problem:** Choose exactly one land ride and one water ride, in either order, and return the earliest time both can be finished given opening times, durations, and possible waiting.

12. **Find Target Indices After Sorting Array**  
   _Easy_

   **Input**

   `nums = [1, 2, 5, 2, 3], target = 2`

   **Output**

   `[1, 2]`

   **Problem:** Return the zero-based positions target occupies after sorting nums.

13. **Find the Distance Value Between Two Arrays**  
   _Easy_

   **Input**

   `arr1 = [4, 5, 8], arr2 = [10, 9, 1, 8], d = 2`

   **Output**

   `2`

   **Problem:** Count arr1 values whose distance from every arr2 value exceeds d.

14. **Fixed Point**  
   _Easy_

   **Input**

   `arr = [-10, -5, 0, 3, 7]`

   **Output**

   `3`

   **Problem:** Find an index i in a sorted distinct-integer array where arr[i] equals i, or report none.

15. **Intersection of Three Sorted Arrays**  
   _Easy_

   **Input**

   `arr1 = [1, 2, 3], arr2 = [1, 2, 3], arr3 = [1, 2, 3]`

   **Output**

   `[1, 2, 3]`

   **Problem:** Return values present in all three sorted arrays.

16. **Longest Subsequence With Limited Sum**  
   _Easy_

   **Input**

   `nums = [4, 5, 2, 1], queries = [3, 10, 21]`

   **Output**

   `[2, 3, 4]`

   **Problem:** For each query, find the largest subsequence length with sum at most that query.

17. **Find Peak Element**  
   _Medium_

   **Input**

   `nums = [1,2,3,1]`

   **Output**

   `2`

   **Problem:** Return an index whose value is greater than its neighboring values.

18. **Search in Rotated Sorted Array II**  
   _Medium_

   **Input**

   `nums = [2,5,6,0,0,1,2], target = 0`

   **Output**

   `true`

   **Problem:** Determine whether a target occurs in a rotated sorted array that may contain duplicates.

19. **Kth Smallest Element in a Sorted Matrix**  
   _Medium_

   **Input**

   `matrix = [[1,5,9],[10,11,13],[12,13,15]], k = 8`

   **Output**

   `13`

   **Problem:** Select the k-th smallest value from a matrix sorted across rows and columns.

20. **Find K Closest Elements**  
   _Medium_

   **Input**

   `arr = [1, 2, 3, 4, 5], k = 4, x = 3`

   **Output**

   `[1, 2, 3, 4]`

   **Problem:** Return the k array values closest to x, resolving equal distances toward the smaller value, in ascending order.

21. **Kth Missing Positive Number**  
   _Medium_

   **Input**

   `arr = [2, 3, 4, 7, 11], k = 5`

   **Output**

   `9`

   **Problem:** Given a strictly increasing array of positive integers, return its kth missing positive value.

22. **Search a 2D Matrix**  
   _Medium_

   **Input**

   `matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], target = 3`

   **Output**

   `true`

   **Problem:** Search for target in a matrix whose rows are sorted and whose first value in each row exceeds the last value in the previous row.

---

### Binary Search Advanced

**Priority:** Should  
**Core technique:** Binary Search Advanced

1. **Single Element in a Sorted Array**  
   _Medium_

   **Input**

   `nums = [1, 1, 2, 3, 3, 4, 4, 8, 8]`

   **Output**

   `2`

   **Problem:** In a sorted array where every value except one appears exactly twice, return the value that appears once.

2. **Magnetic Force Between Two Balls**  
   _Medium_

   **Input**

   `position = [1,2,3,4,7], m = 3`

   **Output**

   `3`

   **Problem:** Place m balls at given positions to maximize the minimum distance between any pair.

3. **Minimum Number of Days to Make m Bouquets**  
   _Medium_

   **Input**

   `bloomDay = [1,10,3,10,2], m = 3, k = 1`

   **Output**

   `3`

   **Problem:** Find the earliest day enough adjacent flowers have bloomed to make the required bouquets.

4. **Smallest Divisor Given a Threshold**  
   _Medium_

   **Input**

   `nums = [1, 2, 5, 9], threshold = 6`

   **Output**

   `5`

   **Problem:** Choose the smallest positive divisor such that the sum of each array value rounded up after division does not exceed threshold.

5. **Heaters**  
   _Medium_

   **Input**

   `houses = [1, 2, 3], heaters = [2]`

   **Output**

   `1`

   **Problem:** Find the smallest common heater radius that ensures every house lies within the radius of at least one heater.

6. **Maximum Candies Allocated to K Children**  
   _Medium_

   **Input**

   `candies = [5, 8, 6], k = 3`

   **Output**

   `5`

   **Problem:** Split piles into equal-sized portions, giving each of k children one portion from a single pile. Return the greatest possible portion size.

7. **Median of Two Sorted Arrays**  
   _Hard_

   **Input**

   `nums1 = [1,3], nums2 = [2]`

   **Output**

   `2.0`

   **Problem:** Find the median of two individually sorted arrays without merging them first.

8. **Kth Smallest Number in Multiplication Table**  
   _Hard_

   **Input**

   `m = 3, n = 3, k = 5`

   **Output**

   `3`

   **Problem:** Return the kth smallest entry in an m by n multiplication table.

9. **Find in Mountain Array**  
   _Hard_

   **Input**

   `mountainArr = [1, 2, 3, 4, 5, 3, 1], target = 3`

   **Output**

   `2`

   **Problem:** Find target?s smallest index in an array that strictly rises then strictly falls, or return -1.

10. **Find K-th Smallest Pair Distance**  
   _Hard_

   **Input**

   `nums = [1,3,1], k = 1`

   **Output**

   `0`

   **Problem:** Return the k-th smallest absolute difference among all pairs of array entries.

---

### Divide and Conquer

**Priority:** Should  
**Core technique:** Divide and Conquer

1. **Longest Nice Substring**  
   _Easy_

   **Input**

   `s = "YazaAay"`

   **Output**

   `"aAa"`

   **Problem:** Return a longest substring where each letter present occurs in both lowercase and uppercase.

2. **Sort an Array**  
   _Medium_

   **Input**

   `nums = [5, 2, 3, 1]`

   **Output**

   `[1, 2, 3, 5]`

   **Problem:** Return the integers in ascending order.

3. **Sort List**  
   _Medium_

   **Input**

   `head = [4,2,1,3]`

   **Output**

   `[1,2,3,4]`

   **Problem:** Sort a singly linked list in ascending order with O(n log n) time and constant extra space.

4. **Different Ways to Add Parentheses**  
   _Medium_

   **Input**

   `expression = "2-1-1"`

   **Output**

   `[0, 2]`

   **Problem:** Return results obtained by evaluating the expression under every valid parenthesization.

5. **Reverse Pairs**  
   _Hard_

   **Input**

   `nums = [1, 3, 2, 3, 1]`

   **Output**

   `2`

   **Problem:** Count pairs i < j where nums[i] is greater than twice nums[j].

6. **Count of Smaller Numbers After Self**  
   _Hard_

   **Input**

   `nums = [5, 2, 6, 1]`

   **Output**

   `[2, 1, 1, 0]`

   **Problem:** For each position, count later values strictly smaller than its value.

7. **The Skyline Problem**  
   _Hard_

   **Input**

   `buildings = [[2, 9, 10], [3, 7, 15], [5, 12, 12]]`

   **Output**

   `[[2, 10], [3, 15], [7, 10], [9, 12], [12, 0]]`

   **Problem:** Return critical points describing the outline formed by overlapping rectangular buildings.

---

## 20. Design

_31 problem entries_

### Design Problems

**Priority:** Should  
**Core technique:** Design Problems

1. **Design Parking System**  
   _Easy_

   **Input**

   `big = 1, medium = 1, small = 0; addCar(1), addCar(2), addCar(3), addCar(1)`

   **Output**

   `[true, true, false, false]`

   **Problem:** Create a parking system with fixed counts of big, medium, and small spaces. Each addCar call succeeds only if an unused space of the requested type remains.

2. **Design an Ordered Stream**  
   _Easy_

   **Input**

   `n = 5; insert(3, "ccccc"), insert(1, "aaaaa"), insert(2, "bbbbb"), insert(5, "eeeee"), insert(4, "ddddd")`

   **Output**

   `[[], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]]`

   **Problem:** Store values by their 1-based IDs. Each insertion returns the longest consecutive sequence of newly available values beginning at the current pointer, then advances that pointer.

3. **Design Compressed String Iterator**  
   _Easy_

   **Input**

   `compressedString = "L1e2t1C1o1d1e1", calls = ["next", "next", "hasNext"]`

   **Output**

   `["L", "e", true]`

   **Problem:** Implement an iterator over run-length encoded characters with next and hasNext operations.

4. **Design Neighbor Sum Service**  
   _Easy_

   **Input**

   `grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]], calls = ["adjacentSum(5)", "diagonalSum(5)"]`

   **Output**

   `[20, 20]`

   **Problem:** Return orthogonal-neighbor or diagonal-neighbor sums for a cell found by value.

5. **Design Authentication Manager**  
   _Medium_

   **Input**

   `timeToLive = 5; generate("aaa", 1), countUnexpiredTokens(2), generate("bbb", 6), countUnexpiredTokens(6), countUnexpiredTokens(7)`

   **Output**

   `[null, 1, null, 1, 1]`

   **Problem:** Maintain tokens that expire timeToLive units after generation or renewal. Count only tokens whose expiration time is later than the requested current time.

6. **Design Snake Game**  
   _Medium_

   **Input**

   `width = 3, height = 2, food = [[1, 2], [0, 1]]; moves = ["R", "D", "R", "U", "L", "U"]`

   **Output**

   `[0, 0, 1, 1, 2, -1]`

   **Problem:** Simulate a snake on a bounded grid. Each move returns the current score, or -1 once the snake hits a wall or its body.

7. **Design Tic-Tac-Toe**  
   _Medium_

   **Input**

   `n = 3; moves = [[0, 0, 1], [0, 2, 2], [2, 2, 1], [1, 1, 2], [2, 0, 1], [1, 0, 2], [2, 1, 1]]`

   **Output**

   `1`

   **Problem:** Implement an n-by-n tic-tac-toe board. After each move, report the player number if that move completes a row, column, or diagonal; otherwise report 0.

8. **Design Phone Directory**  
   _Medium_

   **Input**

   `maxNumbers = 3; get(), get(), check(0), get(), check(0), release(0), check(0)`

   **Output**

   `[0, 1, true, 2, false, null, true]`

   **Problem:** Manage phone numbers from 0 through maxNumbers - 1. Support allocating an available number, checking availability, and releasing a number.

9. **Design Leaderboard**  
   _Medium_

   **Input**

   `addScore(1, 73), addScore(2, 56), addScore(3, 39), addScore(4, 51), addScore(5, 4), top(1), reset(1), reset(2), addScore(2, 51), top(3)`

   **Output**

   `[null, null, null, null, null, 73, null, null, null, 141]`

   **Problem:** Support adding points to player scores, summing the top k scores, and resetting a player's score to zero.

10. **Design a Food Rating System**  
   _Medium_

   **Input**

   `operations = ["FoodRatings","highestRated","highestRated","changeRating","highestRated","highestRated"], arguments = [[["kimchi","miso","sushi","moussaka","ramen","bulgogi"],[9,12,8,15,14,7],["korean","japanese","japanese","greek","japanese","korean"]],["korean"],["japanese"],["sushi",16],["japanese"],["korean"]]`

   **Output**

   `[null,"kimchi","ramen",null,"sushi","kimchi"]`

   **Problem:** Maintain food ratings by cuisine and return the highest-rated item, using name order to break ties.

11. **Design Twitter**  
   _Medium_

   **Input**

   `operations = ["Twitter","postTweet","getNewsFeed","follow","postTweet","getNewsFeed","unfollow","getNewsFeed"], arguments = [[],[1,5],[1],[1,2],[2,6],[1],[1,2],[1]]`

   **Output**

   `[null,null,[5],null,null,[6,5],null,[5]]`

   **Problem:** Support posting, following, and unfollowing while returning up to ten recent tweets for a user.

12. **Design Underground System**  
   _Medium_

   **Input**

   `operations = ["UndergroundSystem","checkIn","checkIn","checkOut","checkOut","getAverageTime"], arguments = [[],[45,"Leyton",3],[32,"Paradise",8],[45,"Waterloo",15],[32,"Cambridge",22],["Paradise","Cambridge"]]`

   **Output**

   `[null,null,null,null,null,14.0]`

   **Problem:** Record passenger check-ins and check-outs, then return average travel durations between station pairs.

13. **LRU Cache**  
   _Medium_

   **Input**

   `operations = ["LRUCache","put","put","get","put","get","put","get","get","get"], arguments = [[2],[1,1],[2,2],[1],[3,3],[2],[4,4],[1],[3],[4]]`

   **Output**

   `[null,null,null,1,null,-1,null,-1,3,4]`

   **Problem:** Build a fixed-capacity key-value cache that evicts the least recently accessed entry.

14. **Apply Discount Every n Orders**  
   _Medium_

   **Input**

   `n = 3, discount = 50; getBill([1], [100]), getBill([1], [100]), getBill([1], [100]), getBill([1], [100])`

   **Output**

   `[100, 100, 50, 100]`

   **Problem:** For each bill, multiply the listed product prices by their quantities. Apply the given percentage discount to every nth order and return the resulting bill.

15. **Complete Binary Tree Inserter**  
   _Medium_

   **Input**

   `initial tree = [1, 2, 3, 4, 5, 6]; insert(7); get_root()`

   **Output**

   `[3, [1, 2, 3, 4, 5, 6, 7]]`

   **Problem:** Maintain a complete binary tree. Insert each new value at the next level-order position and return its parent's value; also provide the current root.

16. **Design a 3D Binary Matrix with Efficient Layer Tracking**  
   _Medium_

   **Input**

   `["Matrix3D","setCell","largestMatrix","setCell","largestMatrix","setCell","largestMatrix"], args = [[3],[0,0,0],[],[1,1,2],[],[0,0,1],[]]`

   **Output**

   `[null,null,0,null,1,null,0]`

   **Problem:** Implement a 3D binary matrix supporting cell activation and deactivation, plus a query for the layer containing the most ones; break ties by returning the largest layer index.

17. **Design a File Sharing System**  
   _Medium_

   **Input**

   `calls = ["join([1,2])", "join([2,3])", "request(1,3)", "request(1,2)"]`

   **Output**

   `[1, 2, [2], [1, 2]]`

   **Problem:** Track users? file chunks; joining assigns an ID and requests return current owners while granting the chunk to the requester.

18. **Design A Leaderboard**  
   _Medium_

   **Input**

   `calls = ["addScore(1,73)", "addScore(2,56)", "top(1)"]`

   **Output**

   `[null, null, 73]`

   **Problem:** Support player score updates, summing the highest k scores, and resetting a player.

19. **Design In-Memory File System**  
   _Hard_

   **Input**

   `calls = ["ls(/)", "mkdir(/a/b/c)", "addContentToFile(/a/b/c/d,hello)", "ls(/a/b)", "readContentFromFile(/a/b/c/d)"]`

   **Output**

   `[[], null, null, ["c"], "hello"]`

   **Problem:** Implement path listing, directory creation, appending file text, and reading file contents.

20. **Design Text Editor**  
   _Hard_

   **Input**

   `addText("leetcode"), cursorLeft(4), deleteText(4), cursorLeft(4), cursorRight(5)`

   **Output**

   `[null, "leet", 4, "", "leet"]`

   **Problem:** Implement a text editor with a cursor supporting insertion, deletion to the left, and left or right movement. Cursor moves return up to ten characters immediately to its left.

21. **Design a Text Editor**  
   _Hard_

   **Input**

   `operations = ["TextEditor","addText","deleteText","cursorLeft","cursorRight"], arguments = [[],["leetcode"],[4],[2],[6]]`

   **Output**

   `[null,null,4,"le","leet"]`

   **Problem:** Edit text at a movable cursor and return the nearby text after cursor movements.

---

### Hard Design

**Priority:** Advanced  
**Core technique:** Hard Design

1. **Design Add and Search Words Data Structure**  
   _Medium_

   **Input**

   `addWord("bad"), addWord("dad"), addWord("mad"), search("pad"), search("bad"), search(".ad"), search("b..")`

   **Output**

   `[null, null, null, false, true, true, true]`

   **Problem:** Store words and support searching for a pattern where a dot matches exactly one arbitrary character.

2. **Design Skiplist**  
   _Hard_

   **Input**

   `add(1), add(2), add(3), search(0), add(4), search(1), erase(0), erase(1), search(1)`

   **Output**

   `[null, null, null, false, null, true, false, true, false]`

   **Problem:** Implement a skip list supporting insertion, membership search, and removal. Search and removal report whether the requested value was present.

3. **Design Excel Sum Formula**  
   _Hard_

   **Input**

   `calls = ["Excel(3,C)", "set(1,A,2)", "set(2,A,3)", "sum(3,A,[A1,A2])", "get(3,A)"]`

   **Output**

   `[null, null, null, 5, 5]`

   **Problem:** Model spreadsheet cells with values or formulas summing other cells and update dependent results.

4. **Design Bounded Blocking Queue**  
   _Hard_

   **Input**

   `capacity = 2, calls = ["enqueue(1)", "enqueue(2)", "size()", "dequeue()"]`

   **Output**

   `[null, null, 2, 1]`

   **Problem:** Implement a fixed-capacity queue whose enqueue waits when full and dequeue waits when empty.

5. **Design Search Autocomplete System**  
   _Hard_

   **Input**

   `sentences = ["i love you", "island", "ironman", "i love leetcode"], times = [5, 3, 2, 2], input = ["i", " ", "a", "#"]`

   **Output**

   `[["i love you", "island", "i love leetcode"], ["i love you", "i love leetcode"], [], []]`

   **Problem:** After each character, return up to three prefix matches ranked by frequency then lexicographically; # records the sentence.

6. **LFU Cache**  
   _Hard_

   **Input**

   `operations = ["LFUCache","put","put","get","put","get","get","put","get","get","get"], arguments = [[2],[1,1],[2,2],[1],[3,3],[2],[3],[4,4],[1],[3],[4]]`

   **Output**

   `[null,null,null,1,null,-1,3,null,-1,3,4]`

   **Problem:** Maintain a bounded cache that evicts the least frequently used key, breaking ties by recency.

7. **Design In-Memory File System**  
   _Hard_

   **Input**

   `calls = ["mkdir(/a)", "addContentToFile(/a/f,hi)", "readContentFromFile(/a/f)"]`

   **Output**

   `[null, null, "hi"]`

   **Problem:** Create directories and files, append text, and retrieve a file?s full contents.

---

### Reservoir Sampling & Randomization

**Priority:** Should  
**Core technique:** Reservoir Sampling & Randomization

1. **Linked List Random Node**  
   _Medium_

   **Input**

   `head = [1,2,3]; calls = ["getRandom()"]`

   **Output**

   `one of [1,2,3]`

   **Problem:** Return a node value chosen uniformly at random from a linked list of unknown length.

2. **Random Pick Index**  
   _Medium_

   **Input**

   `nums = [1,2,3,3]; target = 3; call = "pick(3)"`

   **Output**

   `one of [2,3]`

   **Problem:** Return an index chosen uniformly from the positions containing the requested target.

3. **Random Pick with Weight**  
   _Medium_

   **Input**

   `w = [1,3]; calls = ["pickIndex()"]`

   **Output**

   `one of [0,1]`

   **Problem:** Choose an index randomly with probability proportional to its positive weight.

---

## 21. Skip List

_5 problem entries_

### Search / Insert / Erase

**Priority:** Should  
**Core technique:** Search / Insert / Erase

1. **Skip List Search Operation**  
   _Easy_

   **Input**

   `values = [1, 3, 5, 7], search(5), search(4)`

   **Output**

   `[true, false]`

   **Problem:** Search an ordered skip list for each requested value and report whether it is present, using the structure's forward links to skip ranges of nodes.

2. **Skip List Insert Operation**  
   _Medium_

   **Input**

   `initial values = [1, 3, 5], insert(4), search(4)`

   **Output**

   `[null, true]`

   **Problem:** Insert a value into its sorted position in a skip list, maintaining its layered forward links, then return whether the inserted value can be found.

3. **Skip List Delete Operation**  
   _Medium_

   **Input**

   `initial values = [1, 3, 5], erase(3), search(3)`

   **Output**

   `[true, false]`

   **Problem:** Remove the requested value from a skip list if present, update links at every level containing it, and report whether removal succeeded.

4. **Design Skiplist**  
   _Hard_

   **Input**

   `operations = ["Skiplist","search","add","search","erase","search"], arguments = [[],[1],[1],[1],[1],[1]]`

   **Output**

   `[null,false,null,true,true,false]`

   **Problem:** Implement an ordered set with search, insertion, and removal using layered forward links.

5. **Skip List Range Query**  
   _Hard_

   **Input**

   `values = [1, 3, 5, 7], range = [3, 6]`

   **Output**

   `[3, 5]`

   **Problem:** Return the values in a sorted skip list that lie within the inclusive range from low to high.

---