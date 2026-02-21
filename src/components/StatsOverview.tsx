interface Stats {
  total: number;
  Easy: number;
  Medium: number;
  Hard: number;
}

export default function StatsOverview({ stats }: { stats: Stats }) {
  const items = [
    { label: "Total Solved", value: stats.total, color: "text-accent" },
    { label: "Easy", value: stats.Easy, color: "text-easy" },
    { label: "Medium", value: stats.Medium, color: "text-medium" },
    { label: "Hard", value: stats.Hard, color: "text-hard" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="border border-border rounded-lg p-4 text-center"
        >
          <p className={`text-3xl font-bold ${item.color}`}>{item.value}</p>
          <p className="text-sm text-foreground/60 mt-1">{item.label}</p>
        </div>
      ))}
    </div>
  );
}
