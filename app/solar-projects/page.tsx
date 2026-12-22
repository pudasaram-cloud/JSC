import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SolarProjects from "@/components/solar-projects/SolarProjects";

export const metadata: Metadata = {
  title: "Solar Projects | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Explore JSC utility-scale ground-mounted solar construction projects including the Thirappane 6.74 MW Solar Project for Sunray Solar (Pvt) Ltd.",
};

export default function SolarProjectsPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <SolarProjects />
      </main>
      <Footer />
    </div>
  );
}
