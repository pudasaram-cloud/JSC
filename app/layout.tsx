import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JSC | Jayasooriya Suppliers & Constructions (Pvt) Ltd",
  description:
    "Building Excellence Through Quality & Trust — Quality construction materials, reliable building solutions, and solar energy systems.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-zinc-900">
        {children}
      </body>
    </html>
  );
}
