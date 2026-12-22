import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SteelWorks from "@/components/services/SteelWorks";

export const metadata: Metadata = {
  title: "Steel Works | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Strength, Precision, and Durability in Every Steel Structure — Prefabricated buildings, building erection, roofing works, gutter systems, and custom steel fabrication.",
};

export default function SteelWorksPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <SteelWorks />
      </main>
      <Footer />
    </div>
  );
}
