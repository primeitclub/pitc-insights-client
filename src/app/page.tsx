"use client"
import { LeaderboardHeader } from "@/components/leaderboard/leaderboard-header"
import { StatsOverview } from "@/components/leaderboard/stats-overview"
import { TopThree } from "@/components/leaderboard/top-three"
import { RankingsList } from "@/components/leaderboard/rankings-list"
import { ContributionChart } from "@/components/leaderboard/contribution-chart"
import { useQuery } from "@apollo/client/react"
import { GET_ORG_COMMITS, GET_USER_CONTRIBUTIONS, GET_WEEKLY_USER_CONTRIBUTIONS } from "@/graphql/queries"
import { GetOrgCommitsQuery, GetUserContributionsQuery, GetWeeklyUserContributionsQuery, UserContributions } from "@/__generated__/graphql"
import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LeaderboardPage() {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear().toString())
  const [dateRange, setDateRange] = useState<{
    from: Date | undefined
    to: Date | undefined
  }>({
    from: new Date(new Date().setDate(new Date().getDate() - 6)),
    to: new Date(),
  })
  // User Contributions Query - re-triggers when selectedYear changes
  const {
    data: userContributions,
    loading: loadingUser,
    error: errorUser,
    refetch: refetchUser
  } = useQuery<GetUserContributionsQuery>(
    GET_USER_CONTRIBUTIONS,
    {
      variables: { year: parseInt(selectedYear) },
    }
  );

  // Weekly User Contributions Query - re-triggers when dateRange changes
  const {
    data: weeklyUserContributions,
    loading: loadingWeekly,
    error: errorWeekly,
    refetch: refetchWeekly
  } = useQuery<GetWeeklyUserContributionsQuery>(
    GET_WEEKLY_USER_CONTRIBUTIONS,
    {
      variables: {
        year: parseInt(selectedYear),
        startDate: dateRange.from?.toISOString() ?? new Date(new Date().setDate(new Date().getDate() - 6)).toISOString(),
        endDate: dateRange.to?.toISOString() ?? new Date().toISOString()
      },
    }
  );

  // Org Total Data Query - only fetches once
  const {
    data: orgTotalData,
    loading: loadingOrgTotal,
    error: errorOrgTotal,
    refetch: refetchOrgTotal
  } = useQuery<GetOrgCommitsQuery>(GET_ORG_COMMITS);

  const userContributionList = userContributions?.getInsights?.userContributions ?? [];
  const weeklyUserContributionList = weeklyUserContributions?.getInsights?.weeklyUserContributions ?? [];

  // Initial loading state (only block page on first load)
  const isInitialLoading = loadingUser && loadingOrgTotal && !userContributions && !orgTotalData;

  // Combined critical error state
  const hasCriticalError = (errorUser && !userContributions) || (errorOrgTotal && !orgTotalData);

  const handleRetry = () => {
    refetchUser();
    refetchOrgTotal();
    refetchWeekly();
  };

  // Initial Loading State
  if (isInitialLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
        <div className="container mx-auto flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12">
          <div className="flex flex-col items-center space-y-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
            <p className="text-muted-foreground">Loading leaderboard data...</p>
          </div>
        </div>
      </div>
    );
  }

  // Critical Error State
  if (hasCriticalError) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
        <div className="container mx-auto flex min-h-screen items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12">
          <Card className="max-w-md border-destructive/20 bg-card/50 backdrop-blur">
            <CardContent className="flex flex-col items-center space-y-4 p-8 text-center">
              <div className="rounded-full bg-destructive/10 p-4">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h2 className="text-xl font-semibold">Error Loading Data</h2>
              <p className="text-muted-foreground">
                {errorUser?.message || errorOrgTotal?.message ||
                  "Failed to load leaderboard data. Please try again later."}
              </p>
              <Button onClick={handleRetry} className="mt-4 gap-2">
                <RefreshCw className="h-4 w-4" />
                Retry
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
      <div className="container mx-auto space-y-6 p-4 sm:space-y-8 sm:p-6 md:p-8 lg:p-12">
        <LeaderboardHeader
          setSelectedYear={setSelectedYear}
          selectedYear={selectedYear}
          years={orgTotalData?.getInsights?.orgCommits?.[0]?.totalYears}
        />

        {/* Top Three Section with Loading State */}
        {loadingUser && !userContributions ? (
          <TopThreeSkeleton />
        ) : errorUser && !userContributions ? (
          <ErrorCard
            message={errorUser.message}
            onRetry={refetchUser}
            title="Failed to load top contributors"
          />
        ) : (
          <TopThree userContributions={userContributionList} />
        )}

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {/* Rankings List with Loading State */}
            {loadingUser && !userContributions ? (
              <RankingsListSkeleton />
            ) : errorUser && !userContributions ? (
              <ErrorCard
                message={errorUser.message}
                onRetry={refetchUser}
                title="Failed to load rankings"
              />
            ) : (
              <RankingsList userContributions={userContributionList} />
            )}
          </div>
          <ContributionChart
            users={weeklyUserContributionList as UserContributions[]}
            dateRange={dateRange}
            setDateRange={setDateRange}
            isLoading={loadingWeekly}
            error={errorWeekly || null}
          />
        </div>
      </div>

      {/* Stats Overview with Loading State */}
      {/* {loadingOrgTotal && !orgTotalData ? (
        <StatsOverviewSkeleton />
      ) : (
        <StatsOverview stats={orgTotalData?.getInsights?.orgCommits?.[0]} />
      )} */}
    </div>
  );
}

// Skeleton Components for Loading States
function TopThreeSkeleton() {
  return (
    <div className="grid gap-3 sm:gap-4 md:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="border-border/50 bg-card/50 backdrop-blur">
          <CardContent className="flex h-[260px] flex-col items-center justify-between p-4 sm:h-[280px] sm:p-6 md:h-[320px]">
            <div className="h-8 w-8 animate-pulse rounded-full bg-muted" />
            <div className="flex flex-col items-center gap-3">
              <div className="h-20 w-20 animate-pulse rounded-full bg-muted sm:h-24 sm:w-24" />
              <div className="space-y-2 text-center">
                <div className="h-5 w-24 animate-pulse rounded bg-muted" />
                <div className="h-4 w-20 animate-pulse rounded bg-muted" />
              </div>
            </div>
            <div className="grid w-full grid-cols-3 gap-2">
              {[1, 2, 3].map((j) => (
                <div key={j} className="h-12 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function RankingsListSkeleton() {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur">
      <CardHeader className="px-4 py-4 sm:px-6 sm:py-6">
        <div className="h-6 w-32 animate-pulse rounded bg-muted" />
      </CardHeader>
      <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-lg border border-border/50 bg-secondary/20 p-4"
            >
              <div className="h-8 w-8 animate-pulse rounded-full bg-muted" />
              <div className="h-10 w-10 animate-pulse rounded-full bg-muted" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 animate-pulse rounded bg-muted" />
                <div className="h-3 w-24 animate-pulse rounded bg-muted" />
              </div>
              <div className="h-8 w-16 animate-pulse rounded bg-muted" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function StatsOverviewSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {[1].map((i) => (
        <Card key={i} className="border-border/50 bg-card/50 backdrop-blur">
          <CardContent className="flex items-center gap-4 p-6">
            <div className="h-11 w-11 animate-pulse rounded-lg bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-24 animate-pulse rounded bg-muted" />
              <div className="h-6 w-16 animate-pulse rounded bg-muted" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Error Card Component
function ErrorCard({
  message,
  onRetry,
  title
}: {
  message: string;
  onRetry: () => void;
  title: string;
}) {
  return (
    <Card className="border-destructive/20 bg-card/50 backdrop-blur">
      <CardContent className="flex flex-col items-center gap-4 p-8 text-center">
        <div className="rounded-full bg-destructive/10 p-3">
          <AlertCircle className="h-6 w-6 text-destructive" />
        </div>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
        <Button variant="outline" size="sm" onClick={onRetry} className="gap-2">
          <RefreshCw className="h-4 w-4" />
          Retry
        </Button>
      </CardContent>
    </Card>
  );
}