const skills = [
  "Java",
  "Spring Boot",
  "React",
  "Next.js",
  "Angular",
  "MySQL",
  "Git",
];

export default function Skills() {
  return (
    <section className="py-20 bg-white text-center">
      <h2 className="text-3xl font-bold mb-8">Skills</h2>

      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 bg-gray-200 rounded"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
