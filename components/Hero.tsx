"use client";

import { FaGithub, FaPython } from "react-icons/fa";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-dark px-6 pt-16 pb-20 md:pb-32 flex flex-col items-center">
      <div className="w-full max-w-3xl mx-auto">
        {/* Terminal Simulation */}
        <div className="rounded-lg shadow-lg bg-terminal p-6 mb-8 border border-[#21262d]">
          <pre className="font-mono text-terminal-text text-[1rem] leading-loose">
            <span className="text-terminal-input">$ pip install bootstrapper</span>{"\n"}
            <span className="text-terminal-input">$ bootstrapper create myapp --template fastapi</span>{"\n"}
            <span className="text-terminal-success">
              ✔ Project "myapp" created successfully!
            </span>
          </pre>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-center mb-3">
          Bootstrap Python Projects in Seconds
        </h1>
        <p className="text-lg text-center text-zinc-400 mb-7">
          CLI free forever. Pro web app coming soon.
        </p>
        <div className="flex flex-col md:flex-row justify-center gap-4">
          <Link
            href="https://github.com/Danny26y/python-bootstrapper"
            target="_blank"
            className="btn-primary flex items-center justify-center"
          >
            <FaGithub className="mr-2" />
            View on GitHub
          </Link>
          <Link
            href="https://pypi.org/project/bootstrapper/"
            target="_blank"
            className="btn-primary flex items-center justify-center"
          >
            <FaPython className="mr-2" />
            Install via PyPI
          </Link>
        </div>
      </div>
    </section>
  );
}