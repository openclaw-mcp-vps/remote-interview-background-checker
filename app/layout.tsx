import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InterviewVerify – Real-Time Candidate Background Checker",
  description: "Verify candidate backgrounds during video interviews using AI and public data sources. Confidence scores and discrepancy flags for HR managers and startup founders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="38cde518-5217-4f2a-9fa0-1cb2ddbf0e9b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
