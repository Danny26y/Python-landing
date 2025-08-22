"use client";
import { useState } from "react";
import {
  FaCloudUploadAlt,
  FaUsers,
  FaChartBar,
  FaLock,
  FaDesktop,
  FaCubes,
} from "react-icons/fa";

const proFeatures = [
  {
    icon: <FaCubes className="text-terminal-input" />,
    title: "Premium Templates & Marketplace",
    desc: "Access curated templates and buy/sell custom project starters.",
  },
  {
    icon: <FaUsers className="text-terminal-input" />,
    title: "Team Template Sync & Governance",
    desc: "Share templates, enforce standards, manage permissions.",
  },
  {
    icon: <FaDesktop className="text-terminal-input" />,
    title: "GUI Mode (No CLI Required)",
    desc: "Use a web playground to scaffold projects visually.",
  },
  {
    icon: <FaCloudUploadAlt className="text-terminal-input" />,
    title: "CI/CD & Cloud Deploy Presets",
    desc: "One-click deployment to popular Python clouds.",
  },
  {
    icon: <FaChartBar className="text-terminal-success" />,
    title: "Analytics & Compliance",
    desc: "Track usage, enforce best practices, audit.",
  },
  {
    icon: <FaLock className="text-terminal-success" />,
    title: "Security & Compliance",
    desc: "Enterprise-grade checks for sensitive files and dependencies.",
  },
];

export default function ProWebApp() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-terminal px-6 py-16 md:py-24">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
          Pro Web App <span className="text-terminal-success">(Coming Soon)</span>
        </h2>
        <p className="text-center text-zinc-400 mb-10">
          Unlock advanced templates, governance, analytics, and compliance. Built for teams and serious projects.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {proFeatures.map((f) => (
            <div
              key={f.title}
              className="flex items-start gap-4 bg-dark rounded-lg px-5 py-6 border border-[#21262d] shadow"
            >
              <div className="text-2xl mt-1">{f.icon}</div>
              <div>
                <h3 className="font-semibold mb-1">{f.title}</h3>
                <p className="text-zinc-400 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <form
          className="max-w-lg mx-auto flex flex-col items-center gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <label className="font-semibold text-lg mb-2" htmlFor="waitlist-email">
            Join the Waitlist
          </label>
          <div className="w-full flex gap-2">
            <input
              id="waitlist-email"
              type="email"
              required
              disabled={submitted}
              className="flex-1 px-4 py-2 rounded bg-dark text-light border border-terminal-input font-mono placeholder:text-zinc-500 focus:outline-none"
              placeholder="you@devteam.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button
              type="submit"
              className="btn-primary"
              disabled={submitted}
            >
              {submitted ? "Submitted!" : "Join"}
            </button>
          </div>
          <p className="text-xs text-zinc-500 mt-2">
            Be first to access Pro features. No spam.
          </p>
        </form>
      </div>
    </section>
  );
}