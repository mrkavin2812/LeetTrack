export const INITIAL_PROBLEMS = [
  {
    id: 'lc-1',
    problemNumber: 1,
    title: 'Two Sum',
    url: 'https://leetcode.com/problems/two-sum/',
    difficulty: 'Easy',
    status: 'Solved',
    topicTags: ['Array', 'Hash Table'],
    companyTags: ['Meta', 'Amazon', 'Google', 'Microsoft'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    notes: `Use a Hash Map to store complement (target - current_val) -> index as you iterate through the array.\n- Single pass algorithm.\n- Handle duplicate numbers gracefully.`,
    codeSnippet: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
    lastRevised: '2026-08-01',
    createdAt: '2026-07-15'
  },
  {
    id: 'lc-15',
    problemNumber: 15,
    title: '3Sum',
    url: 'https://leetcode.com/problems/3sum/',
    difficulty: 'Medium',
    status: 'Solved',
    topicTags: ['Array', 'Two Pointers', 'Sorting'],
    companyTags: ['Meta', 'Amazon', 'Apple'],
    timeComplexity: 'O(N²)',
    spaceComplexity: 'O(1) or O(N)',
    notes: `Sort the array first. Iterate through array with index 'i'. Use two pointers (left & right) to find pairs summing to -nums[i].\n- Skip duplicates for 'i', 'left', and 'right' to avoid duplicate triplets.`,
    codeSnippet: `function threeSum(nums) {
  nums.sort((a, b) => a - b);
  const res = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] === nums[i - 1]) continue;
    let l = i + 1, r = nums.length - 1;
    while (l < r) {
      const sum = nums[i] + nums[l] + nums[r];
      if (sum === 0) {
        res.push([nums[i], nums[l], nums[r]]);
        while (l < r && nums[l] === nums[l + 1]) l++;
        while (l < r && nums[r] === nums[r - 1]) r--;
        l++; r--;
      } else if (sum < 0) l++;
      else r--;
    }
  }
  return res;
}`,
    lastRevised: '2026-08-02',
    createdAt: '2026-07-20'
  },
  {
    id: 'lc-146',
    problemNumber: 146,
    title: 'LRU Cache',
    url: 'https://leetcode.com/problems/lru-cache/',
    difficulty: 'Medium',
    status: 'Solved',
    topicTags: ['Hash Table', 'Linked List', 'Design', 'Doubly-Linked List'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Bloomberg'],
    timeComplexity: 'O(1) for get & put',
    spaceComplexity: 'O(capacity)',
    notes: `Combine a Hash Map for O(1) key lookups with a Doubly Linked List for O(1) node removal and insertion at head (most recently used).\n- Keep sentinel head & tail nodes to eliminate edge cases when inserting/deleting nodes.`,
    codeSnippet: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // JS Map preserves insertion order!
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const firstKey = this.map.keys().next().value;
      this.map.delete(firstKey);
    }
  }
}`,
    lastRevised: '2026-08-03',
    createdAt: '2026-07-22'
  },
  {
    id: 'lc-200',
    problemNumber: 200,
    title: 'Number of Islands',
    url: 'https://leetcode.com/problems/number-of-islands/',
    difficulty: 'Medium',
    status: 'Needs Revision',
    topicTags: ['Array', 'Depth-First Search', 'Breadth-First Search', 'Union Find', 'Graph'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Bloomberg', 'Uber'],
    timeComplexity: 'O(M × N)',
    spaceComplexity: 'O(M × N)',
    notes: `Iterate through every cell. When encountering '1', increment island count and fire BFS/DFS to sink all connected land ('1' -> '0').\n- Remember boundary checks (r >= 0 && r < rows && c >= 0 && c < cols).`,
    codeSnippet: `function numIslands(grid) {
  if (!grid.length) return 0;
  let count = 0;
  const rows = grid.length, cols = grid[0].length;

  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] === '0') return;
    grid[r][c] = '0';
    dfs(r + 1, c); dfs(r - 1, c);
    dfs(r, c + 1); dfs(r, c - 1);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === '1') {
        count++;
        dfs(r, c);
      }
    }
  }
  return count;
}`,
    lastRevised: '2026-07-28',
    createdAt: '2026-07-10'
  },
  {
    id: 'lc-42',
    problemNumber: 42,
    title: 'Trapping Rain Water',
    url: 'https://leetcode.com/problems/trapping-rain-water/',
    difficulty: 'Hard',
    status: 'In Progress',
    topicTags: ['Array', 'Two Pointers', 'Dynamic Programming', 'Stack', 'Monotonic Stack'],
    companyTags: ['Google', 'Meta', 'Amazon', 'Apple'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    notes: `Two-pointer approach: left pointer at index 0, right pointer at N-1. Maintain maxLeft and maxRight values.\n- Move whichever pointer has the smaller current height, accumulation = maxCurrent - height[p].`,
    codeSnippet: `function trap(height) {
  let l = 0, r = height.length - 1;
  let maxL = 0, maxR = 0, water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      if (height[l] >= maxL) maxL = height[l];
      else water += maxL - height[l];
      l++;
    } else {
      if (height[r] >= maxR) maxR = height[r];
      else water += maxR - height[r];
      r--;
    }
  }
  return water;
}`,
    lastRevised: '2026-08-03',
    createdAt: '2026-07-25'
  },
  {
    id: 'lc-121',
    problemNumber: 121,
    title: 'Best Time to Buy and Sell Stock',
    url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    difficulty: 'Easy',
    status: 'Solved',
    topicTags: ['Array', 'Dynamic Programming'],
    companyTags: ['Meta', 'Amazon', 'Apple', 'Microsoft'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    notes: `Keep track of minPrice seen so far and maxProfit = max(maxProfit, currentPrice - minPrice).`,
    codeSnippet: `function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;
  for (const p of prices) {
    if (p < minPrice) minPrice = p;
    else if (p - minPrice > maxProfit) maxProfit = p - minPrice;
  }
  return maxProfit;
}`,
    lastRevised: '2026-07-30',
    createdAt: '2026-07-01'
  },
  {
    id: 'lc-207',
    problemNumber: 207,
    title: 'Course Schedule',
    url: 'https://leetcode.com/problems/course-schedule/',
    difficulty: 'Medium',
    status: 'To Do',
    topicTags: ['Depth-First Search', 'Breadth-First Search', 'Graph', 'Topological Sort'],
    companyTags: ['Amazon', 'Google', 'Meta', 'Uber'],
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    notes: `Topological sorting problem. Detect if directed graph has cycle using Kahn's algorithm (indegree BFS) or 3-color state DFS (unvisited, visiting, visited).`,
    codeSnippet: `// Kahn's BFS Algorithm
function canFinish(numCourses, prerequisites) {
  const inDegree = new Array(numCourses).fill(0);
  const adj = Array.from({ length: numCourses }, () => []);
  for (const [crs, pre] of prerequisites) {
    adj[pre].push(crs);
    inDegree[crs]++;
  }
  const queue = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }
  let count = 0;
  while (queue.length) {
    const node = queue.shift();
    count++;
    for (const next of adj[node]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }
  return count === numCourses;
}`,
    lastRevised: '2026-07-18',
    createdAt: '2026-07-18'
  },
  {
    id: 'lc-76',
    problemNumber: 76,
    title: 'Minimum Window Substring',
    url: 'https://leetcode.com/problems/minimum-window-substring/',
    difficulty: 'Hard',
    status: 'Needs Revision',
    topicTags: ['Hash Table', 'String', 'Sliding Window'],
    companyTags: ['Meta', 'Amazon', 'Google', 'Microsoft', 'Netflix'],
    timeComplexity: 'O(M + N)',
    spaceComplexity: 'O(M + N)',
    notes: `Sliding window with two pointers (right expands, left contracts). Maintain target character frequency map & satisfied match counter.`,
    codeSnippet: `// Sliding Window Pattern
function minWindow(s, t) {
  if (t.length > s.length) return "";
  const targetMap = {};
  for (const char of t) targetMap[char] = (targetMap[char] || 0) + 1;
  
  let needed = Object.keys(targetMap).length;
  let formed = 0;
  const windowMap = {};
  let l = 0, minLen = Infinity, minStart = 0;
  
  for (let r = 0; r < s.length; r++) {
    const char = s[r];
    windowMap[char] = (windowMap[char] || 0) + 1;
    if (targetMap[char] && windowMap[char] === targetMap[char]) {
      formed++;
    }
    
    while (l <= r && formed === needed) {
      if (r - l + 1 < minLen) {
        minLen = r - l + 1;
        minStart = l;
      }
      const leftChar = s[l];
      windowMap[leftChar]--;
      if (targetMap[leftChar] && windowMap[leftChar] < targetMap[leftChar]) {
        formed--;
      }
      l++;
    }
  }
  return minLen === Infinity ? "" : s.substring(minStart, minStart + minLen);
}`,
    lastRevised: '2026-07-29',
    createdAt: '2026-07-12'
  }
];
