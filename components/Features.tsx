import {
  SiFlask,
  SiFastapi,
  SiDjango,
  SiPython,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";

const features = [
  {
    icon: <SiFlask className="text-flask" />,
    title: "Flask",
    desc: "Instant Flask app scaffolding.",
  },
  {
    icon: <SiFastapi className="text-fastapi" />,
    title: "FastAPI",
    desc: "Modern API starter, typed routes.",
  },
  {
    icon: <SiDjango className="text-django" />,
    title: "Django",
    desc: "Ready-to-go Django projects.",
  },
  {
    icon: <FaCode className="text-terminal-input" />,
    title: "Click & Argparse",
    desc: "CLI skeletons for scripts and tools.",
  },
  {
    icon: <SiPython className="text-terminal-text" />,
    title: "Python Best Practices",
    desc: "Auto-generated README, .env, lint, tests.",
  },
];

export default function Features() {
  return (
    <section className="bg-dark px-6 py-14 md:py-20">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Free CLI Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-terminal rounded-lg px-6 py-8 flex flex-col items-center shadow border border-[#21262d]"
            >
              <div className="mb-4 text-3xl">{f.icon}</div>
              <h3 className="font-semibold mb-2 text-lg">{f.title}</h3>
              <p className="text-zinc-400 text-center">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}