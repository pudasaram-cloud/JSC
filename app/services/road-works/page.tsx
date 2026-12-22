import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import RoadWorks from "@/components/services/RoadWorks";

export const metadata: Metadata = {
  title: "Road Works | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Building Strong Roads for Better Connectivity and Progress — Earth works, sub-base, asphalt premix, drain systems, concrete roads, interlock paving, and kerb systems.",
};

export default function RoadWorksPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <RoadWorks />
      </main>
      <Footer />
    </div>
  );
}
