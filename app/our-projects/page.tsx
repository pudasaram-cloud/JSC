import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import OurProjects from "@/components/OurProjects";

export const metadata: Metadata = {
  title: "Our Projects | JSC Jayasooriya Suppliers & Constructions",
  description:
    "Working together to deliver quality, trust, and success — Explore JSC Solar Systems Projects and Construction & Development Projects.",
};

export default function OurProjectsPage() {
  return (
    <div className="min-h-dvh bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex flex-col">
        <OurProjects />
      </main>
      <Footer />
    </div>
  );
}
