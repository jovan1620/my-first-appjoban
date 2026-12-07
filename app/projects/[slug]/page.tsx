import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Keep the class demo delay so the loading screen can be seen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("The project could not be loaded. Please try again.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-4 text-3xl font-bold">{project.name}</h1>
      <p className="mb-8 text-gray-600">{project.description}</p>
      <Link href="/projects" className="text-blue-600 hover:underline">
        Back to projects
      </Link>
    </main>
  );
}
