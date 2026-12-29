import "server-only";

const GITHUB_GRAPHQL_API = "https://api.github.com/graphql";

const QUERY = `
  query($username: String!, $after: String, $includeCalendar: Boolean!) {
    user(login: $username) {
      contributionsCollection {
        contributionCalendar @include(if: $includeCalendar) {
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
        repositoryContributions(first: 100, after: $after) {
          nodes {
            occurredAt
            isRestricted
            repository {
              name
              nameWithOwner
              stargazerCount
              visibility
              isFork
            }
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    }
  }
`;

export type NewRepository = {
  name: string;
  stars: number;
};

export type Contribution = {
  date: string;
  count: number;
  newRepositories?: NewRepository[];
};

type RepositoryContribution = {
  occurredAt: string;
  isRestricted: boolean;
  repository: {
    name: string;
    nameWithOwner: string;
    stargazerCount: number;
    visibility: string;
    isFork: boolean;
  };
};

type ContributionsCollection = {
  contributionCalendar?: {
    weeks: {
      contributionDays: {
        date: string;
        contributionCount: number;
      }[];
    }[];
  };
  repositoryContributions?: {
    nodes: (RepositoryContribution | null)[] | null;
    pageInfo: { hasNextPage: boolean; endCursor: string | null };
  } | null;
};

type GitHubGraphQLResponse = {
  errors?: unknown[];
  data?: {
    user?: {
      contributionsCollection?: ContributionsCollection;
    } | null;
  };
};

async function fetchContributionsPage(
  username: string,
  token: string,
  after: string | null = null,
) {
  try {
    const response = await fetch(GITHUB_GRAPHQL_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: QUERY,
        // GitHub defaults to the last year through now. Keep the body stable
        // so each render reuses the same cache entry instead of timestamping it.
        variables: { username, after, includeCalendar: after === null },
      }),
      cache: "force-cache",
      // Match analytics freshness instead of regenerating the homepage each minute.
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.warn(`GitHub API request failed: ${response.status}`);
      return null;
    }

    const json: GitHubGraphQLResponse = await response.json();

    if (json.errors?.length) {
      console.error("GitHub API returned GraphQL errors.");
    }

    return json.data?.user?.contributionsCollection ?? null;
  } catch (error) {
    if (isNetworkError(error)) {
      console.warn("GitHub contributions unavailable (network).");
    } else {
      console.error("GitHub API request failed.", error);
    }
    return null;
  }
}

const GITHUB_CONTRIBUTIONS_PAGE = "https://github.com/users";

function parseContributionCount(text: string) {
  const normalized = text.replace(/,/g, " ");
  const match = normalized.match(/(\d+)\s+contributions?\b/i);
  if (match) return Number(match[1]);
  if (/no contributions/i.test(normalized)) return 0;
  return null;
}

/**
 * GitHub's GraphQL API needs a token, but the public contributions calendar is
 * rendered as HTML. Parse it so the section still works for visitors and local
 * development without a personal access token.
 */
function isNetworkError(error: unknown) {
  if (!(error instanceof Error)) return false;
  if (error.name === "AbortError") return true;
  const code = (error as NodeJS.ErrnoException).code;
  if (typeof code === "string") {
    return ["ENOTFOUND", "ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "EAI_AGAIN", "ENETUNREACH"].includes(code);
  }
  return error.message.toLowerCase().includes("fetch failed");
}

async function fetchPublicContributions(
  username: string,
): Promise<Contribution[]> {
  try {
    const response = await fetch(
      `${GITHUB_CONTRIBUTIONS_PAGE}/${encodeURIComponent(username)}/contributions`,
      {
        headers: {
          Accept: "text/html",
          "User-Agent": "Mozilla/5.0 (compatible; portfolio-contributions)",
        },
        cache: "force-cache",
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(10000),
      },
    );

    if (!response.ok) {
      console.warn(`GitHub contributions page request failed: ${response.status}`);
      return [];
    }

    const html = await response.text();
    const datesById = new Map<string, string>();
    const dayTagPattern = /<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g;

    for (const match of html.matchAll(dayTagPattern)) {
      const id = match[0].match(/\bid="([^"]+)"/)?.[1];
      if (id) datesById.set(id, match[1]);
    }

    const countsById = new Map<string, number>();
    const tooltipPattern =
      /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g;

    for (const match of html.matchAll(tooltipPattern)) {
      const count = parseContributionCount(
        match[2].replace(/<[^>]+>/g, " "),
      );
      if (count !== null) countsById.set(match[1], count);
    }

    const contributions: Contribution[] = [];
    for (const [id, date] of datesById) {
      const count = countsById.get(id);
      if (count !== undefined) contributions.push({ date, count });
    }

    return contributions.sort((a, b) => a.date.localeCompare(b.date));
  } catch (error) {
    if (isNetworkError(error)) {
      console.warn("GitHub contributions unavailable (network).");
    } else {
      console.error("GitHub contributions page request failed.", error);
    }
    return [];
  }
}

export async function fetchGithubData(username: string): Promise<Contribution[]> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return fetchPublicContributions(username);
  }

  const firstPage = await fetchContributionsPage(username, token);
  const weeks = firstPage?.contributionCalendar?.weeks;
  if (!firstPage || !weeks?.length) return [];

  const repositoriesByDate = new Map<string, Map<string, NewRepository>>();
  const cursors = new Set<string>();
  let repositories = firstPage.repositoryContributions;

  while (repositories) {
    for (const contribution of repositories.nodes ?? []) {
      const repository = contribution?.repository;
      if (
        contribution?.isRestricted !== false ||
        repository?.visibility !== "PUBLIC" ||
        repository.isFork !== false ||
        !repository.name ||
        !Number.isSafeInteger(repository.stargazerCount) ||
        repository.stargazerCount < 0
      ) {
        continue;
      }

      const timestamp = Date.parse(contribution.occurredAt);
      if (!Number.isFinite(timestamp)) {
        console.error("GitHub returned an invalid repository contribution date.");
        continue;
      }

      const date = new Date(timestamp).toISOString().slice(0, 10);
      const entry: NewRepository = {
        name: repository.name,
        stars: repository.stargazerCount,
      };
      const repos = repositoriesByDate.get(date);
      if (repos) {
        repos.set(repository.nameWithOwner, entry);
      } else {
        repositoriesByDate.set(
          date,
          new Map([[repository.nameWithOwner, entry]]),
        );
      }
    }

    const { hasNextPage, endCursor } = repositories.pageInfo;
    if (!hasNextPage) break;
    if (!endCursor || cursors.has(endCursor)) {
      console.error("GitHub returned an invalid repository contribution cursor.");
      break;
    }
    cursors.add(endCursor);
    repositories = (await fetchContributionsPage(username, token, endCursor))
      ?.repositoryContributions;
  }

  return weeks.flatMap((week) =>
    week.contributionDays.map((day) => {
      const repos = repositoriesByDate.get(day.date);
      return {
        date: day.date,
        count: day.contributionCount,
        ...(repos && {
          newRepositories: [...repos.values()].sort((a, b) =>
            a.name.localeCompare(b.name),
          ),
        }),
      };
    }),
  );
}
