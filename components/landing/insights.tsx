import { Suspense } from "react";
import { GitHubActivity } from "@/components/landing/github-activity";
import { GitSkeleton } from "@/components/skeletons/github-skeleton";
import { githubSectionConfig } from "@/config/github";
import { insightsConfig } from "@/config/insights";
import { siteConfig } from "@/config/site";
import { fetchGithubData } from "@/lib/github/github";
import { buildActivityCalendar } from "@/lib/github/github-activity";

const number = new Intl.NumberFormat("en-GB");

async function InsightsContent() {
  const contributions = await fetchGithubData(
    siteConfig.personal.githubUsername,
  );
  const calendar = buildActivityCalendar(
    contributions,
    githubSectionConfig.minWeeks,
  );

  if (!calendar) {
    return (
      <p
        role="status"
        className="flex h-54 items-center justify-center px-6 text-sm text-muted-foreground"
      >
        {insightsConfig.unavailable}
      </p>
    );
  }

  const total = calendar.days.reduce(
    (sum, day) => (day.inRange ? sum + (day.count ?? 0) : sum),
    0,
  );

  return (
    <div className="flex flex-col gap-2 p-2">
      <p className="px-0.5 font-mono text-[11px] text-muted-foreground">
        {number.format(total)} {insightsConfig.contributionsLabel}
      </p>
      <GitHubActivity key={calendar.end} calendar={calendar} />
    </div>
  );
}

export function Insights() {
  return (
    <section
      aria-labelledby="insights-heading"
      className="cv-auto border-t border-dashed pt-6"
    >
      <h2 id="insights-heading" className="section-heading">
        {insightsConfig.title}
      </h2>
      <Suspense fallback={<GitSkeleton />}>
        <InsightsContent />
      </Suspense>
    </section>
  );
}
