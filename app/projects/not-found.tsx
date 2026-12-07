import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-4 text-3xl font-bold">Project not found</h1>
      <p className="mb-6 text-gray-600">
        The project you are looking for does not exist.
      </p>
      <Link href="/" className="text-blue-600 hover:underline">
        Return home
      </Link>
    </main>
  );
}
