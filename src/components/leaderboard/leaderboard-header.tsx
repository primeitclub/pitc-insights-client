import { Code2, Trophy } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function LeaderboardHeader({ years, selectedYear, setSelectedYear }: { years: number[] | undefined, selectedYear: string, setSelectedYear: (year: string) => void }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 sm:h-12 sm:w-12">
          <Code2 className="h-5 w-5 text-primary sm:h-6 sm:w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">Prime IT Club</h1>
          <p className="text-xs text-muted-foreground sm:text-sm">Commit Leaderboard • Last updated 2 hours ago</p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-lg  px-4 py-2 sm:w-auto">
        <Trophy className="h-5 w-5 text-accent" />
        <span className="text-sm font-medium">Season</span>
        <Select value={selectedYear} onValueChange={setSelectedYear}>
          <SelectTrigger className="h-7 w-[100] border-primary/20 bg-primary/10 text-sm font-medium">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {years?.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  )
}
