export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-4">
      <h1 className="text-4xl font-bold mb-4">
        Hi, I'm Sharanya 👋
      </h1>

      <p className="text-xl text-gray-600 mb-6">
        Full Stack Engineer | Java • Spring Boot • React • Next.js
      </p>

      <div className="flex gap-4">
        <a
          href="https://github.com/SharanyaShambu"
          target="_blank"
          className="px-6 py-2 bg-black text-white rounded"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/sharanya-shambu"
          target="_blank"
          className="px-6 py-2 border border-black rounded"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
