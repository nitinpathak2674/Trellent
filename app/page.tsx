import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import ROICalculator from "@/components/ROICalculator";
import LeadForm from "@/components/LeadForm"; 

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Hero />
      <Problem />
      <Solution />
      <ROICalculator />
      <LeadForm />
    </main>
  );
}