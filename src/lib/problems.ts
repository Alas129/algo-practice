import fs from "fs";
import path from "path";

export interface ProblemMeta {
  title: string;
  number: number;
  difficulty: "Easy" | "Medium" | "Hard";
  topics: string[];
  status: "solved" | "attempted" | "todo";
  leetcodeUrl: string;
  date: string;
  slug: string;
}

const PROBLEMS_DIR = path.join(process.cwd(), "content/problems");

function parseMeta(source: string): Omit<ProblemMeta, "slug"> | null {
  const match = source.match(
    /export\s+const\s+meta\s*=\s*(\{[\s\S]*?\n\});/
  );
  if (!match) return null;
  // Use Function constructor to safely evaluate the object literal
  const fn = new Function(`return ${match[1]}`);
  return fn() as Omit<ProblemMeta, "slug">;
}

export function getProblems(): ProblemMeta[] {
  const files = fs
    .readdirSync(PROBLEMS_DIR)
    .filter((f) => f.endsWith(".mdx"));

  const problems: ProblemMeta[] = [];

  for (const file of files) {
    const slug = file.replace(/\.mdx$/, "");
    const source = fs.readFileSync(path.join(PROBLEMS_DIR, file), "utf-8");
    const meta = parseMeta(source);
    if (meta) {
      problems.push({ ...meta, slug });
    }
  }

  problems.sort((a, b) => a.number - b.number);
  return problems;
}

export function getStatsByDifficulty() {
  const problems = getProblems();
  const solved = problems.filter((p) => p.status === "solved");
  return {
    total: solved.length,
    Easy: solved.filter((p) => p.difficulty === "Easy").length,
    Medium: solved.filter((p) => p.difficulty === "Medium").length,
    Hard: solved.filter((p) => p.difficulty === "Hard").length,
  };
}

export function getStatsByTopic() {
  const problems = getProblems();
  const solved = problems.filter((p) => p.status === "solved");
  const topicMap: Record<string, number> = {};
  for (const p of solved) {
    for (const t of p.topics) {
      topicMap[t] = (topicMap[t] || 0) + 1;
    }
  }
  return Object.entries(topicMap)
    .map(([topic, count]) => ({ topic, count }))
    .sort((a, b) => b.count - a.count);
}
