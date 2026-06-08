"use client";

import { useState } from "react";

export default function ROICalculator() {
  const [leads, setLeads] = useState<number>(50);
  const [hours, setHours] = useState<number>(10);

  const monthlyLoss = leads * hours * 20;

  return (
    <section className="bg-[#050816] py-24">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-4 text-center text-4xl font-bold text-cyan-400">
          ROI Calculator
        </h2>

        <p className="mb-12 text-center text-gray-400">
          Discover how much revenue and time your business could save with AI
          automation.
        </p>

        <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-8">
          
          {/* Weekly Leads */}
          <div className="mb-10">
            <div className="mb-3 flex justify-between">
              <span className="font-medium text-white">Weekly Leads</span>
              <span className="font-bold text-cyan-400">{leads}</span>
            </div>

            <input
              type="range"
              min={1}
              max={500}
              value={leads}
              onChange={(e) => setLeads(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Admin Hours */}
          <div className="mb-10">
            <div className="mb-3 flex justify-between">
              <span className="font-medium text-white">
                Admin Hours Per Week
              </span>
              <span className="font-bold text-cyan-400">{hours}</span>
            </div>

            <input
              type="range"
              min={1}
              max={40}
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
              className="w-full cursor-pointer"
            />
          </div>

          {/* Result */}
          <div className="rounded-2xl bg-cyan-500/10 p-6 text-center">
            <p className="text-gray-300">Estimated Monthly Loss</p>

            <h3 className="mt-2 text-5xl font-bold text-cyan-400">
              ₹{monthlyLoss.toLocaleString()}
            </h3>

            <p className="mt-3 text-sm text-gray-400">
              Potential savings achievable through automation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}