import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section className="mt-10">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center">Mes projets</h2>

    <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((p, index) => (
          <article key={index} className="p-6 border rounded shadow-sm hover:shadow-md transition">
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-600">{p.description}</p>
          </article>
        ))}
      </section>
    </section>
  );
}