/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
};

export type Contributions = {
  __typename?: 'Contributions';
  /** Total contributions */
  total: Scalars['Int']['output'];
  /** Total commit contributions */
  totalCommitContributions: Scalars['Int']['output'];
  /** Total pull request contributions */
  totalPullRequestContributions: Scalars['Int']['output'];
};

/** Get Insights of an organization */
export type Insights = {
  __typename?: 'Insights';
  endDate?: Maybe<Scalars['String']['output']>;
  /** Organization Name */
  orgCommits: Array<OrgCommits>;
  /** Organization name */
  organizationName: Scalars['String']['output'];
  startDate?: Maybe<Scalars['String']['output']>;
  /** User Contributions */
  userContributions: Array<UserContributions>;
  /** Weekly User Contributions */
  weeklyUserContributions: Array<UserContributions>;
  year?: Maybe<Scalars['Int']['output']>;
};

/** Get organization total commits */
export type OrgCommits = {
  __typename?: 'OrgCommits';
  /** Total commits */
  commits: Scalars['Int']['output'];
  /** Repository name */
  repoName: Scalars['String']['output'];
  /** Array of years from founding to current year */
  totalYears: Array<Scalars['Int']['output']>;
};

export type Query = {
  __typename?: 'Query';
  /** Get insights for the organization */
  getInsights: Insights;
};


export type QueryGetInsightsArgs = {
  endDate?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['String']['input']>;
  year?: InputMaybe<Scalars['Int']['input']>;
};

/** Get list of users of an organization with their contributions */
export type UserContributions = {
  __typename?: 'UserContributions';
  /** Avatar URL of the user */
  avatarUrl?: Maybe<Scalars['String']['output']>;
  /** User contributions summary */
  contributions: Contributions;
  /** Full name of the user */
  fullName?: Maybe<Scalars['String']['output']>;
  /** User name */
  userName: Scalars['String']['output'];
  /** Weekly contributions */
  weeklyContributions?: Maybe<Array<WeeklyContribution>>;
};

export type WeeklyContribution = {
  __typename?: 'WeeklyContribution';
  /** Contribution count for the week */
  contributionCount: Scalars['Int']['output'];
  /** Start date of the week */
  startDate: Scalars['String']['output'];
};

export type GetOrgCommitsQueryVariables = Exact<{ [key: string]: never; }>;


export type GetOrgCommitsQuery = { __typename?: 'Query', getInsights: { __typename?: 'Insights', orgCommits: Array<{ __typename?: 'OrgCommits', totalYears: Array<number>, commits: number }> } };

export type GetUserContributionsQueryVariables = Exact<{
  year: Scalars['Int']['input'];
}>;


export type GetUserContributionsQuery = { __typename?: 'Query', getInsights: { __typename?: 'Insights', userContributions: Array<{ __typename?: 'UserContributions', userName: string, fullName?: string | null, avatarUrl?: string | null, contributions: { __typename?: 'Contributions', totalCommitContributions: number, totalPullRequestContributions: number, total: number } }> } };

export type GetWeeklyUserContributionsQueryVariables = Exact<{
  year: Scalars['Int']['input'];
  startDate: Scalars['String']['input'];
  endDate: Scalars['String']['input'];
}>;


export type GetWeeklyUserContributionsQuery = { __typename?: 'Query', getInsights: { __typename?: 'Insights', weeklyUserContributions: Array<{ __typename?: 'UserContributions', userName: string, weeklyContributions?: Array<{ __typename?: 'WeeklyContribution', startDate: string, contributionCount: number }> | null }> } };


export const GetOrgCommitsDocument = { "kind": "Document", "definitions": [{ "kind": "OperationDefinition", "operation": "query", "name": { "kind": "Name", "value": "GetOrgCommits" }, "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "getInsights" }, "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "orgCommits" }, "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "totalYears" } }, { "kind": "Field", "name": { "kind": "Name", "value": "commits" } }] } }] } }] } }] } as unknown as DocumentNode<GetOrgCommitsQuery, GetOrgCommitsQueryVariables>;
export const GetUserContributionsDocument = { "kind": "Document", "definitions": [{ "kind": "OperationDefinition", "operation": "query", "name": { "kind": "Name", "value": "GetUserContributions" }, "variableDefinitions": [{ "kind": "VariableDefinition", "variable": { "kind": "Variable", "name": { "kind": "Name", "value": "year" } }, "type": { "kind": "NonNullType", "type": { "kind": "NamedType", "name": { "kind": "Name", "value": "Int" } } } }], "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "getInsights" }, "arguments": [{ "kind": "Argument", "name": { "kind": "Name", "value": "year" }, "value": { "kind": "Variable", "name": { "kind": "Name", "value": "year" } } }], "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "userContributions" }, "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "userName" } }, { "kind": "Field", "name": { "kind": "Name", "value": "fullName" } }, { "kind": "Field", "name": { "kind": "Name", "value": "avatarUrl" } }, { "kind": "Field", "name": { "kind": "Name", "value": "contributions" }, "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "totalCommitContributions" } }, { "kind": "Field", "name": { "kind": "Name", "value": "totalPullRequestContributions" } }, { "kind": "Field", "name": { "kind": "Name", "value": "total" } }] } }] } }] } }] } }] } as unknown as DocumentNode<GetUserContributionsQuery, GetUserContributionsQueryVariables>;
export const GetWeeklyUserContributionsDocument = { "kind": "Document", "definitions": [{ "kind": "OperationDefinition", "operation": "query", "name": { "kind": "Name", "value": "GetWeeklyUserContributions" }, "variableDefinitions": [{ "kind": "VariableDefinition", "variable": { "kind": "Variable", "name": { "kind": "Name", "value": "year" } }, "type": { "kind": "NonNullType", "type": { "kind": "NamedType", "name": { "kind": "Name", "value": "Int" } } } }, { "kind": "VariableDefinition", "variable": { "kind": "Variable", "name": { "kind": "Name", "value": "startDate" } }, "type": { "kind": "NonNullType", "type": { "kind": "NamedType", "name": { "kind": "Name", "value": "String" } } } }, { "kind": "VariableDefinition", "variable": { "kind": "Variable", "name": { "kind": "Name", "value": "endDate" } }, "type": { "kind": "NonNullType", "type": { "kind": "NamedType", "name": { "kind": "Name", "value": "String" } } } }], "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "getInsights" }, "arguments": [{ "kind": "Argument", "name": { "kind": "Name", "value": "year" }, "value": { "kind": "Variable", "name": { "kind": "Name", "value": "year" } } }, { "kind": "Argument", "name": { "kind": "Name", "value": "startDate" }, "value": { "kind": "Variable", "name": { "kind": "Name", "value": "startDate" } } }, { "kind": "Argument", "name": { "kind": "Name", "value": "endDate" }, "value": { "kind": "Variable", "name": { "kind": "Name", "value": "endDate" } } }], "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "weeklyUserContributions" }, "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "userName" } }, { "kind": "Field", "name": { "kind": "Name", "value": "weeklyContributions" }, "selectionSet": { "kind": "SelectionSet", "selections": [{ "kind": "Field", "name": { "kind": "Name", "value": "startDate" } }, { "kind": "Field", "name": { "kind": "Name", "value": "contributionCount" } }] } }] } }] } }] } }] } as unknown as DocumentNode<GetWeeklyUserContributionsQuery, GetWeeklyUserContributionsQueryVariables>;