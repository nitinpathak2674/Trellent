export default function Problem() {
  return (
    <section className="bg-[#050816] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-16 text-center text-4xl font-bold">
          Are you currently...
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-cyan-500/20 bg-white/5 p-8">
            <h3 className="mb-4 text-xl font-semibold">
              Replying to leads hours after they contact you?
            </h3>
            <p className="text-gray-400">
              Businesses can lose qualified prospects when response times are slow.
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-white/5 p-8">
            <h3 className="mb-4 text-xl font-semibold">
              Manually moving data from emails to spreadsheets?
            </h3>
            <p className="text-gray-400">
              Repetitive admin work drains valuable team productivity.
            </p>
          </div>

          <div className="rounded-2xl border border-cyan-500/20 bg-white/5 p-8">
            <h3 className="mb-4 text-xl font-semibold">
              Losing high-paying clients because systems are too slow?
            </h3>
            <p className="text-gray-400">
              Delays create friction that impacts revenue and customer trust.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}