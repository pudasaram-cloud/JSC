import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import HouseBuildingConstruction from "@/components/services/HouseBuildingConstruction";

export const metadata: Metadata = {
  title:
    "House & Commercial Building Constructions | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Building Strong Foundations with Quality, Trust, and Excellence — Residential homes, commercial buildings, and custom swimming pools by JSC.",
};

export default function HouseBuildingConstructionPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <HouseBuildingConstruction />
      </main>
      <Footer />
    </div>
  );
}
