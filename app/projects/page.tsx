
import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects | Jovan Pangan",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        My Projects
      </h1>

      <div className="space-y-6">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="block rounded-lg border p-5 shadow-sm hover:border-blue-600"
          >
            <h2 className="mb-2 text-xl font-semibold">{project.name}</h2>
            <p className="text-gray-600">{project.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
