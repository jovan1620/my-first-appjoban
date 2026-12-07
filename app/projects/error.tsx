"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-4 text-3xl font-bold">Unable to load this project</h1>
      <p className="mb-6 text-gray-600">{error.message}</p>
      <button
        type="button"
        onClick={retry}
        className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
      >
        Try again
      </button>
    </main>
  );
}
