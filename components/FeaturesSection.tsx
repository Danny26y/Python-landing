const features = [
  {
    title: 'Fast CLI Scaffolding',
    description: 'Bootstrap Python CLI projects with zero configuration using best practices.',
  },
  {
    title: 'Built-In Testing',
    description: 'Ready-to-go pytest configuration ensures your code is always reliable.',
  },
  {
    title: 'Type Safety',
    description: 'Enjoy type hints, mypy integration, and smart autocompletion out of the box.',
  },
  {
    title: 'Easy Deployment',
    description: 'Seamless packaging for PyPI. Ship your CLI as a pip-installable tool.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 px-4 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-10">Features</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="rounded-xl shadow p-6 bg-gray-50">
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-700">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}