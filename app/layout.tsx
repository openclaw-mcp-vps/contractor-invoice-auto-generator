import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitInvoice – Generate Invoices from GitHub Commits",
  description: "Automatically generate professional invoices from your GitHub commits. Perfect for freelance developers billing clients."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="74e3355d-b00a-40e1-97f4-33bbc1d09c5a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
