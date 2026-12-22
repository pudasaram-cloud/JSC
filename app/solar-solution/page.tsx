import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Solar from "@/components/Solar";

export const metadata: Metadata = {
  title:
    "Solar Systems | Ground-Mounted (Tracker & Standard) | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Solar Energy Solutions for a Sustainable Future — Comprehensive solar system design, ground-mounted arrays, installation, and maintenance by JSC.",
};

export default function SolarSolutionPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <Solar />
      </main>
      <Footer />
    </div>
  );
}
