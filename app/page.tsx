
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="text-4xl font-bold mb-6">
        Hello, my name is Jovan Pangan
      </h1>

      <p className="text-gray-600 text-lg leading-relaxed mb-4">
        I am an IT student who is interested in technology,
        programming, and web development.
      </p>

      <p className="text-gray-600 text-lg leading-relaxed mb-8">
        I enjoy learning new skills and creating applications
        that can help solve real-world problems.
      </p>

      <Link
        href="/projects"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        See my projects →
      </Link>
    </main>
  );
}
