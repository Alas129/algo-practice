export default function TopicTag({ topic }: { topic: string }) {
  return (
    <span className="text-xs bg-accent/10 text-accent px-2 py-0.5 rounded">
      {topic}
    </span>
  );
}
