const colors = {
  Easy: "bg-easy/15 text-easy",
  Medium: "bg-medium/15 text-medium",
  Hard: "bg-hard/15 text-hard",
} as const;

export default function DifficultyBadge({
  difficulty,
}: {
  difficulty: "Easy" | "Medium" | "Hard";
}) {
  return (
    <span
      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${colors[difficulty]}`}
    >
      {difficulty}
    </span>
  );
}
