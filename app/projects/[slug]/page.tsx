import { Suspense } from "react";
import { notFound } from "next/navigation";

import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

async function ProjectDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">{project.name}</h1>
      <p className="text-gray-600">{project.description}</p>
      <FavoriteButton />
    </>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Suspense fallback={<p className="text-gray-600">Loading project...</p>}>
        <ProjectDetails params={params} />
      </Suspense>
    </main>
  );
}
