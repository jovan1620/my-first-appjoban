"use client";

import Link from "next/link";
import { useState } from "react";

import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = normalizedQuery
    ? projects.filter((project) =>
        `${project.name} ${project.description}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : projects;

  return (
    <>
      <label htmlFor="project-search" className="mb-2 block font-semibold">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by name or description"
        className="mb-8 w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-600"
      />

      {filteredProjects.length === 0 ? (
        <p className="text-gray-600">No projects found.</p>
      ) : (
        <div className="space-y-6">
          {filteredProjects.map((project) => (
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
      )}
    </>
  );
}
