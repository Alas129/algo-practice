"use client";

import { useState, useMemo } from "react";
import ProblemCard from "./ProblemCard";
import { ProblemMeta } from "@/lib/problems";

export default function ProblemsListClient({
  problems,
}: {
  problems: ProblemMeta[];
}) {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState<string>("All");
  const [topic, setTopic] = useState<string>("All");

  const allTopics = useMemo(() => {
    const set = new Set<string>();
    problems.forEach((p) => p.topics.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [problems]);

  const filtered = useMemo(() => {
    return problems.filter((p) => {
      if (difficulty !== "All" && p.difficulty !== difficulty) return false;
      if (topic !== "All" && !p.topics.includes(topic)) return false;
      if (
        search &&
        !p.title.toLowerCase().includes(search.toLowerCase()) &&
        !p.number.toString().includes(search)
      )
        return false;
      return true;
    });
  }, [problems, search, difficulty, topic]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search problems..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-card border border-border rounded-lg px-3 py-2 text-sm placeholder:text-foreground/40 focus:outline-none focus:border-accent"
        />
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="bg-card border border-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-accent"
        >
          <option value="All">All Topics</option>
          {allTopics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <p className="text-sm text-foreground/50 mb-4">
        {filtered.length} problem{filtered.length !== 1 ? "s" : ""}
      </p>
      <div className="grid gap-3">
        {filtered.map((p) => (
          <ProblemCard key={p.slug} problem={p} />
        ))}
      </div>
    </div>
  );
}
