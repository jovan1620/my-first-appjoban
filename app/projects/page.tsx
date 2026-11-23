
export const metadata = {
  title: "Projects | Jovan Pangan",
};

const projects = [
  {
    id: 1,
    name: "FoodGo App",
    description: "A mobile food ordering application built using Flutter.",
  },
  {
    id: 2,
    name: "Pet Records Management",
    description: "A web application for managing pet information and records.",
  },
  {
    id: 3,
    name: "Personal Portfolio Website",
    description: "A personal website built using Next.js and Tailwind CSS.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">
        My Projects
      </h1>

      <div className="space-y-6">
        {projects.map((project) => (
          <div
            key={project.id}
            className="border rounded-lg p-5 shadow-sm"
          >
            <h2 className="text-xl font-semibold mb-2">
              {project.name}
            </h2>

            <p className="text-gray-600">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
