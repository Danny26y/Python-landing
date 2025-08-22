export default function HeroSection() {
  return (
    <section className="flex flex-col items-center justify-center py-20 bg-blue-600 text-white">
      <h1 className="text-5xl font-bold mb-4">Python CLI Bootstrapper</h1>
      <p className="mb-8 text-xl max-w-lg text-center">
        Instantly scaffold robust Python CLI apps. Modern, opinionated, and ready to deploy.
      </p>
      <a
        href="https://github.com/Danny26y/python-landing"
        className="px-6 py-3 bg-white text-blue-600 rounded shadow-lg font-semibold hover:bg-blue-50 transition"
      >
        View on GitHub
      </a>
    </section>
  );
}