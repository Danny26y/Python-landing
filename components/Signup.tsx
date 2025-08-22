"use client";
import { useState } from "react";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-terminal px-6 py-14 md:py-20">
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Stay Updated
        </h2>
        <p className="text-zinc-400 mb-6">
          Get notified about new templates and Pro features.
        </p>
        <form
          className="flex flex-col sm:flex-row gap-3 justify-center"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <input
            type="email"
            required
            disabled={submitted}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-2 rounded bg-dark text-light border border-terminal-input font-mono placeholder:text-zinc-500 focus:outline-none"
            placeholder="your@email.com"
          />
          <button
            type="submit"
            className="btn-primary"
            disabled={submitted}
          >
            {submitted ? "Submitted!" : "Sign Up"}
          </button>
        </form>
      </div>
    </section>
  );
}