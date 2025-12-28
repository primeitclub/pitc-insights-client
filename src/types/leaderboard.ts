export interface User {
  id: string
  name: string
  username: string
  avatar: string
  commits: number
  pullRequests: number
  issues: number
  contributions: number
  rank: number
  trend: "up" | "down" | "same"
  weeklyCommits: number[]
}

export interface LeaderboardStats {
  totalCommits: number
  totalContributors: number
  avgCommitsPerUser: number
  topContributor: string
}
