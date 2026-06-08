export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-purple-500/10 to-black" />

      <div className="relative z-10 max-w-5xl px-6 text-center">
        <p className="mb-4 uppercase tracking-[0.3em] text-cyan-400">
          TRELLENT
        </p>

        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          Stop Losing Money
          <br />
          to Manual Tasks.
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg text-gray-300">
          Trellent builds invisible, automated systems that capture leads,
          route data, and run your operations 24/7.
          Scale your excellence without scaling your payroll.
        </p>

        <button className="mt-10 rounded-full bg-cyan-500 px-8 py-4 font-semibold text-black transition hover:scale-105">
          Get Your Custom Automation Plan
        </button>
      </div>
    </section>
  );
}