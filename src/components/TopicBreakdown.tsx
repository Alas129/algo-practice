interface TopicStat {
  topic: string;
  count: number;
}

export default function TopicBreakdown({ topics }: { topics: TopicStat[] }) {
  const max = topics[0]?.count || 1;

  return (
    <div className="border border-border rounded-lg p-4">
      <h2 className="font-semibold mb-4">Topics</h2>
      <div className="space-y-3">
        {topics.map(({ topic, count }) => (
          <div key={topic}>
            <div className="flex justify-between text-sm mb-1">
              <span>{topic}</span>
              <span className="text-foreground/50">{count}</span>
            </div>
            <div className="h-2 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all"
                style={{ width: `${(count / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
