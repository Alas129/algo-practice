import Link from "next/link";
import DifficultyBadge from "./DifficultyBadge";
import TopicTag from "./TopicTag";
import { ProblemMeta } from "@/lib/problems";

export default function ProblemCard({ problem }: { problem: ProblemMeta }) {
  return (
    <Link
      href={`/problems/${problem.slug}`}
      className="block border border-border rounded-lg p-4 hover:border-accent/50 hover:bg-card/80 transition-colors"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="font-medium truncate">
            <span className="text-foreground/50 mr-1.5">
              #{problem.number}
            </span>
            {problem.title}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {problem.topics.map((t) => (
              <TopicTag key={t} topic={t} />
            ))}
          </div>
        </div>
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>
      <p className="text-xs text-foreground/40 mt-3">{problem.date}</p>
    </Link>
  );
}
