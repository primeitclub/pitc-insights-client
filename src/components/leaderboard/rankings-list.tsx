"use client"

import type { User } from "@/types/leaderboard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import Image from "next/image"
import { UserContributions } from "@/__generated__/graphql"


export function RankingsList({ userContributions }: { userContributions: UserContributions[] }) {
  const remainingUsers = userContributions.slice(3)

  const getTrendIcon = (trend: User["trend"]) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-chart-4" />
      case "down":
        return <TrendingDown className="h-4 w-4 text-destructive" />
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur">
      <CardHeader className="px-4 py-4 sm:px-6 sm:py-6">
        <CardTitle className="text-lg sm:text-xl">Full Rankings</CardTitle>
      </CardHeader>
      <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="space-y-2 sm:space-y-3">
          {remainingUsers.map((user, key) => (
            <div
              key={user.userName}
              className="group flex items-center gap-2 rounded-lg border border-border/50 bg-secondary/20 p-3 transition-all hover:border-primary/30 hover:bg-secondary/40 sm:gap-4 sm:p-4"
            >
              <Badge
                variant="outline"
                className="h-7 w-7 shrink-0 justify-center rounded-full font-mono text-xs sm:h-8 sm:w-8 sm:text-sm"
              >
                {key + 4}
              </Badge>

              <Image
                src={user.avatarUrl || "/placeholder.svg"}
                alt={user.fullName || user.userName}
                width={32}
                height={32}
                className="h-8 w-8 shrink-0 rounded-full border-2 border-border sm:h-10 sm:w-10"
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <h4 className="truncate text-sm font-semibold sm:text-base">{user.fullName}</h4>
                  {/* {getTrendIcon(user.trend)} */}
                </div>
                <p className="truncate text-xs text-muted-foreground sm:text-sm">@{user.userName}</p>
              </div>

              <div className="hidden gap-3 sm:flex sm:gap-4 md:gap-6">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">Commits</p>
                  <p className="font-mono font-semibold">{user.contributions.totalCommitContributions}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">PRs</p>
                  <p className="font-mono font-semibold">{user.contributions.totalPullRequestContributions}</p>
                </div>
                {/* <div className="text-center">
                  <p className="text-xs text-muted-foreground">Issues</p>
                  <p className="font-mono font-semibold">{user.issues}</p>
                </div> */}
              </div>

              <div className="shrink-0 text-right">
                <p className="text-[10px] text-muted-foreground sm:text-xs">Total</p>
                <p className="font-mono text-base font-bold text-primary sm:text-lg">{user.contributions.total}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
