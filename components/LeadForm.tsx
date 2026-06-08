"use client";

import { useState } from "react";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch("/api/lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        whatsapp,
      }),
    });

    const data = await res.json();
    console.log("API RESPONSE:", data);

    alert("Form submitted successfully!");
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong");
  }
};

  return (
    <section className="bg-[#050816] py-24">
      <div className="mx-auto max-w-2xl px-6">
        <h2 className="mb-4 text-center text-4xl font-bold text-cyan-400">
          Get Free Automation Audit
        </h2>

        <p className="mb-10 text-center text-gray-400">
          Enter your details and we’ll show how much revenue you’re losing.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-cyan-500/20 bg-white/5 p-8"
        >
          <div className="mb-4">
            <label className="text-sm text-gray-300">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-700 bg-black/30 p-3 text-white"
              required
            />
          </div>

          <div className="mb-4">
            <label className="text-sm text-gray-300">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-700 bg-black/30 p-3 text-white"
              required
            />
          </div>

          <div className="mb-6">
            <label className="text-sm text-gray-300">WhatsApp</label>
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full rounded-md border border-gray-700 bg-black/30 p-3 text-white"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-cyan-500 py-3 font-semibold text-black hover:bg-cyan-400"
          >
            Get Free Audit
          </button>
        </form>
      </div>
    </section>
  );
}