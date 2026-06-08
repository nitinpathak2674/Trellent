export default function Solution() {
  const steps = [
    {
      title: "Audit",
      description:
        "We identify the bottlenecks draining your time and revenue.",
    },
    {
      title: "Architecture",
      description:
        "We build custom AI and automation workflows connecting your tools.",
    },
    {
      title: "Autopilot",
      description:
        "Your systems run 24/7 while you focus on growth.",
    },
  ];

  return (
    <section className="bg-black py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-16 text-center text-4xl font-bold">
          How Trellent Works
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="rounded-2xl border border-purple-500/20 bg-white/5 p-8"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 font-bold text-black">
                {index + 1}
              </div>

              <h3 className="mb-4 text-2xl font-semibold">
                {step.title}
              </h3>

              <p className="text-gray-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}