import { getProblems } from "@/lib/problems";
import ProblemsListClient from "@/components/ProblemsListClient";

export const metadata = {
  title: "Problems | Algo Practice",
};

export default function ProblemsPage() {
  const problems = getProblems();

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Problems</h1>
      <ProblemsListClient problems={problems} />
    </div>
  );
}
