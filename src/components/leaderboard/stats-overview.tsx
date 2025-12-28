import { OrgCommits } from "@/__generated__/graphql"
import { Card, CardContent } from "@/components/ui/card"
import type { LeaderboardStats } from "@/types/leaderboard"
import { GitCommit, Users, TrendingUp, Award } from "lucide-react"


export function StatsOverview({ stats }: {
  stats: any
}) {
  const statItems = [
    {
      label: "Total Commits",
      value: stats?.commits.toLocaleString() ?? "0",
      icon: GitCommit,
      color: "text-chart-1",
    },
    // {
    //   label: "Contributors",
    //   value: stats.totalContributors.toString(),
    //   icon: Users,
    //   color: "text-chart-2",
    // },
    // {
    //   label: "Avg Commits/User",
    //   value: stats.avgCommitsPerUser.toString(),
    //   icon: TrendingUp,
    //   color: "text-chart-4",
    // },
    // {
    //   label: "Top Contributor",
    //   value: stats.topContributor,
    //   icon: Award,
    //   color: "text-accent",
    // },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statItems.map((stat, index) => {
        const Icon = stat.icon
        return (
          <Card key={index} className="border-border/50 bg-card/50 backdrop-blur">
            <CardContent className="flex items-center gap-4 p-6">
              <div className={`rounded-lg bg-secondary p-3 ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-pretty">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
