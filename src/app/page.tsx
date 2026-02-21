import {
  getProblems,
  getStatsByDifficulty,
  getStatsByTopic,
} from "@/lib/problems";
import StatsOverview from "@/components/StatsOverview";
import TopicBreakdown from "@/components/TopicBreakdown";
import ProblemCard from "@/components/ProblemCard";

export default function DashboardPage() {
  const problems = getProblems();
  const stats = getStatsByDifficulty();
  const topics = getStatsByTopic();

  const recent = [...problems]
    .filter((p) => p.status === "solved")
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <StatsOverview stats={stats} />
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <TopicBreakdown topics={topics} />
        <div className="border border-border rounded-lg p-4">
          <h2 className="font-semibold mb-4">Recent Solves</h2>
          <div className="grid gap-3">
            {recent.map((p) => (
              <ProblemCard key={p.slug} problem={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
