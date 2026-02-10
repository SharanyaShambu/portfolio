const projects = [
  {
    title: "Hospital Management System",
    description:
      "Full-stack hospital system using Spring Boot microservices and Angular.",
    tech: "Spring Boot, Microservices, Angular, MySQL",
  },
  {
    title: "Leaf Disease Detection",
    description:
      "CNN-based plant leaf disease detection using Flask and Python.",
    tech: "Python, CNN, Flask",
  },
  {
    title: "Doctor Portfolio Website",
    description:
      "Freelance portfolio website built using Next.js.",
    tech: "Next.js, Tailwind CSS",
  },
];

export default function Projects() {
  return (
    <section className="py-20 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-10">Projects</h2>

      <div className="max-w-4xl mx-auto grid gap-6 px-4">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-white p-6 rounded shadow text-left"
          >
            <h3 className="text-xl font-semibold">
              {project.title}
            </h3>
            <p className="text-gray-600 mt-2">
              {project.description}
            </p>
            <p className="text-sm text-gray-500 mt-2">
              {project.tech}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
