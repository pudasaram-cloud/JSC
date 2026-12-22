import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hbp from "@/components/house-and-building-projects/hbp";

export const metadata: Metadata = {
  title:
    "House & Building Projects | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Explore JSC construction and civil development projects including the Hokandara Drain Project (PRDA / SLLDC), commercial structures, and residential builds.",
};

export default function HouseAndBuildingProjectsPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <Hbp />
      </main>
      <Footer />
    </div>
  );
}
