const catalog = [
  {
    topic: "Arrays & Hashing",
    problems: [
      { title: "Contains Duplicate" },
      { title: "Valid Anagram" },
      { title: "Two Sum" },
      { title: "Group Anagrams" },
      { title: "Top K Frequent Elements", explainers: [{ title: "Bucket sort by frequency", path: "explainers/bucket-sort.html" }] },
      { title: "Encode and Decode Strings" },
      { title: "Product of Array Except Self" },
      { title: "Longest Consecutive Sequence" },
    ],
  },
  { topic: "Two Pointers", problems: [
    { title: "Valid Palindrome" }, { title: "3Sum" }, { title: "Container With Most Water" },
  ] },
  { topic: "Sliding Window", problems: [
    { title: "Best Time to Buy And Sell Stock" }, { title: "Longest Substring Without Repeating Characters" },
    { title: "Longest Repeating Character Replacement" }, { title: "Minimum Window Substring" },
  ] },
  { topic: "Binary Search", problems: [
    { title: "Find Minimum In Rotated Sorted Array" }, { title: "Search In Rotated Sorted Array" },
  ] },
  { topic: "Linked List", problems: [
    { title: "Reverse Linked List" }, { title: "Merge Two Sorted Lists" }, { title: "Linked List Cycle" },
    { title: "Reorder List" }, { title: "Remove Nth Node From End of List" }, { title: "Merge K Sorted Lists" },
  ] },
  { topic: "Stack", problems: [{ title: "Valid Parentheses" }] },
  { topic: "Trees", problems: [
    { title: "Invert Binary Tree" }, { title: "Maximum Depth of Binary Tree" }, { title: "Same Tree" },
    { title: "Subtree of Another Tree" }, { title: "Lowest Common Ancestor of a Binary Search Tree" },
    { title: "Binary Tree Level Order Traversal", explainers: [{ title: "One queue, one level at a time", path: "explainers/level-order.html" }] },
    { title: "Validate Binary Search Tree", explainers: [{ title: "Carry the bounds", path: "explainers/validate-bst.html" }] },
    { title: "Kth Smallest Element In a Bst" }, { title: "Construct Binary Tree From Preorder And Inorder Traversal" },
    { title: "Binary Tree Maximum Path Sum" }, { title: "Serialize And Deserialize Binary Tree" },
  ] },
  { topic: "Tries", problems: [
    { title: "Implement Trie Prefix Tree" }, { title: "Design Add And Search Words Data Structure" }, { title: "Word Search II" },
  ] },
  { topic: "Backtracking", problems: [{ title: "Combination Sum" }, { title: "Word Search" }] },
  { topic: "Heap / Priority Queue", problems: [{ title: "Find Median From Data Stream" }] },
  { topic: "Graphs", problems: [
    { title: "Number of Islands" }, { title: "Clone Graph" }, { title: "Pacific Atlantic Water Flow" },
    { title: "Course Schedule" }, { title: "Graph Valid Tree" }, { title: "Number of Connected Components In An Undirected Graph" },
  ] },
  { topic: "Advanced Graphs", problems: [{ title: "Alien Dictionary" }] },
  { topic: "1-D Dynamic Programming", problems: [
    { title: "Climbing Stairs" }, { title: "House Robber" }, { title: "House Robber II" },
    { title: "Longest Palindromic Substring" }, { title: "Palindromic Substrings" }, { title: "Decode Ways" },
    { title: "Coin Change" }, { title: "Maximum Product Subarray" }, { title: "Word Break" },
    { title: "Longest Increasing Subsequence" },
  ] },
  { topic: "2-D Dynamic Programming", problems: [{ title: "Unique Paths" }, { title: "Longest Common Subsequence" }] },
  { topic: "Greedy", problems: [{ title: "Maximum Subarray" }, { title: "Jump Game" }] },
  { topic: "Intervals", problems: [
    { title: "Insert Interval" }, { title: "Merge Intervals" }, { title: "Non Overlapping Intervals" },
    { title: "Meeting Rooms" }, { title: "Meeting Rooms II" },
  ] },
  { topic: "Bit Manipulation", problems: [
    { title: "Number of 1 Bits" }, { title: "Counting Bits" }, { title: "Reverse Bits" },
    { title: "Missing Number" }, { title: "Sum of Two Integers" },
  ] },
  { topic: "Math & Geometry", problems: [
    { title: "Rotate Image" }, { title: "Spiral Matrix" }, { title: "Set Matrix Zeroes" },
  ] },
].map(group => ({
  ...group,
  problems: group.problems.map(problem => ({
    ...problem,
    slug: problem.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    explainers: problem.explainers || [],
  })),
}));

if (typeof module !== "undefined") module.exports = catalog;
