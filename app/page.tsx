"use client";

import Link from "next/link";

const stats = [
  { label: "Questions", value: "10,000+" },
  { label: "Students", value: "50K+" },
  { label: "Topics", value: "120+" },
  { label: "Success Rate", value: "94%" },
];

const features = [
  {
    icon: "✓",
    title: "Instant Feedback",
    desc: "Know immediately if your answer is right or wrong with detailed explanations.",
  },
  {
    icon: "📈",
    title: "Track Progress",
    desc: "Monitor your score and performance across Physics, Chemistry, and Maths.",
  },
  {
    icon: "📚",
    title: "JEE Focused",
    desc: "Questions curated from previous JEE papers and expert-crafted mock tests.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 max-w-7xl mx-auto border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl">
            JEEPrep
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Start Practice
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 pt-16 pb-24">
        <div className="text-center max-w-4xl mx-auto">
          {/* Title */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            JEE Practice Platform
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Practice mock questions and test your knowledge across Physics,
            Chemistry, and Mathematics — with instant feedback and smart
            progress tracking.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/dashboard"
              className="px-8 py-4 bg-blue-600 text-white font-bold text-base rounded hover:bg-blue-700"
            >
              Start Practice
            </Link>
            <Link
              href="/JEE_Sample_Questions.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-gray-600 text-gray-300 font-semibold text-base rounded hover:bg-gray-800"
            >
              View Sample Questions
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gray-800 rounded-xl p-5 text-center border border-gray-700"
            >
              <div className="text-3xl font-extrabold text-white">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mt-20 grid md:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-2xl mb-4">
                {f.icon}
              </div>
              <h3 className="text-white font-bold text-base mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="mt-20 text-center">
          <div className="bg-gray-800 rounded-2xl p-10 border border-gray-700">
            <h2 className="text-3xl font-extrabold text-white mb-3">
              Ready to crack JEE?
            </h2>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Start practicing now with 10 expert-curated questions across
              all major topics.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white font-bold text-base rounded hover:bg-blue-700"
            >
              Start Practice Now
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-gray-500 text-sm">
        © 2025 JEEPrep · Built for aspiring engineers
      </footer>
    </div>
  );
}
