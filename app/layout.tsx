import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KALNET AI Study Explainer",
  description: "Get instant, student-friendly explanations for any study topic using AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
