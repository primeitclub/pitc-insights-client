import { gql } from "../__generated__";

export const GET_ORG_COMMITS = gql(`
  query GetOrgCommits{
    getInsights {
      orgCommits {
      totalYears
      commits
    }
    }
  }
`);

export const GET_USER_CONTRIBUTIONS = gql(`
  query GetUserContributions($year: Int!) {
    getInsights(year: $year) {
      userContributions {
        userName
        fullName
        avatarUrl
        contributions {
          totalCommitContributions
          totalPullRequestContributions
          total
        }
      }
    }
  }
`);

export const GET_WEEKLY_USER_CONTRIBUTIONS = gql(`
  query GetWeeklyUserContributions(
    $year: Int!
    $startDate: String!
    $endDate: String!
  ) {
    getInsights(
      year: $year
      startDate: $startDate
      endDate: $endDate
    ) {
      weeklyUserContributions {
        userName
        weeklyContributions {
          startDate
          contributionCount
        }
      }
    }
  }
`);
