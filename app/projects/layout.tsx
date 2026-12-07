import type { ReactNode } from "react";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="mx-auto max-w-3xl px-6 pt-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Jovan&apos;s Projects
        </p>
      </header>
      {children}
    </>
  );
}
