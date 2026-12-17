import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NR. | Nonito Ramirez, Software Engineer",
  description:
    "Portfolio of Nonito Ramirez, a software engineer focused on backend development, system integrations, and dependable web applications.",
  openGraph: {
    type: "website",
    locale: "en_PH",
    siteName: "NR.",
    title: "NR. | Nonito Ramirez, Software Engineer",
    description:
      "Portfolio of Nonito Ramirez, a software engineer focused on backend development, system integrations, and dependable web applications.",
  },
  twitter: {
    card: "summary",
    title: "NR. | Nonito Ramirez, Software Engineer",
    description:
      "Portfolio of Nonito Ramirez, a software engineer focused on backend development, system integrations, and dependable web applications.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
