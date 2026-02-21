import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-accent">
          Algo Practice
        </Link>
        <div className="flex items-center gap-6">
          <Link
            href="/problems"
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            Problems
          </Link>
          <a
            href="https://github.com/Alas129/algo-practice"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  );
}
