const roadmap = [
  {
    time: "Now",
    title: "Free CLI",
    desc: "Instant Python project scaffolding with unlimited usage.",
  },
  {
    time: "Next",
    title: "Web Playground",
    desc: "Visual template builder and project generator in browser.",
  },
  {
    time: "Later",
    title: "Bootstrapper Pro",
    desc: "Team management, template marketplace, analytics, compliance.",
  },
];

export default function Roadmap() {
  return (
    <section className="bg-dark px-6 py-14 md:py-20">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Roadmap
        </h2>
        <div className="flex flex-col gap-6">
          {roadmap.map((step, idx) => (
            <div
              key={step.title}
              className="flex items-center gap-5"
            >
              <div className="flex flex-col items-center mr-2">
                <span className={`text-lg font-bold ${
                  idx === 0 ? "text-terminal-success" : "text-terminal-input"
                }`}>
                  {step.time}
                </span>
                {idx < roadmap.length - 1 && (
                  <div className="h-8 w-[2px] bg-terminal-input opacity-40" />
                )}
              </div>
              <div>
                <h3 className="font-semibold text-lg">{step.title}</h3>
                <p className="text-zinc-400">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}