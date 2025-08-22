import { FaDownload, FaTerminal, FaRocket } from "react-icons/fa";

const steps = [
  {
    icon: <FaDownload className="text-xl text-terminal-input" />,
    title: "Install",
    desc: "Get started instantly with pip.",
    code: "$ pip install bootstrapper",
  },
  {
    icon: <FaTerminal className="text-xl text-terminal-input" />,
    title: "Run",
    desc: "Scaffold your Python project in seconds.",
    code: "$ bootstrapper create myapp --template fastapi",
  },
  {
    icon: <FaRocket className="text-xl text-terminal-success" />,
    title: "Build",
    desc: "Start coding, deploy, and go.",
    code: "✔ Project created successfully!",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-dark px-6 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          How It Works
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-8">
          {steps.map((step, idx) => (
            <div
              key={step.title}
              className="flex-1 flex flex-col items-center text-center"
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-zinc-400 mb-2">{step.desc}</p>
              <code className="bg-terminal px-3 py-1 rounded font-mono text-sm text-terminal-text">
                {step.code}
              </code>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}