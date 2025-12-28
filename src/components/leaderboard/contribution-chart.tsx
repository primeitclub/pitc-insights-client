"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import type { UserContributions } from "@/__generated__/graphql"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { CalendarIcon, AlertCircle, Loader2 } from "lucide-react"
import { format } from "date-fns"

interface ContributionChartProps {
  users: UserContributions[]
  dateRange: { from: Date | undefined; to: Date | undefined }
  setDateRange: (dateRange: { from: Date | undefined; to: Date | undefined }) => void
  isLoading?: boolean
  error?: Error | null
}

export function ContributionChart({ users, dateRange, setDateRange, isLoading, error }: ContributionChartProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)

  const topFive = users.slice(0, 5)

  // Transform data for the chart
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
  const chartData = days.map((day, index) => {
    const dataPoint: any = { day }
    topFive.forEach((user) => {
      dataPoint[user.userName] = user.weeklyContributions?.[index]?.contributionCount ?? 0
    })
    return dataPoint
  })

  const chartConfig: any = {
    [topFive[0]?.userName]: {
      label: topFive[0]?.fullName,
      color: "hsl(var(--chart-1))",
    },
    [topFive[1]?.userName]: {
      label: topFive[1]?.fullName,
      color: "hsl(var(--chart-2))",
    },
    [topFive[2]?.userName]: {
      label: topFive[2]?.fullName,
      color: "hsl(var(--chart-3))",
    },
    [topFive[3]?.userName]: {
      label: topFive[3]?.fullName,
      color: "hsl(var(--chart-4))",
    },
    [topFive[4]?.userName]: {
      label: topFive[4]?.fullName,
      color: "hsl(var(--chart-5))",
    },
  }

  const formatDateRange = () => {
    if (dateRange.from && dateRange.to) {
      return `${format(dateRange.from, "MMM dd")} - ${format(dateRange.to, "MMM dd, yyyy")}`
    } else if (dateRange.from) {
      return format(dateRange.from, "MMM dd, yyyy")
    }
    return "Select date range"
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur">
      <CardHeader className="px-4 py-4 sm:px-6 sm:py-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg sm:text-xl">Weekly Activity</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Top 5 contributors</CardDescription>
          </div>

          <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start text-left font-normal sm:w-auto bg-transparent">
                <CalendarIcon className="mr-2 h-4 w-4" />
                <span className="text-xs sm:text-sm">{formatDateRange()}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="end">
              <div className="flex flex-col gap-2 p-3 sm:flex-row">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">Start Date</p>
                  <Calendar
                    mode="single"
                    selected={dateRange.from}
                    onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                    disabled={(date) => date > new Date() || (dateRange.to ? date > dateRange.to : false)}
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">End Date</p>
                  <Calendar
                    mode="single"
                    selected={dateRange.to}
                    onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                    disabled={(date) => date > new Date() || (dateRange.from ? date < dateRange.from : false)}
                  />
                </div>
              </div>
              <div className="flex gap-2 border-t p-3">
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => {
                    setDateRange({
                      from: new Date(new Date().setDate(new Date().getDate() - 6)),
                      to: new Date(),
                    })
                  }}
                >
                  Last 7 days
                </Button>
                <Button size="sm" className="flex-1" onClick={() => setIsPopoverOpen(false)}>
                  Apply
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </CardHeader>
      <CardContent className="px-2 pb-4 sm:px-6 sm:pb-6">
        {isLoading ? (
          <div className="flex h-[250px] w-full items-center justify-center sm:h-[300px]">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="text-sm text-muted-foreground">Loading chart data...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex h-[250px] w-full items-center justify-center sm:h-[300px]">
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="rounded-full bg-destructive/10 p-3">
                <AlertCircle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm font-medium text-destructive">Failed to load chart</p>
                <p className="text-xs text-muted-foreground">{error.message || "Please try again later"}</p>
              </div>
            </div>
          </div>
        ) : topFive.length === 0 ? (
          <div className="flex h-[250px] w-full items-center justify-center sm:h-[300px]">
            <p className="text-sm text-muted-foreground">No data available for selected date range</p>
          </div>
        ) : (
          <ChartContainer config={chartConfig} className="h-[250px] w-full sm:h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={10} tick={{ fontSize: 10 }} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={10} tick={{ fontSize: 10 }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Legend wrapperStyle={{ fontSize: "10px" }} iconType="line" />
                {topFive.map((user) => (
                  <Line
                    key={user.userName}
                    type="monotone"
                    dataKey={user.userName}
                    stroke={`var(--color-${user.userName})`}
                    strokeWidth={2}
                    dot={{ r: 2 }}
                    activeDot={{ r: 4 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
