"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award } from "lucide-react"
import Image from "next/image"
import { UserContributions } from "@/__generated__/graphql"



export function TopThree({ userContributions }: { userContributions: UserContributions[] }) {
  const topThree = userContributions.slice(0, 3)
  const [first, second, third] = topThree

  const getPodiumIcon = (rank: number) => {
    switch (rank) {
      case 0:
        return <Trophy className="h-6 w-6 text-accent sm:h-8 sm:w-8" />
      case 1:
        return <Medal className="h-5 w-5 text-chart-2 sm:h-7 sm:w-7" />
      case 2:
        return <Award className="h-5 w-5 text-chart-5 sm:h-6 sm:w-6" />
      default:
        return null
    }
  }

  const getPodiumHeight = (rank: number) => {
    switch (rank) {
      case 0:
        return "h-[260px] sm:h-[280px] md:h-[320px]"
      case 1:
        return "h-[220px] sm:h-[240px] md:h-[280px]"
      case 2:
        return "h-[200px] sm:h-[220px] md:h-[260px]"
      default:
        return "h-[200px]"
    }
  }

  const renderPodiumCard = (user: UserContributions | undefined, index: number) => {
    if (!user) return null
    console.log("Rendering podium card for user:", user);
    return (
      <Card
        className={`relative overflow-hidden border-border/50 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur transition-all hover:scale-105 ${index === 0 ? "md:col-start-2" : ""
          }`}
      >
        <CardContent className={`flex flex-col items-center justify-between p-4 sm:p-6 ${getPodiumHeight(index)}`}>
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />

          <div className="flex flex-col items-center gap-2 sm:gap-3">
            {getPodiumIcon(index)}
            <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary">
              #{index + 1}
            </Badge>
          </div>

          <div className="flex flex-col items-center gap-2 sm:gap-3">
            <div className="relative">
              <div
                className={`absolute inset-0 rounded-full blur-xl ${index === 0 ? "bg-accent/30" : index === 1 ? "bg-chart-2/30" : "bg-chart-5/30"
                  }`}
              />
              <Image
                src={user.avatarUrl || "/placeholder.svg"}
                alt={user.userName}
                width={index === 0 ? 80 : 64}
                height={index === 0 ? 80 : 64}
                className="relative rounded-full border-4 border-border sm:h-20 sm:w-20 md:h-24 md:w-24"
              />
            </div>
            <div className="text-center">
              <h3 className="text-base font-bold text-balance sm:text-lg">{user.fullName}</h3>
              <p className="text-xs text-muted-foreground sm:text-sm">@{user?.userName}</p>
            </div>
          </div>

          <div className="grid w-full grid-cols-3 gap-1.5 text-center sm:gap-2">
            <div className="rounded-lg bg-secondary/50 p-1.5 sm:p-2">
              <p className="text-[10px] text-muted-foreground sm:text-xs">Commits</p>
              <p className="font-mono text-xs font-bold sm:text-sm">{user.contributions.totalCommitContributions}</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-1.5 sm:p-2">
              <p className="text-[10px] text-muted-foreground sm:text-xs">PRs</p>
              <p className="font-mono text-xs font-bold sm:text-sm">{user.contributions.totalPullRequestContributions}</p>
            </div>
            <div className="rounded-lg bg-secondary/50 p-1.5 sm:p-2">
              <p className="text-[10px] text-muted-foreground sm:text-xs">Issues</p>
              <p className="font-mono text-xs font-bold sm:text-sm">{user.contributions.total}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
      {second && renderPodiumCard(second, 1)}
      {first && renderPodiumCard(first, 0)}
      {third && renderPodiumCard(third, 2)}
    </div>
  )
}
