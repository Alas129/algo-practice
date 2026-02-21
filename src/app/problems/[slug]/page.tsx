import fs from "fs";
import path from "path";
import { getProblems } from "@/lib/problems";
import DifficultyBadge from "@/components/DifficultyBadge";
import TopicTag from "@/components/TopicTag";
import Link from "next/link";

const PROBLEMS_DIR = path.join(process.cwd(), "content/problems");

export function generateStaticParams() {
  const problems = getProblems();
  return problems.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problems = getProblems();
  const problem = problems.find((p) => p.slug === slug);
  return { title: `${problem?.title ?? slug} | Algo Practice` };
}

export default async function ProblemPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const problems = getProblems();
  const meta = problems.find((p) => p.slug === slug)!;

  // Dynamic import for the MDX content — webpack needs a literal path prefix
  const mod = await import(`@/../content/problems/${slug}.mdx`);
  const Content = mod.default;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <Link
        href="/problems"
        className="text-sm text-accent hover:underline mb-4 inline-block"
      >
        &larr; All Problems
      </Link>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-2xl font-bold">
            <span className="text-foreground/50">#{meta.number}</span>{" "}
            {meta.title}
          </h1>
          <DifficultyBadge difficulty={meta.difficulty} />
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-3">
          {meta.topics.map((t: string) => (
            <TopicTag key={t} topic={t} />
          ))}
          <span className="text-xs text-foreground/40 ml-2">{meta.date}</span>
        </div>
        {meta.leetcodeUrl && (
          <a
            href={meta.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-accent hover:underline mt-3 inline-block"
          >
            View on LeetCode &rarr;
          </a>
        )}
      </div>
      <article className="prose prose-invert max-w-none">
        <Content />
      </article>
    </div>
  );
}
