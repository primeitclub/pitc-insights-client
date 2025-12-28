import type { User, LeaderboardStats } from "@/types/leaderboard"

// Mock data - Replace with actual API calls

export const getInsights = () => [

]


export const getLeaderboardData = (): User[] => {
  return [
    {
      id: "1",
      name: "Alex Rodriguez",
      username: "alexdev",
      avatar: "/developer-avatar.png",
      commits: 1247,
      pullRequests: 89,
      issues: 34,
      contributions: 1370,
      rank: 1,
      trend: "up",
      weeklyCommits: [45, 52, 48, 61, 55, 58, 63],
    },
    {
      id: "2",
      name: "Sarah Chen",
      username: "sarahc",
      avatar: "/developer-avatar-female.jpg",
      commits: 1089,
      pullRequests: 76,
      issues: 28,
      contributions: 1193,
      rank: 2,
      trend: "same",
      weeklyCommits: [38, 42, 45, 48, 52, 49, 55],
    },
    {
      id: "3",
      name: "Marcus Johnson",
      username: "marcusj",
      avatar: "/developer-avatar-male.jpg",
      commits: 967,
      pullRequests: 63,
      issues: 41,
      contributions: 1071,
      rank: 3,
      trend: "up",
      weeklyCommits: [32, 38, 35, 42, 45, 48, 51],
    },
    {
      id: "4",
      name: "Emily Watson",
      username: "emilyw",
      avatar: "/developer-avatar.png",
      commits: 834,
      pullRequests: 58,
      issues: 22,
      contributions: 914,
      rank: 4,
      trend: "down",
      weeklyCommits: [28, 32, 30, 35, 38, 40, 42],
    },
    {
      id: "5",
      name: "David Kim",
      username: "davidk",
      avatar: "/developer-avatar.png",
      commits: 756,
      pullRequests: 51,
      issues: 19,
      contributions: 826,
      rank: 5,
      trend: "up",
      weeklyCommits: [25, 28, 32, 30, 35, 38, 40],
    },
    {
      id: "6",
      name: "Priya Patel",
      username: "priyap",
      avatar: "/developer-avatar.png",
      commits: 689,
      pullRequests: 44,
      issues: 26,
      contributions: 759,
      rank: 6,
      trend: "same",
      weeklyCommits: [22, 25, 28, 26, 30, 32, 35],
    },
    {
      id: "7",
      name: "James Wilson",
      username: "jamesw",
      avatar: "/developer-avatar.png",
      commits: 623,
      pullRequests: 39,
      issues: 18,
      contributions: 680,
      rank: 7,
      trend: "up",
      weeklyCommits: [20, 22, 25, 28, 26, 30, 32],
    },
    {
      id: "8",
      name: "Lisa Anderson",
      username: "lisaa",
      avatar: "/developer-avatar.png",
      commits: 567,
      pullRequests: 35,
      issues: 21,
      contributions: 623,
      rank: 8,
      trend: "down",
      weeklyCommits: [18, 20, 22, 25, 23, 26, 28],
    },
  ]
}

export const getLeaderboardStats = (): LeaderboardStats => {
  const users = getLeaderboardData()
  const totalCommits = users.reduce((sum, user) => sum + user.commits, 0)

  return {
    totalCommits,
    totalContributors: users.length,
    avgCommitsPerUser: Math.round(totalCommits / users.length),
    topContributor: users[0]?.name || "N/A",
  }
}
