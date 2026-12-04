import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Custódio — Digital Investigator · OSINT",
  description: "Digital investigator focused on OSINT, with experience in Python and Linux development.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
