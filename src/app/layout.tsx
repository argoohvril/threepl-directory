import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3PL Directory — Find the Best 3PL for Your Business",
  description:
    "Browse 100 SMB-focused 3PL providers in North America. Search by category, specialization, and features to find the perfect logistics partner.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
