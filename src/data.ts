
export interface CompanyStat {
  name: string;
  count: number;
}

export interface Problem {
  id: number;
  title: string;
  topic: string;
  videoUrl: string;
  companies: CompanyStat[];
  level: 'Easy' | 'Medium' | 'Hard';
  leetcodeUrl: string;
}

export interface Course {
  id: number;
  type: string;
  title: string;
  videoUrl: string;
}

export interface InterviewExperience {
  id: number;
  company: string;
  type: string;
  experience: string;
  result: string;
  videoUrl: string;
}

export interface TechTalk {
  id: number;
  topic: string;
  personName: string;
  videoUrl: string;
}

export const PROBLEMS: Problem[] = [
  {
    id: 1,
    title: "Two Sum",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=BQ2IJ-fouJ4",
    companies: [
      { name: "Amazon", count: 108 },
      { name: "Apple", count: 43 },
      { name: "Google", count: 39 },
      { name: "Facebook", count: 22 },
      { name: "Bloomberg", count: 13 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/two-sum/"
  },
  {
    id: 2,
    title: "Best Time to Buy and Sell Stock",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=CCQBvgPages",
    companies: [
      { name: "Amazon", count: 62 },
      { name: "Microsoft", count: 19 },
      { name: "Bloomberg", count: 15 },
      { name: "Facebook", count: 12 },
      { name: "Google", count: 12 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/"
  },
  {
    id: 3,
    title: "Contains Duplicate",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=c_q_Pc2yg_0",
    companies: [
      { name: "Amazon", count: 17 },
      { name: "Apple", count: 15 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 6 },
      { name: "Facebook", count: 5 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/contains-duplicate/"
  },
  {
    id: 4,
    title: "Contains Duplicate II",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=Te_MCY4uG-M",
    companies: [
      { name: "Amazon", count: 6 },
      { name: "Facebook", count: 5 },
      { name: "Google", count: 2 },
      { name: "Microsoft", count: 2 },
      { name: "Bloomberg", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/contains-duplicate-ii/"
  },
  {
    id: 5,
    title: "Product of Array Except Self",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=UxmLwxH-lhM",
    companies: [
      { name: "Amazon", count: 34 },
      { name: "Facebook", count: 13 },
      { name: "Microsoft", count: 13 },
      { name: "Apple", count: 8 },
      { name: "Google", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/product-of-array-except-self/"
  },
  {
    id: 6,
    title: "Maximum Subarray",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=nr2djEYM7_A",
    companies: [
      { name: "LinkedIn", count: 39 },
      { name: "Amazon", count: 32 },
      { name: "Apple", count: 19 },
      { name: "Microsoft", count: 16 },
      { name: "Google", count: 15 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/maximum-subarray/"
  },
  {
    id: 7,
    title: "Maximum Product Subarray",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=OuRQ_TCCjsU",
    companies: [
      { name: "LinkedIn", count: 26 },
      { name: "Amazon", count: 21 },
      { name: "Microsoft", count: 4 },
      { name: "Google", count: 3 },
      { name: "Infosys", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/maximum-product-subarray/"
  },
  {
    id: 8,
    title: "Find Minimum in Rotated Sorted Array",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=Dr69TSfv9JI",
    companies: [
      { name: "Amazon", count: 8 },
      { name: "Microsoft", count: 7 },
      { name: "Facebook", count: 5 },
      { name: "Uber", count: 3 },
      { name: "Apple", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/"
  },
  {
    id: 9,
    title: "Search in Rotated Sorted Array",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=sE_4DzVc71w",
    companies: [
      { name: "Amazon", count: 27 },
      { name: "Facebook", count: 22 },
      { name: "Microsoft", count: 22 },
      { name: "LinkedIn", count: 21 },
      { name: "Apple", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/search-in-rotated-sorted-array/"
  },
  {
    id: 10,
    title: "Two Sum - II",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=c9ywRRJcP1Y",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Apple", count: 4 },
      { name: "Google", count: 2 },
      { name: "Facebook", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/"
  },
  {
    id: 11,
    title: "3 Sum",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=WtloSzFYvho",
    companies: [
      { name: "Amazon", count: 40 },
      { name: "Microsoft", count: 24 },
      { name: "Facebook", count: 21 },
      { name: "Apple", count: 16 },
      { name: "Google", count: 8 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/3sum/"
  },
  {
    id: 12,
    title: "Container With Most Water",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=wi8fqhNoV-Y",
    companies: [
      { name: "Amazon", count: 31 },
      { name: "Microsoft", count: 8 },
      { name: "Facebook", count: 8 },
      { name: "Apple", count: 5 },
      { name: "Google", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/container-with-most-water/"
  },
  {
    id: 13,
    title: "Verifying an Alien Dictionary",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=8NoyVvm1v88",
    companies: [
      { name: "Facebook", count: 10 },
      { name: "Uber", count: 4 },
      { name: "Amazon", count: 2 },
      { name: "LinkedIn", count: 3 },
      { name: "Apple", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/verifying-an-alien-dictionary/"
  },
  {
    id: 14,
    title: "Next Permutation",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=oc3OOtGmH6U",
    companies: [
      { name: "Facebook", count: 33 },
      { name: "Amazon", count: 19 },
      { name: "Google", count: 12 },
      { name: "Apple", count: 10 },
      { name: "Microsoft", count: 8 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/next-permutation/"
  },
  {
    id: 15,
    title: "Remove Duplicates from Sorted Array",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=0F49FLuzScU",
    companies: [
      { name: "Amazon", count: 3 },
      { name: "Apple", count: 2 },
      { name: "Microsoft", count: 6 },
      { name: "Google", count: 4 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/"
  },
  {
    id: 16,
    title: "Find First and Last Position of Element in Sorted Array",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=aPD6g96fRO4",
    companies: [
      { name: "Facebook", count: 23 },
      { name: "Amazon", count: 21 },
      { name: "Microsoft", count: 8 },
      { name: "Bloomberg", count: 6 },
      { name: "Google", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/"
  },
  {
    id: 17,
    title: "Trapping Rain Water",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=AFl_VxaO_F0",
    companies: [
      { name: "Amazon", count: 51 },
      { name: "Goldman Sachs", count: 44 },
      { name: "Bloomberg", count: 20 },
      { name: "Facebook", count: 19 },
      { name: "Microsoft", count: 12 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/trapping-rain-water/"
  },
  {
    id: 18,
    title: "Median of Two Sorted Arrays",
    topic: "Array",
    videoUrl: "https://www.youtube.com/watch?v=LRM4qiHLYCE",
    companies: [
      { name: "Amazon", count: 39 },
      { name: "Apple", count: 20 },
      { name: "Microsoft", count: 18 },
      { name: "Google", count: 15 },
      { name: "Bloomberg", count: 9 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/median-of-two-sorted-arrays/"
  },
  {
    id: 19,
    title: "Climbing Stairs",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=5mWBnYrdO70",
    companies: [
      { name: "Amazon", count: 16 },
      { name: "Microsoft", count: 5 },
      { name: "Uber", count: 3 },
      { name: "Google", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/climbing-stairs/"
  },
  {
    id: 20,
    title: "Coin Change",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=UOmlkfWMU6M",
    companies: [
      { name: "Amazon", count: 28 },
      { name: "Microsoft", count: 13 },
      { name: "Adobe", count: 6 },
      { name: "Apple", count: 6 },
      { name: "Google", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/coin-change/"
  },
  {
    id: 21,
    title: "Longest Increasing Subsequence",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=cixz99yxgWA",
    companies: [
      { name: "Google", count: 12 },
      { name: "Microsoft", count: 10 },
      { name: "Amazon", count: 6 },
      { name: "TikTok", count: 3 },
      { name: "Facebook", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-increasing-subsequence/"
  },
  {
    id: 22,
    title: "Longest Common Subsequence",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=lPnPdSIliII",
    companies: [
      { name: "DoorDash", count: 7 },
      { name: "Amazon", count: 6 },
      { name: "Google", count: 4 },
      { name: "Bloomberg", count: 3 },
      { name: "Microsoft", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-common-subsequence/"
  },
  {
    id: 23,
    title: "Word Break Problem",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=XD9tXO9HW40",
    companies: [
      { name: "Amazon", count: 35 },
      { name: "Facebook", count: 20 },
      { name: "Apple", count: 6 },
      { name: "Microsoft", count: 6 },
      { name: "Google", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/word-break/"
  },
  {
    id: 24,
    title: "Combination Sum",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=dJBbuDK4ZRk",
    companies: [
      { name: "Amazon", count: 5 },
      { name: "Google", count: 3 },
      { name: "Microsoft", count: 2 },
      { name: "Facebook", count: 3 },
      { name: "Apple", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/combination-sum/"
  },
  {
    id: 25,
    title: "House Robber",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=jFmfYi_dvwQ",
    companies: [
      { name: "Amazon", count: 25 },
      { name: "Apple", count: 11 },
      { name: "Google", count: 5 },
      { name: "Microsoft", count: 5 },
      { name: "Bloomberg", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/house-robber/"
  },
  {
    id: 26,
    title: "House Robber II",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=c_rwra1aITY",
    companies: [
      { name: "Google", count: 11 },
      { name: "TikTok", count: 2 },
      { name: "Amazon", count: 6 },
      { name: "Microsoft", count: 2 },
      { name: "Facebook", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/house-robber-ii/"
  },
  {
    id: 27,
    title: "Decode Ways",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=ayGRvdnjFKg",
    companies: [
      { name: "Amazon", count: 9 },
      { name: "TikTok", count: 7 },
      { name: "Google", count: 6 },
      { name: "Microsoft", count: 6 },
      { name: "Lyft", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/decode-ways/"
  },
  {
    id: 28,
    title: "Unique Paths",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=klWLMgdMWCY",
    companies: [
      { name: "Google", count: 17 },
      { name: "Amazon", count: 10 },
      { name: "Microsoft", count: 9 },
      { name: "Facebook", count: 8 },
      { name: "Apple", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/unique-paths/"
  },
  {
    id: 29,
    title: "Pascal's Triangle",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=f0EEHwaY3HY",
    companies: [
      { name: "Amazon", count: 13 },
      { name: "Microsoft", count: 4 },
      { name: "Google", count: 3 },
      { name: "Apple", count: 2 },
      { name: "Facebook", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/pascals-triangle/"
  },
  {
    id: 30,
    title: "Generate Parentheses",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=VzMyeCMLdPI",
    companies: [
      { name: "Amazon", count: 38 },
      { name: "Facebook", count: 13 },
      { name: "Microsoft", count: 9 },
      { name: "Apple", count: 9 },
      { name: "Bloomberg", count: 7 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/generate-parentheses/"
  },
  {
    id: 31,
    title: "Jump Game",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=PVNLmjJaHW0",
    companies: [
      { name: "Amazon", count: 21 },
      { name: "Facebook", count: 5 },
      { name: "Apple", count: 4 },
      { name: "Google", count: 3 },
      { name: "DoorDash", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/jump-game/"
  },
  {
    id: 32,
    title: "Jump Game II",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=d_1GRnMg_zs",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "DoorDash", count: 4 },
      { name: "Bloomberg", count: 3 },
      { name: "Google", count: 3 },
      { name: "Microsoft", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/jump-game-ii/"
  },
  {
    id: 33,
    title: "Regular Expression Matching",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=VFQddcCP46c",
    companies: [
      { name: "Microsoft", count: 18 },
      { name: "Amazon", count: 8 },
      { name: "Facebook", count: 6 },
      { name: "Google", count: 6 },
      { name: "Bloomberg", count: 3 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/regular-expression-matching/"
  },
  {
    id: 34,
    title: "Race Car",
    topic: "Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=TAXt_TkSNfw",
    companies: [
      { name: "Google", count: 92 },
      { name: "Amazon", count: 12 },
      { name: "Microsoft", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/race-car/"
  },
  {
    id: 35,
    title: "Clone Graph",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=1aN0WWM0-Eo",
    companies: [
      { name: "Facebook", count: 28 },
      { name: "Bloomberg", count: 8 },
      { name: "Amazon", count: 7 },
      { name: "Google", count: 5 },
      { name: "Microsoft", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/clone-graph/"
  },
  {
    id: 36,
    title: "Course Schedule",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=ge9WKEsVue0",
    companies: [
      { name: "Amazon", count: 34 },
      { name: "Google", count: 9 },
      { name: "TikTok", count: 9 },
      { name: "Microsoft", count: 8 },
      { name: "Facebook", count: 7 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/course-schedule/"
  },
  {
    id: 37,
    title: "Course Schedule II",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=_RWV4hZdmdk",
    companies: [
      { name: "Amazon", count: 40 },
      { name: "Google", count: 14 },
      { name: "Microsoft", count: 13 },
      { name: "Apple", count: 6 },
      { name: "TikTok", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/course-schedule-ii/"
  },
  {
    id: 38,
    title: "Pacific Atlantic Water Flow",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=fTohawuMcvY",
    companies: [
      { name: "Amazon", count: 6 },
      { name: "Google", count: 6 },
      { name: "Microsoft", count: 4 },
      { name: "Uber", count: 3 },
      { name: "Facebook", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/pacific-atlantic-water-flow/"
  },
  {
    id: 39,
    title: "Number of Islands",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=H-2Nh2RXX6g",
    companies: [
      { name: "Amazon", count: 115 },
      { name: "Microsoft", count: 44 },
      { name: "Bloomberg", count: 29 },
      { name: "Facebook", count: 25 },
      { name: "Google", count: 16 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/number-of-islands/"
  },
  {
    id: 40,
    title: "Longest Consecutive Sequence",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=sJBf-JdWGhM",
    companies: [
      { name: "Amazon", count: 21 },
      { name: "Google", count: 12 },
      { name: "Microsoft", count: 9 },
      { name: "Bloomberg", count: 6 },
      { name: "Apple", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-consecutive-sequence/"
  },
  {
    id: 41,
    title: "Alien Dictionary",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=1QbsN5JyPto",
    companies: [
      { name: "Airbnb", count: 18 },
      { name: "Amazon", count: 12 },
      { name: "Facebook", count: 9 },
      { name: "Google", count: 6 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/alien-dictionary/"
  },
  {
    id: 42,
    title: "Graph Valid Tree",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=WU3-vo0MJW0",
    companies: [
      { name: "LinkedIn", count: 9 },
      { name: "Google", count: 3 },
      { name: "Microsoft", count: 3 },
      { name: "Amazon", count: 2 },
      { name: "Bloomberg", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/graph-valid-tree/"
  },
  {
    id: 43,
    title: "Number of Provinces",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=ff38kbREIX8",
    companies: [
      { name: "Amazon", count: 22 },
      { name: "DoorDash", count: 8 },
      { name: "Apple", count: 2 },
      { name: "Google", count: 2 },
      { name: "Bloomberg", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/number-of-provinces/"
  },
  {
    id: 44,
    title: "Find the Celebrity",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=lqdgGNGPS68",
    companies: [
      { name: "Amazon", count: 5 },
      { name: "Microsoft", count: 4 },
      { name: "LinkedIn", count: 4 },
      { name: "Facebook", count: 5 },
      { name: "Apple", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/find-the-celebrity/"
  },
  {
    id: 45,
    title: "Number of Connected Components in an Undirected Graph",
    topic: "Graph",
    videoUrl: "https://www.youtube.com/watch?v=NDInpfnTMos",
    companies: [
      { name: "Amazon", count: 7 },
      { name: "Facebook", count: 3 },
      { name: "Google", count: 2 },
      { name: "Microsoft", count: 2 },
      { name: "Pinterest", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/"
  },
  {
    id: 46,
    title: "Roman to Integer",
    topic: "Hashing",
    videoUrl: "https://www.youtube.com/watch?v=qmkr61ySQwQ",
    companies: [
      { name: "Amazon", count: 46 },
      { name: "Adobe", count: 32 },
      { name: "Apple", count: 27 },
      { name: "Google", count: 25 },
      { name: "Facebook", count: 11 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/roman-to-integer/"
  },
  {
    id: 47,
    title: "Copy List with Random Pointer",
    topic: "Hashing",
    videoUrl: "https://www.youtube.com/watch?v=vy7ZJ4TdyS8",
    companies: [
      { name: "Facebook", count: 31 },
      { name: "Amazon", count: 30 },
      { name: "Microsoft", count: 7 },
      { name: "Bloomberg", count: 5 },
      { name: "Apple", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/copy-list-with-random-pointer/"
  },
  {
    id: 48,
    title: "Word Ladder",
    topic: "Hashing",
    videoUrl: "https://www.youtube.com/watch?v=isLTjdCw52s",
    companies: [
      { name: "Amazon", count: 53 },
      { name: "Microsoft", count: 9 },
      { name: "LinkedIn", count: 7 },
      { name: "Facebook", count: 6 },
      { name: "Google", count: 2 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/word-ladder/"
  },
  {
    id: 49,
    title: "First Missing Positive",
    topic: "Hashing",
    videoUrl: "https://www.youtube.com/watch?v=N8DefKVUIKw",
    companies: [
      { name: "Amazon", count: 18 },
      { name: "Microsoft", count: 10 },
      { name: "Adobe", count: 5 },
      { name: "Google", count: 3 },
      { name: "Apple", count: 3 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/first-missing-positive/"
  },
  {
    id: 50,
    title: "Insert Interval",
    topic: "Interval",
    videoUrl: "https://www.youtube.com/watch?v=16YiKk6ga7Y",
    companies: [
      { name: "Google", count: 15 },
      { name: "LinkedIn", count: 8 },
      { name: "Facebook", count: 6 },
      { name: "Amazon", count: 4 },
      { name: "Microsoft", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/insert-interval/"
  },
  {
    id: 51,
    title: "Merge Intervals",
    topic: "Interval",
    videoUrl: "https://www.youtube.com/watch?v=n3F2v9f8OfY",
    companies: [
      { name: "Facebook", count: 87 },
      { name: "Amazon", count: 57 },
      { name: "Google", count: 31 },
      { name: "Apple", count: 22 },
      { name: "Microsoft", count: 17 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/merge-intervals/"
  },
  {
    id: 52,
    title: "Non-overlapping Intervals",
    topic: "Interval",
    videoUrl: "https://www.youtube.com/watch?v=y8nBFmPsAF8",
    companies: [
      { name: "Facebook", count: 6 },
      { name: "Amazon", count: 5 },
      { name: "Microsoft", count: 3 },
      { name: "Apple", count: 5 },
      { name: "Google", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/non-overlapping-intervals/"
  },
  {
    id: 53,
    title: "Remove Interval",
    topic: "Interval",
    videoUrl: "https://www.youtube.com/watch?v=YrB_zKEHgmQ",
    companies: [
      { name: "Google", count: 5 },
      { name: "Amazon", count: 3 },
      { name: "Microsoft", count: 1 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/remove-interval/"
  },
  {
    id: 54,
    title: "Meeting Rooms",
    topic: "Interval",
    videoUrl: "https://www.youtube.com/watch?v=5nqLIwo0oC0",
    companies: [
      { name: "Google", count: 3 },
      { name: "Amazon", count: 2 },
      { name: "Microsoft", count: 6 },
      { name: "Facebook", count: 2 },
      { name: "Bloomberg", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/meeting-rooms/"
  },
  {
    id: 55,
    title: "Meeting Rooms II",
    topic: "Interval",
    videoUrl: "https://www.youtube.com/watch?v=sQkgNfoPrDw",
    companies: [
      { name: "Amazon", count: 58 },
      { name: "Google", count: 22 },
      { name: "Facebook", count: 20 },
      { name: "Bloomberg", count: 19 },
      { name: "Microsoft", count: 18 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/meeting-rooms-ii/"
  },
  {
    id: 56,
    title: "Add Two Numbers",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=MYtp__JpTns",
    companies: [
      { name: "Amazon", count: 36 },
      { name: "Apple", count: 17 },
      { name: "Microsoft", count: 11 },
      { name: "Facebook", count: 11 },
      { name: "Google", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/add-two-numbers/"
  },
  {
    id: 57,
    title: "Reverse a Linked List",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=FHhItaCZ2pE",
    companies: [
      { name: "Amazon", count: 15 },
      { name: "Apple", count: 8 },
      { name: "Microsoft", count: 7 },
      { name: "Google", count: 4 },
      { name: "Facebook", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/reverse-linked-list/"
  },
  {
    id: 58,
    title: "Detect Cycle in a Linked List",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=k-gTqlOBT1g",
    companies: [
      { name: "Amazon", count: 9 },
      { name: "Spotify", count: 4 },
      { name: "Apple", count: 2 },
      { name: "Microsoft", count: 2 },
      { name: "Google", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/linked-list-cycle/"
  },
  {
    id: 59,
    title: "Merge Two Sorted Lists",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=Bwymxn-n6XA",
    companies: [
      { name: "Amazon", count: 21 },
      { name: "Microsoft", count: 13 },
      { name: "Facebook", count: 12 },
      { name: "Apple", count: 4 },
      { name: "Bloomberg", count: 4 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/merge-two-sorted-lists/"
  },
  {
    id: 60,
    title: "Merge K Sorted Lists",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=SlKgDtpJnxg",
    companies: [
      { name: "Amazon", count: 54 },
      { name: "Facebook", count: 42 },
      { name: "Microsoft", count: 17 },
      { name: "Apple", count: 10 },
      { name: "Google", count: 8 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/merge-k-sorted-lists/"
  },
  {
    id: 61,
    title: "Remove Nth Node From End Of List",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=hZtAW3cp8vQ",
    companies: [
      { name: "Facebook", count: 18 },
      { name: "Amazon", count: 9 },
      { name: "Google", count: 4 },
      { name: "Microsoft", count: 4 },
      { name: "Apple", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/"
  },
  {
    id: 62,
    title: "Reorder List",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=lBdS4AV1EGw",
    companies: [
      { name: "Amazon", count: 9 },
      { name: "Microsoft", count: 8 },
      { name: "Facebook", count: 3 },
      { name: "Google", count: 3 },
      { name: "Uber", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/reorder-list/"
  },
  {
    id: 63,
    title: "Middle of the Linked-List",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=s7cHxJBuhjg",
    companies: [
      { name: "Apple", count: 4 },
      { name: "Amazon", count: 3 },
      { name: "Facebook", count: 2 },
      { name: "Google", count: 2 },
      { name: "Microsoft", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/middle-of-the-linked-list/"
  },
  {
    id: 64,
    title: "Flatten Binary Tree to Linked List",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=3IrFrQ2JSfg",
    companies: [
      { name: "Amazon", count: 9 },
      { name: "Microsoft", count: 5 },
      { name: "Facebook", count: 3 },
      { name: "Apple", count: 2 },
      { name: "Google", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/"
  },
  {
    id: 65,
    title: "Reverse Nodes in k-Group",
    topic: "Linked List",
    videoUrl: "https://www.youtube.com/watch?v=P9_K8M4nnf0",
    companies: [
      { name: "Microsoft", count: 15 },
      { name: "Amazon", count: 13 },
      { name: "Google", count: 3 },
      { name: "Apple", count: 3 },
      { name: "Facebook", count: 2 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/reverse-nodes-in-k-group/"
  },
  {
    id: 66,
    title: "Set Matrix Zeroes",
    topic: "Matrix",
    videoUrl: "https://www.youtube.com/watch?v=JwQvyZcwcP4",
    companies: [
      { name: "Microsoft", count: 8 },
      { name: "Amazon", count: 5 },
      { name: "Bloomberg", count: 4 },
      { name: "Facebook", count: 4 },
      { name: "Apple", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/set-matrix-zeroes/"
  },
  {
    id: 67,
    title: "Spiral Matrix",
    topic: "Matrix",
    videoUrl: "https://www.youtube.com/watch?v=xUpnTpzMqfI",
    companies: [
      { name: "Microsoft", count: 20 },
      { name: "Amazon", count: 10 },
      { name: "Apple", count: 8 },
      { name: "Facebook", count: 8 },
      { name: "Google", count: 7 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/spiral-matrix/"
  },
  {
    id: 68,
    title: "Rotate Image",
    topic: "Matrix",
    videoUrl: "https://www.youtube.com/watch?v=dF1E3G9wBCw",
    companies: [
      { name: "Cisco", count: 18 },
      { name: "Apple", count: 11 },
      { name: "Facebook", count: 10 },
      { name: "Microsoft", count: 9 },
      { name: "Amazon", count: 9 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/rotate-image/"
  },
  {
    id: 69,
    title: "Longest Increasing Path in a Matrix",
    topic: "Matrix",
    videoUrl: "https://www.youtube.com/watch?v=gvwTGXP-reQ",
    companies: [
      { name: "Google", count: 26 },
      { name: "Amazon", count: 6 },
      { name: "DoorDash", count: 5 },
      { name: "Facebook", count: 3 },
      { name: "TikTok", count: 3 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/"
  },
  {
    id: 70,
    title: "Word Search",
    topic: "Matrix",
    videoUrl: "https://www.youtube.com/watch?v=5VRCAx2DVas",
    companies: [
      { name: "Amazon", count: 38 },
      { name: "Microsoft", count: 19 },
      { name: "Twitter", count: 17 },
      { name: "Uber", count: 16 },
      { name: "Facebook", count: 10 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/word-search/"
  },
  {
    id: 71,
    title: "Valid Sudoku",
    topic: "Matrix",
    videoUrl: "https://www.youtube.com/watch?v=q2fl7lUkc8o",
    companies: [
      { name: "Amazon", count: 24 },
      { name: "Apple", count: 15 },
      { name: "Uber", count: 7 },
      { name: "Microsoft", count: 4 },
      { name: "Google", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/valid-sudoku/"
  },
  {
    id: 72,
    title: "Game of Life",
    topic: "Matrix",
    videoUrl: "https://www.youtube.com/watch?v=1FQNMDPZXRc",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Bloomberg", count: 5 },
      { name: "Google", count: 3 },
      { name: "Microsoft", count: 2 },
      { name: "DoorDash", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/game-of-life/"
  },
  {
    id: 73,
    title: "LRU Cache",
    topic: "Design",
    videoUrl: "https://www.youtube.com/watch?v=VPq5dlxaeP8",
    companies: [
      { name: "Amazon", count: 102 },
      { name: "Microsoft", count: 36 },
      { name: "Facebook", count: 29 },
      { name: "Apple", count: 29 },
      { name: "Google", count: 11 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/lru-cache/"
  },
  {
    id: 74,
    title: "Insert Delete GetRandom O(1)",
    topic: "Design",
    videoUrl: "https://www.youtube.com/watch?v=cRPoqZOlDkg",
    companies: [
      { name: "Bloomberg", count: 35 },
      { name: "LinkedIn", count: 17 },
      { name: "Facebook", count: 12 },
      { name: "Microsoft", count: 11 },
      { name: "Uber", count: 7 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/insert-delete-getrandom-o1/"
  },
  {
    id: 75,
    title: "Logger Rate Limiter",
    topic: "Design",
    videoUrl: "https://www.youtube.com/watch?v=gYNSX9yVuhQ",
    companies: [
      { name: "Google", count: 48 },
      { name: "Microsoft", count: 5 },
      { name: "Amazon", count: 3 },
      { name: "Apple", count: 3 },
      { name: "Netflix", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/logger-rate-limiter/"
  },
  {
    id: 76,
    title: "Design Tic-Tac-Toe",
    topic: "Design",
    videoUrl: "https://www.youtube.com/watch?v=eaBYb0uSfBM",
    companies: [
      { name: "Amazon", count: 14 },
      { name: "Facebook", count: 6 },
      { name: "Microsoft", count: 5 },
      { name: "Apple", count: 2 },
      { name: "Google", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/design-tic-tac-toe/"
  },
  {
    id: 77,
    title: "Moving Average from Data Stream",
    topic: "Design",
    videoUrl: "https://www.youtube.com/watch?v=WTuA4qNZky4",
    companies: [
      { name: "Facebook", count: 23 },
      { name: "Spotify", count: 21 },
      { name: "Google", count: 4 },
      { name: "Apple", count: 3 },
      { name: "Amazon", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/moving-average-from-data-stream/"
  },
  {
    id: 78,
    title: "Merge Sorted Array",
    topic: "Sorting",
    videoUrl: "https://www.youtube.com/watch?v=05mXJB5SLA8",
    companies: [
      { name: "Facebook", count: 44 },
      { name: "Microsoft", count: 13 },
      { name: "Amazon", count: 9 },
      { name: "Apple", count: 6 },
      { name: "LinkedIn", count: 4 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/merge-sorted-array/"
  },
  {
    id: 79,
    title: "Largest Number",
    topic: "Sorting",
    videoUrl: "https://www.youtube.com/watch?v=q6tyGuVVbfE",
    companies: [
      { name: "Amazon", count: 6 },
      { name: "Microsoft", count: 3 },
      { name: "Apple", count: 3 },
      { name: "Bloomberg", count: 2 },
      { name: "Facebook", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/largest-number/"
  },
  {
    id: 80,
    title: "Sort List",
    topic: "Sorting",
    videoUrl: "https://www.youtube.com/watch?v=7halZ77R55o",
    companies: [
      { name: "Apple", count: 6 },
      { name: "Microsoft", count: 5 },
      { name: "Amazon", count: 2 },
      { name: "Facebook", count: 7 },
      { name: "TikTok", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/sort-list/"
  },
  {
    id: 81,
    title: "Sort Colors",
    topic: "Sorting",
    videoUrl: "https://www.youtube.com/watch?v=HO-qzdL_x8U",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Microsoft", count: 7 },
      { name: "Apple", count: 7 },
      { name: "Facebook", count: 3 },
      { name: "Google", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/sort-colors/"
  },
  {
    id: 82,
    title: "Majority Element",
    topic: "Sorting",
    videoUrl: "https://www.youtube.com/watch?v=UoTI6zBIBMo",
    companies: [
      { name: "Amazon", count: 9 },
      { name: "Google", count: 4 },
      { name: "Apple", count: 4 },
      { name: "Microsoft", count: 2 },
      { name: "Bloomberg", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/majority-element/"
  },
  {
    id: 83,
    title: "Longest Substring Without Repeating Characters",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=RMQ-gRQAY0o",
    companies: [
      { name: "Amazon", count: 58 },
      { name: "Microsoft", count: 30 },
      { name: "Bloomberg", count: 22 },
      { name: "Facebook", count: 20 },
      { name: "Google", count: 19 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-substring-without-repeating-characters/"
  },
  {
    id: 84,
    title: "Longest Repeating Character Replacement",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=FYyWsqFjkZk",
    companies: [
      { name: "Google", count: 9 },
      { name: "Uber", count: 7 },
      { name: "Amazon", count: 5 },
      { name: "Adobe", count: 2 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-repeating-character-replacement/"
  },
  {
    id: 85,
    title: "Fizz Buzz",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=E3eO7jTFElU",
    companies: [
      { name: "Google", count: 5 },
      { name: "Amazon", count: 4 },
      { name: "Facebook", count: 3 },
      { name: "Apple", count: 2 },
      { name: "TikTok", count: 6 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/fizz-buzz/"
  },
  {
    id: 86,
    title: "Longest Common Prefix",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=PWoIZxcamsQ",
    companies: [
      { name: "Amazon", count: 20 },
      { name: "Facebook", count: 15 },
      { name: "Apple", count: 15 },
      { name: "Google", count: 10 },
      { name: "Microsoft", count: 7 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/longest-common-prefix/"
  },
  {
    id: 87,
    title: "Minimum Window Substring",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=tMx5JZSBWIE",
    companies: [
      { name: "Facebook", count: 18 },
      { name: "Amazon", count: 16 },
      { name: "LinkedIn", count: 9 },
      { name: "Lyft", count: 9 },
      { name: "Microsoft", count: 8 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/minimum-window-substring/"
  },
  {
    id: 88,
    title: "Valid Anagram",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=qyQni3rz-ko",
    companies: [
      { name: "Amazon", count: 13 },
      { name: "Bloomberg", count: 10 },
      { name: "Spotify", count: 9 },
      { name: "Facebook", count: 6 },
      { name: "Apple", count: 6 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/valid-anagram/"
  },
  {
    id: 89,
    title: "Group Anagrams",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=dEMcIpBOHpg",
    companies: [
      { name: "Amazon", count: 56 },
      { name: "Microsoft", count: 27 },
      { name: "Facebook", count: 17 },
      { name: "Apple", count: 14 },
      { name: "Google", count: 7 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/group-anagrams/"
  },
  {
    id: 90,
    title: "Valid Parentheses",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=D4l9TK0tWcI",
    companies: [
      { name: "Amazon", count: 52 },
      { name: "LinkedIn", count: 33 },
      { name: "Facebook", count: 23 },
      { name: "Microsoft", count: 21 },
      { name: "Bloomberg", count: 17 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/valid-parentheses/"
  },
  {
    id: 91,
    title: "Valid Palindrome",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=MFPmKyThyHk",
    companies: [
      { name: "Facebook", count: 74 },
      { name: "Amazon", count: 10 },
      { name: "Microsoft", count: 9 },
      { name: "Apple", count: 6 },
      { name: "Bloomberg", count: 4 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/valid-palindrome/"
  },
  {
    id: 92,
    title: "Longest Palindromic Substring",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=92KOT17h8zw",
    companies: [
      { name: "Amazon", count: 40 },
      { name: "Microsoft", count: 19 },
      { name: "Google", count: 15 },
      { name: "Adobe", count: 10 },
      { name: "Apple", count: 10 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/longest-palindromic-substring/"
  },
  {
    id: 93,
    title: "Letter Combinations of a Phone Number",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=dmYiOfy8a-k",
    companies: [
      { name: "Amazon", count: 38 },
      { name: "Microsoft", count: 27 },
      { name: "Facebook", count: 10 },
      { name: "Apple", count: 9 },
      { name: "Google", count: 8 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/"
  },
  {
    id: 94,
    title: "Palindromic Substrings",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=WfkVe8egZbU",
    companies: [
      { name: "Facebook", count: 14 },
      { name: "Amazon", count: 4 },
      { name: "Google", count: 3 },
      { name: "Apple", count: 3 },
      { name: "Twitter", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/palindromic-substrings/"
  },
  {
    id: 95,
    title: "Encode and Decode Strings (Leetcode Premium)",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=P5LQbpI4p_I",
    companies: [
      { name: "Facebook", count: 2 },
      { name: "LinkedIn", count: 2 },
      { name: "Square", count: 2 },
      { name: "Uber", count: 2 },
      { name: "Google", count: 7 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/encode-and-decode-strings/"
  },
  {
    id: 96,
    title: "Palindrome Linked List",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=uGGAJxeXa4U",
    companies: [
      { name: "Amazon", count: 16 },
      { name: "Facebook", count: 7 },
      { name: "Microsoft", count: 7 },
      { name: "Apple", count: 7 },
      { name: "Google", count: 5 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/palindrome-linked-list/"
  },
  {
    id: 97,
    title: "Text Justification",
    topic: "String",
    videoUrl: "https://www.youtube.com/watch?v=Pf_1Ox9ud_w",
    companies: [
      { name: "Google", count: 23 },
      { name: "LinkedIn", count: 17 },
      { name: "Uber", count: 9 },
      { name: "Facebook", count: 4 },
      { name: "Microsoft", count: 3 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/text-justification/"
  },
  {
    id: 98,
    title: "Min Stack",
    topic: "Stack",
    videoUrl: "https://www.youtube.com/watch?v=To2iap-ac3g",
    companies: [
      { name: "Amazon", count: 17 },
      { name: "Microsoft", count: 11 },
      { name: "Bloomberg", count: 5 },
      { name: "Facebook", count: 3 },
      { name: "Apple", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/min-stack/"
  },
  {
    id: 99,
    title: "Largest Rectangle in Histogram",
    topic: "Stack",
    videoUrl: "https://www.youtube.com/watch?v=IasMlShanvc",
    companies: [
      { name: "Amazon", count: 15 },
      { name: "Microsoft", count: 4 },
      { name: "Facebook", count: 3 },
      { name: "Bloomberg", count: 3 },
      { name: "Apple", count: 2 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/largest-rectangle-in-histogram/"
  },
  {
    id: 100,
    title: "Minimum Remove to Make Valid Parentheses",
    topic: "Stack",
    videoUrl: "https://www.youtube.com/watch?v=h9skhJ_UZQo",
    companies: [
      { name: "Facebook", count: 142 },
      { name: "Amazon", count: 7 },
      { name: "Bloomberg", count: 5 },
      { name: "Google", count: 3 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/"
  },
  {
    id: 101,
    title: "Longest Valid Parentheses",
    topic: "Stack",
    videoUrl: "https://www.youtube.com/watch?v=GrSL3c8G6k8",
    companies: [
      { name: "Amazon", count: 11 },
      { name: "Microsoft", count: 4 },
      { name: "Google", count: 2 },
      { name: "Facebook", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/longest-valid-parentheses/"
  },
  {
    id: 102,
    title: "Max Stack",
    topic: "Stack",
    videoUrl: "https://www.youtube.com/watch?v=SyDmmNQFW_I",
    companies: [
      { name: "LinkedIn", count: 34 },
      { name: "Bloomberg", count: 4 },
      { name: "Lyft", count: 3 },
      { name: "Amazon", count: 3 },
      { name: "Microsoft", count: 7 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/max-stack/"
  },
  {
    id: 103,
    title: "Maximum Depth of Binary Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=yi7ym5R5aYI",
    companies: [
      { name: "LinkedIn", count: 8 },
      { name: "Amazon", count: 5 },
      { name: "Google", count: 5 },
      { name: "Spotify", count: 4 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/maximum-depth-of-binary-tree/"
  },
  {
    id: 104,
    title: "Same Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=yi7ym5R5aYI",
    companies: [
      { name: "LinkedIn", count: 8 },
      { name: "Amazon", count: 4 },
      { name: "Google", count: 2 },
      { name: "Bloomberg", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/same-tree/"
  },
  {
    id: 105,
    title: "Symmetric Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=NeSeH2ECZUw",
    companies: [
      { name: "Amazon", count: 9 },
      { name: "LinkedIn", count: 5 },
      { name: "Google", count: 5 },
      { name: "Facebook", count: 4 },
      { name: "Apple", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/symmetric-tree/"
  },
  {
    id: 106,
    title: "Invert/Flip Binary Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=yb2Y9h2YWio",
    companies: [
      { name: "Amazon", count: 5 },
      { name: "Facebook", count: 5 },
      { name: "Google", count: 3 },
      { name: "Microsoft", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/invert-binary-tree/"
  },
  {
    id: 107,
    title: "Binary Tree Maximum Path Sum",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=6wv9yMSenvQ",
    companies: [
      { name: "Amazon", count: 20 },
      { name: "DoorDash", count: 18 },
      { name: "Microsoft", count: 12 },
      { name: "Facebook", count: 9 },
      { name: "Google", count: 6 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-maximum-path-sum/"
  },
  {
    id: 108,
    title: "Binary Tree Level Order Traversal",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=tBJ1a5ljFCQ",
    companies: [
      { name: "Amazon", count: 11 },
      { name: "LinkedIn", count: 11 },
      { name: "Microsoft", count: 9 },
      { name: "Facebook", count: 5 },
      { name: "Google", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-level-order-traversal/"
  },
  {
    id: 109,
    title: "Serialize and Deserialize Binary Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=vqbpTOU-LS4",
    companies: [
      { name: "Amazon", count: 26 },
      { name: "Microsoft", count: 16 },
      { name: "LinkedIn", count: 15 },
      { name: "Uber", count: 6 },
      { name: "Google", count: 4 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/"
  },
  {
    id: 110,
    title: "Subtree of Another Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=YOW_-ptARNE",
    companies: [
      { name: "Amazon", count: 7 },
      { name: "Microsoft", count: 2 },
      { name: "Google", count: 2 },
      { name: "Facebook", count: 9 },
      { name: "Apple", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/subtree-of-another-tree/"
  },
  {
    id: 111,
    title: "Find Leaves of Binary Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=VZCWLZ5PvKM",
    companies: [
      { name: "Google", count: 52 },
      { name: "LinkedIn", count: 15 },
      { name: "Amazon", count: 8 },
      { name: "Microsoft", count: 4 },
      { name: "Facebook", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/find-leaves-of-binary-tree/"
  },
  {
    id: 112,
    title: "Construct Binary Tree from Preorder and Inorder Traversal",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=YYl2Tp-Wqcw",
    companies: [
      { name: "Microsoft", count: 6 },
      { name: "Amazon", count: 3 },
      { name: "Bloomberg", count: 2 },
      { name: "Google", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/"
  },
  {
    id: 113,
    title: "Validate Binary Search Tree",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=QaCMLopSwWI",
    companies: [
      { name: "Amazon", count: 25 },
      { name: "Microsoft", count: 12 },
      { name: "Bloomberg", count: 12 },
      { name: "Facebook", count: 5 },
      { name: "Uber", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/validate-binary-search-tree/"
  },
  {
    id: 114,
    title: "Kth Smallest Element in a BST",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=tAUB05a6ys4",
    companies: [
      { name: "Uber", count: 17 },
      { name: "Amazon", count: 8 },
      { name: "Microsoft", count: 3 },
      { name: "Facebook", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/"
  },
  {
    id: 115,
    title: "Lowest Common Ancestor of BST",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=1HUmPsyFb9U",
    companies: [
      { name: "LinkedIn", count: 12 },
      { name: "Facebook", count: 5 },
      { name: "Amazon", count: 3 },
      { name: "Apple", count: 3 },
      { name: "Google", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"
  },
  {
    id: 116,
    title: "Binary Tree Zigzag Level Order Traversal",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=Oy3g4SEKNw0",
    companies: [
      { name: "Facebook", count: 8 },
      { name: "Bloomberg", count: 8 },
      { name: "Amazon", count: 3 },
      { name: "Microsoft", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/"
  },
  {
    id: 117,
    title: "Implement Trie (Prefix Tree)",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=nLTqtBLhPbQ",
    companies: [
      { name: "Amazon", count: 13 },
      { name: "Google", count: 8 },
      { name: "Twitter", count: 7 },
      { name: "Microsoft", count: 5 },
      { name: "Snapchat", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/implement-trie-prefix-tree/"
  },
  {
    id: 118,
    title: "Add and Search Word",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=Z7Kr2b4d9fE",
    companies: [
      { name: "Amazon", count: 9 },
      { name: "Google", count: 5 },
      { name: "Microsoft", count: 4 },
      { name: "Apple", count: 2 },
      { name: "Facebook", count: 8 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/design-add-and-search-words-data-structure/"
  },
  {
    id: 119,
    title: "Word Search II",
    topic: "Tree",
    videoUrl: "https://www.youtube.com/watch?v=8K2Sh9ingJA",
    companies: [
      { name: "Amazon", count: 28 },
      { name: "Uber", count: 28 },
      { name: "Cisco", count: 12 },
      { name: "Microsoft", count: 9 },
      { name: "Google", count: 6 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/word-search-ii/"
  },
  {
    id: 120,
    title: "High Five",
    topic: "Heap",
    videoUrl: "https://www.youtube.com/watch?v=z4c5QzarJxI",
    companies: [
      { name: "Goldman Sachs", count: 17 },
      { name: "Amazon", count: 5 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/high-five/"
  },
  {
    id: 121,
    title: "Top K Frequent Elements",
    topic: "Heap",
    videoUrl: "https://www.youtube.com/watch?v=QubWUx59QCk",
    companies: [
      { name: "Facebook", count: 73 },
      { name: "Amazon", count: 30 },
      { name: "Microsoft", count: 8 },
      { name: "Google", count: 7 },
      { name: "Uber", count: 7 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/top-k-frequent-elements/"
  },
  {
    id: 122,
    title: "Kth Largest Element in an Array",
    topic: "Heap",
    videoUrl: "https://www.youtube.com/watch?v=kmUL7CAOSwc",
    companies: [
      { name: "Facebook", count: 64 },
      { name: "Amazon", count: 19 },
      { name: "LinkedIn", count: 14 },
      { name: "Microsoft", count: 9 },
      { name: "Google", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-an-array/"
  },
  {
    id: 123,
    title: "Sliding Window Maximum",
    topic: "Heap",
    videoUrl: "https://www.youtube.com/watch?v=GIYk1wit12k",
    companies: [
      { name: "Amazon", count: 34 },
      { name: "Google", count: 13 },
      { name: "Apple", count: 7 },
      { name: "Facebook", count: 5 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/sliding-window-maximum/"
  },
  {
    id: 124,
    title: "Find Median from Data Stream",
    topic: "Heap",
    videoUrl: "https://www.youtube.com/watch?v=IKpM6Q8wTIY",
    companies: [
      { name: "Amazon", count: 26 },
      { name: "Microsoft", count: 14 },
      { name: "Facebook", count: 6 },
      { name: "Apple", count: 5 },
      { name: "Google", count: 4 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/find-median-from-data-stream/"
  },
  {
    id: 125,
    title: "Employee Free Time",
    topic: "Heap",
    videoUrl: "https://www.youtube.com/watch?v=99l7goR4y0U",
    companies: [
      { name: "Google", count: 10 },
      { name: "Uber", count: 4 },
      { name: "Apple", count: 3 },
      { name: "Microsoft", count: 2 },
      { name: "Amazon", count: 3 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/employee-free-time/"
  },
  {
    id: 126,
    title: "Sum of Two Integers",
    topic: "Binary-Bit Manipulation",
    videoUrl: "https://www.youtube.com/watch?v=oQqe3N2aSd4",
    companies: [
      { name: "Adobe", count: 2 },
      { name: "Facebook", count: 3 },
      { name: "Amazon", count: 3 },
      { name: "TCS", count: 3 },
      { name: "Microsoft", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/sum-of-two-integers/"
  },
  {
    id: 127,
    title: "Number of 1 Bits",
    topic: "Binary-Bit Manipulation",
    videoUrl: "https://www.youtube.com/watch?v=xx9vN3n0_SA",
    companies: [
      { name: "Box", count: 11 },
      { name: "Amazon", count: 7 },
      { name: "Facebook", count: 5 },
      { name: "Qualcomm", count: 4 },
      { name: "Cisco", count: 4 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/number-of-1-bits/"
  },
  {
    id: 128,
    title: "Counting Bits",
    topic: "Binary-Bit Manipulation",
    videoUrl: "https://www.youtube.com/watch?v=f9vCuICgRpU",
    companies: [
      { name: "Bloomberg", count: 3 },
      { name: "Microsoft", count: 3 },
      { name: "Google", count: 2 },
      { name: "Amazon", count: 2 },
      { name: "Apple", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/counting-bits/"
  },
  {
    id: 129,
    title: "Missing Number",
    topic: "Binary-Bit Manipulation",
    videoUrl: "https://www.youtube.com/watch?v=-pLW7935dlc",
    companies: [
      { name: "Microsoft", count: 13 },
      { name: "Amazon", count: 12 },
      { name: "Apple", count: 4 },
      { name: "Adobe", count: 3 },
      { name: "Facebook", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/missing-number/"
  },
  {
    id: 130,
    title: "Reverse Bits",
    topic: "Binary-Bit Manipulation",
    videoUrl: "https://www.youtube.com/watch?v=-7bpRBMPXh8",
    companies: [
      { name: "Apple", count: 3 },
      { name: "Facebook", count: 3 },
      { name: "Microsoft", count: 2 },
      { name: "Qualcomm", count: 2 },
      { name: "Amazon", count: 3 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/reverse-bits/"
  },
  {
    id: 131,
    title: "Lowest Common Ancestor of a Binary Search Tree",
    topic: "Trees",
    videoUrl: "https://www.youtube.com/watch?v=1HUmPsyFb9U",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Facebook", count: 8 },
      { name: "Microsoft", count: 6 },
      { name: "Google", count: 4 },
      { name: "LinkedIn", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/"
  },
  {
    id: 132,
    title: "Binary Tree Right Side View",
    topic: "Trees",
    videoUrl: "https://www.youtube.com/watch?v=4lMY-g0Afg8",
    companies: [
      { name: "Facebook", count: 45 },
      { name: "Amazon", count: 12 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 5 },
      { name: "Uber", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/binary-tree-right-side-view/"
  },
  {
    id: 133,
    title: "Count Good Nodes In Binary Tree",
    topic: "Trees",
    videoUrl: "https://www.youtube.com/watch?v=AiCPoU8q2sU",
    companies: [
      { name: "Microsoft", count: 15 },
      { name: "Amazon", count: 8 },
      { name: "Google", count: 4 },
      { name: "Facebook", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/"
  },
  {
    id: 134,
    title: "Implement Trie (Prefix Tree)",
    topic: "Tries",
    videoUrl: "https://www.youtube.com/watch?v=nLTqtBLhPbQ",
    companies: [
      { name: "Amazon", count: 18 },
      { name: "Google", count: 12 },
      { name: "Microsoft", count: 8 },
      { name: "Facebook", count: 6 },
      { name: "Apple", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/implement-trie-prefix-tree/"
  },
  {
    id: 135,
    title: "Design Add And Search Words Data Structure",
    topic: "Tries",
    videoUrl: "https://www.youtube.com/watch?v=Z7Kr2b4d9fE",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Facebook", count: 8 },
      { name: "Google", count: 6 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/design-add-and-search-words-data-structure/"
  },
  {
    id: 136,
    title: "Kth Largest Element in a Stream",
    topic: "Heap / Priority Queue",
    videoUrl: "https://www.youtube.com/watch?v=i7Mt70QERw4",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Facebook", count: 5 },
      { name: "Google", count: 4 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/kth-largest-element-in-a-stream/"
  },
  {
    id: 137,
    title: "Last Stone Weight",
    topic: "Heap / Priority Queue",
    videoUrl: "https://www.youtube.com/watch?v=xq4RoS0vVfM",
    companies: [
      { name: "Amazon", count: 8 },
      { name: "Google", count: 3 },
      { name: "Microsoft", count: 2 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/last-stone-weight/"
  },
  {
    id: 138,
    title: "K Closest Points to Origin",
    topic: "Heap / Priority Queue",
    videoUrl: "https://www.youtube.com/watch?v=RLyF_-4Izg0",
    companies: [
      { name: "Amazon", count: 42 },
      { name: "Facebook", count: 18 },
      { name: "Google", count: 12 },
      { name: "Microsoft", count: 8 },
      { name: "Asana", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/k-closest-points-to-origin/"
  },
  {
    id: 139,
    title: "Task Scheduler",
    topic: "Heap / Priority Queue",
    videoUrl: "https://www.youtube.com/watch?v=IcjlqToRGWI",
    companies: [
      { name: "Facebook", count: 25 },
      { name: "Amazon", count: 12 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/task-scheduler/"
  },
  {
    id: 140,
    title: "Design Twitter",
    topic: "Heap / Priority Queue",
    videoUrl: "https://www.youtube.com/watch?v=esZ4vvjwW6E",
    companies: [
      { name: "Twitter", count: 15 },
      { name: "Amazon", count: 8 },
      { name: "Google", count: 4 },
      { name: "Facebook", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/design-twitter/"
  },
  {
    id: 141,
    title: "Subsets",
    topic: "Backtracking",
    videoUrl: "https://www.youtube.com/watch?v=OQKWzRJYtwg",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Facebook", count: 8 },
      { name: "Google", count: 6 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/subsets/"
  },
  {
    id: 142,
    title: "Permutations",
    topic: "Backtracking",
    videoUrl: "https://www.youtube.com/watch?v=_tgwDDWuU-Q",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Facebook", count: 7 },
      { name: "Google", count: 5 },
      { name: "Microsoft", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/permutations/"
  },
  {
    id: 143,
    title: "Subsets II",
    topic: "Backtracking",
    videoUrl: "https://www.youtube.com/watch?v=GPigeECXWZE",
    companies: [
      { name: "Amazon", count: 6 },
      { name: "Facebook", count: 4 },
      { name: "Google", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/subsets-ii/"
  },
  {
    id: 144,
    title: "Combination Sum II",
    topic: "Backtracking",
    videoUrl: "https://www.youtube.com/watch?v=I6f8Za0vRxE",
    companies: [
      { name: "Amazon", count: 8 },
      { name: "Facebook", count: 5 },
      { name: "Google", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/combination-sum-ii/"
  },
  {
    id: 145,
    title: "Palindrome Partitioning",
    topic: "Backtracking",
    videoUrl: "https://www.youtube.com/watch?v=NWe3W2bMVAU",
    companies: [
      { name: "Amazon", count: 6 },
      { name: "Facebook", count: 4 },
      { name: "Google", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/palindrome-partitioning/"
  },
  {
    id: 146,
    title: "N-Queens",
    topic: "Backtracking",
    videoUrl: "https://www.youtube.com/watch?v=MOrMPEq6P5w",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Facebook", count: 8 },
      { name: "Google", count: 6 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/n-queens/"
  },
  {
    id: 147,
    title: "Max Area of Island",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=Dy-M-Suk8nk",
    companies: [
      { name: "Amazon", count: 15 },
      { name: "Facebook", count: 10 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/max-area-of-island/"
  },
  {
    id: 148,
    title: "Pacific Atlantic Water Flow",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=fTohawuMcvY",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Facebook", count: 8 },
      { name: "Google", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/pacific-atlantic-water-flow/"
  },
  {
    id: 149,
    title: "Surrounded Regions",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=yaBaE4fo6wA",
    companies: [
      { name: "Amazon", count: 8 },
      { name: "Facebook", count: 6 },
      { name: "Google", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/surrounded-regions/"
  },
  {
    id: 150,
    title: "Rotting Oranges",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=1BlwbFfgk-E",
    companies: [
      { name: "Amazon", count: 25 },
      { name: "Facebook", count: 12 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/rotting-oranges/"
  },
  {
    id: 151,
    title: "Walls and Gates",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=wYv60DTtsto",
    companies: [
      { name: "Google", count: 12 },
      { name: "Facebook", count: 8 },
      { name: "Amazon", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/walls-and-gates/"
  },
  {
    id: 152,
    title: "Course Schedule",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=ge9WKEsVue0",
    companies: [
      { name: "Amazon", count: 22 },
      { name: "Google", count: 15 },
      { name: "Facebook", count: 10 },
      { name: "Microsoft", count: 8 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/course-schedule/"
  },
  {
    id: 153,
    title: "Course Schedule II",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=_RWV4hZdmdk",
    companies: [
      { name: "Amazon", count: 18 },
      { name: "Google", count: 12 },
      { name: "Facebook", count: 8 },
      { name: "Microsoft", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/course-schedule-ii/"
  },
  {
    id: 154,
    title: "Redundant Connection",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=ctMC5TPuVnM",
    companies: [
      { name: "Google", count: 10 },
      { name: "Amazon", count: 6 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/redundant-connection/"
  },
  {
    id: 155,
    title: "Number of Connected Components in an Undirected Graph",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=o8z2tHYrg_o",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Google", count: 8 },
      { name: "Facebook", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/"
  },
  {
    id: 156,
    title: "Graph Valid Tree",
    topic: "Graphs",
    videoUrl: "https://www.youtube.com/watch?v=WU3-vo0MJW0",
    companies: [
      { name: "Google", count: 15 },
      { name: "Facebook", count: 10 },
      { name: "Amazon", count: 8 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/graph-valid-tree/"
  },
  {
    id: 157,
    title: "Reconstruct Itinerary",
    topic: "Advanced Graphs",
    videoUrl: "https://www.youtube.com/watch?v=1_bfI1mi6mA",
    companies: [
      { name: "Google", count: 12 },
      { name: "Uber", count: 5 },
      { name: "Facebook", count: 4 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/reconstruct-itinerary/"
  },
  {
    id: 158,
    title: "Min Cost to Connect All Points",
    topic: "Advanced Graphs",
    videoUrl: "https://www.youtube.com/watch?v=mvwrT2A4p60",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/min-cost-to-connect-all-points/"
  },
  {
    id: 159,
    title: "Network Delay Time",
    topic: "Advanced Graphs",
    videoUrl: "https://www.youtube.com/watch?v=QKRRjz4KMuE",
    companies: [
      { name: "Google", count: 15 },
      { name: "Amazon", count: 10 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/network-delay-time/"
  },
  {
    id: 160,
    title: "Swim in Rising Water",
    topic: "Advanced Graphs",
    videoUrl: "https://www.youtube.com/watch?v=WYHvHkh9kHQ",
    companies: [
      { name: "Google", count: 10 },
      { name: "Amazon", count: 5 },
      { name: "Facebook", count: 3 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/swim-in-rising-water/"
  },
  {
    id: 161,
    title: "Cheapest Flights Within K Stops",
    topic: "Advanced Graphs",
    videoUrl: "https://www.youtube.com/watch?v=AVsymWOY6fc",
    companies: [
      { name: "Amazon", count: 15 },
      { name: "Google", count: 10 },
      { name: "Facebook", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/cheapest-flights-within-k-stops/"
  },
  {
    id: 162,
    title: "Min Cost Climbing Stairs",
    topic: "1-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=A3LYMRqAQeU",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/min-cost-climbing-stairs/"
  },
  {
    id: 163,
    title: "Best Time to Buy And Sell Stock With Cooldown",
    topic: "2-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=PH5jUN1cNHo",
    companies: [
      { name: "Amazon", count: 8 },
      { name: "Google", count: 5 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/"
  },
  {
    id: 164,
    title: "Coin Change II",
    topic: "2-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=khIBdTrRggk",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/coin-change-ii/"
  },
  {
    id: 165,
    title: "Target Sum",
    topic: "2-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=9QqOX57nMAY",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Google", count: 6 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/target-sum/"
  },
  {
    id: 166,
    title: "Interleaving String",
    topic: "2-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=KXIK863L9tk",
    companies: [
      { name: "Amazon", count: 8 },
      { name: "Google", count: 5 },
      { name: "Microsoft", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/interleaving-string/"
  },
  {
    id: 167,
    title: "Distinct Subsequences",
    topic: "2-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=A5IBp1ldlik",
    companies: [
      { name: "Amazon", count: 6 },
      { name: "Google", count: 4 },
      { name: "Facebook", count: 3 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/distinct-subsequences/"
  },
  {
    id: 168,
    title: "Edit Distance",
    topic: "2-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=fnWskW9xaw4",
    companies: [
      { name: "Amazon", count: 15 },
      { name: "Google", count: 10 },
      { name: "Microsoft", count: 8 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/edit-distance/"
  },
  {
    id: 169,
    title: "Burst Balloons",
    topic: "2-D Dynamic Programming",
    videoUrl: "https://www.youtube.com/watch?v=TfvN6rqDOT0",
    companies: [
      { name: "Google", count: 12 },
      { name: "Amazon", count: 8 },
      { name: "Facebook", count: 5 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/burst-balloons/"
  },
  {
    id: 170,
    title: "Gas Station",
    topic: "Greedy",
    videoUrl: "https://www.youtube.com/watch?v=ENDr9IfRMMw",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/gas-station/"
  },
  {
    id: 171,
    title: "Hand of Straights",
    topic: "Greedy",
    videoUrl: "https://www.youtube.com/watch?v=ISHUyNJVq_M",
    companies: [
      { name: "Google", count: 10 },
      { name: "Amazon", count: 6 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/hand-of-straights/"
  },
  {
    id: 172,
    title: "Merge Triplets to Form Target Triplet",
    topic: "Greedy",
    videoUrl: "https://www.youtube.com/watch?v=OVjB6kGr29g",
    companies: [
      { name: "Amazon", count: 8 },
      { name: "Google", count: 5 },
      { name: "Facebook", count: 3 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/"
  },
  {
    id: 173,
    title: "Partition Labels",
    topic: "Greedy",
    videoUrl: "https://www.youtube.com/watch?v=TvWEYhHPO0w",
    companies: [
      { name: "Amazon", count: 18 },
      { name: "Google", count: 6 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/partition-labels/"
  },
  {
    id: 174,
    title: "Valid Parenthesis String",
    topic: "Greedy",
    videoUrl: "https://www.youtube.com/watch?v=h5YxPLC4lWs",
    companies: [
      { name: "Facebook", count: 12 },
      { name: "Amazon", count: 8 },
      { name: "Google", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/valid-parenthesis-string/"
  },
  {
    id: 175,
    title: "Non Overlapping Intervals",
    topic: "Intervals",
    videoUrl: "https://www.youtube.com/watch?v=y8nBFmPsAF8",
    companies: [
      { name: "Amazon", count: 10 },
      { name: "Facebook", count: 8 },
      { name: "Google", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/non-overlapping-intervals/"
  },
  {
    id: 176,
    title: "Minimum Interval to Include Each Query",
    topic: "Intervals",
    videoUrl: "https://www.youtube.com/watch?v=FZtDTYzVUhU",
    companies: [
      { name: "Google", count: 12 },
      { name: "Amazon", count: 8 },
      { name: "Facebook", count: 4 }
    ],
    level: "Hard",
    leetcodeUrl: "https://leetcode.com/problems/minimum-interval-to-include-each-query/"
  },
  {
    id: 177,
    title: "Happy Number",
    topic: "Math & Geometry",
    videoUrl: "https://www.youtube.com/watch?v=d5SvCvRmmww",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Google", count: 8 },
      { name: "Microsoft", count: 5 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/happy-number/"
  },
  {
    id: 178,
    title: "Plus One",
    topic: "Math & Geometry",
    videoUrl: "https://www.youtube.com/watch?v=1KIcZqCXNHU",
    companies: [
      { name: "Google", count: 15 },
      { name: "Amazon", count: 10 },
      { name: "Microsoft", count: 6 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/plus-one/"
  },
  {
    id: 179,
    title: "Pow(x, n)",
    topic: "Math & Geometry",
    videoUrl: "https://www.youtube.com/watch?v=OUKFuUkb4p0",
    companies: [
      { name: "Facebook", count: 12 },
      { name: "Amazon", count: 8 },
      { name: "Google", count: 6 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/powx-n/"
  },
  {
    id: 180,
    title: "Multiply Strings",
    topic: "Math & Geometry",
    videoUrl: "https://www.youtube.com/watch?v=1Hftrgb30BQ",
    companies: [
      { name: "Facebook", count: 10 },
      { name: "Amazon", count: 8 },
      { name: "Google", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/multiply-strings/"
  },
  {
    id: 181,
    title: "Detect Squares",
    topic: "Math & Geometry",
    videoUrl: "https://www.youtube.com/watch?v=1UooPSAHjfw",
    companies: [
      { name: "Google", count: 12 },
      { name: "Amazon", count: 6 },
      { name: "Facebook", count: 4 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/detect-squares/"
  },
  {
    id: 182,
    title: "Single Number",
    topic: "Bit Manipulation",
    videoUrl: "https://www.youtube.com/watch?v=2LaOz13Y5qw",
    companies: [
      { name: "Amazon", count: 15 },
      { name: "Google", count: 10 },
      { name: "Facebook", count: 8 }
    ],
    level: "Easy",
    leetcodeUrl: "https://leetcode.com/problems/single-number/"
  },
  {
    id: 183,
    title: "Reverse Integer",
    topic: "Bit Manipulation",
    videoUrl: "https://www.youtube.com/watch?v=fZwClQfC3qU",
    companies: [
      { name: "Amazon", count: 12 },
      { name: "Google", count: 8 },
      { name: "Facebook", count: 5 }
    ],
    level: "Medium",
    leetcodeUrl: "https://leetcode.com/problems/reverse-integer/"
  },
];

export const COURSES: Course[] = [
  { id: 1, type: "Complete Guide", title: "Complete Guide for Data Structures", videoUrl: "https://www.youtube.com/watch?v=2h433OItQiA" },
  { id: 2, type: "Complexity", title: "Understanding Big o and Time Complexity", videoUrl: "https://www.youtube.com/watch?v=7P0qxxEy2-w" },
  { id: 3, type: "System Design", title: "Using Data Structures in System Design", videoUrl: "https://www.youtube.com/watch?v=r9ybzRjyglw" },
  { id: 4, type: "Patterns", title: "Full Course on DSA coding Patterns", videoUrl: "https://www.youtube.com/watch?v=GLTR39VIAdc" }
];

export const INTERVIEWS: InterviewExperience[] = [
  { id: 1, company: "Microsoft", type: "Journey", experience: "Incredible Story - How I got the Interview", result: "Hired", videoUrl: "https://www.youtube.com/watch?v=l6wa64E3M6w" },
  { id: 2, company: "Microsoft", type: "5 Rounds", experience: "Interview Experience", result: "Hired", videoUrl: "https://www.youtube.com/watch?v=w__3KFLNKww" },
  { id: 3, company: "Amazon", type: "First Round - Phone Screen", experience: "Interview Experience", result: "Selected", videoUrl: "https://www.youtube.com/watch?v=Z9qEolBKo9Y" },
  { id: 4, company: "Nokia", type: "1 Round - Onsite", experience: "Interview Experience", result: "Hired", videoUrl: "https://www.youtube.com/watch?v=3sqy9ymtHfQ" },
  { id: 5, company: "RBC", type: "3 Rounds", experience: "Interview Experience", result: "Hired", videoUrl: "https://www.youtube.com/watch?v=7tP3XyK4YLA" },
  { id: 6, company: "Airbus", type: "3 Rounds", experience: "Interview Experience", result: "Hired", videoUrl: "https://www.youtube.com/watch?v=DvZgUk9WluM" },
  { id: 7, company: "Goldman Sachs", type: "First Round - Coder Pad", experience: "Interview Experience", result: "Rejected", videoUrl: "https://www.youtube.com/watch?v=0AfPJyPssbw" },
  { id: 8, company: "DoorDash", type: "First Round - Phone Screen", experience: "Interview Experience", result: "Rejected", videoUrl: "https://www.youtube.com/watch?v=zxDrZ5dDd7s" },
  { id: 9, company: "Morgan Stanley", type: "4 Rounds - Onsite", experience: "2 Interviews", result: "Rejected", videoUrl: "https://www.youtube.com/watch?v=OtVh_TyXfd8" },
  { id: 10, company: "TD", type: "5 rounds", experience: "2 interviews", result: "Rejected", videoUrl: "https://www.youtube.com/watch?v=1G6W6erLpyU" }
];

export const TECH_TALKS: TechTalk[] = [
  { id: 1, topic: "Advice for software developers by a Pro Coder", personName: "Apurva Patel", videoUrl: "https://youtu.be/nGehKzdZxe4" },
  { id: 2, topic: "Talk with an Amazon Technical Program Manager", personName: "Pratiksha Bakrola", videoUrl: "https://youtu.be/qNOOgOxPLBQ" },
  { id: 3, topic: "Fight the Layoffs with a Steller Preparation", personName: "Parth Vyas", videoUrl: "https://youtu.be/UiKuKlbwpms" },
  { id: 4, topic: "Raw Conversation with an Infosys Team lead", personName: "Manan Shah", videoUrl: "https://youtu.be/inWxjvngXs8" },
  { id: 5, topic: "ChatGPT Explained + ChatGPT vs Google", personName: "Parth Vyas", videoUrl: "https://youtu.be/UeMUwH6sszQ" }
];
