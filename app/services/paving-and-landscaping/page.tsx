import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Paving from "@/components/services/Paving";

export const metadata: Metadata = {
  title: "Paving and Landscaping | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Transforming Outdoor Spaces with Beauty and Creativity — Durable, stylish, and high-quality interlock paving solutions by JSC.",
};

export default function PavingAndLandscapingPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <Paving />
      </main>
      <Footer />
    </div>
  );
}
