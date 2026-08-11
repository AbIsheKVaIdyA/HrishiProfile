import type { Metadata } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hrishi Khandare | Supply Chain Management",
  description:
    "MS Supply Chain Management at UT Dallas. Procurement, supply planning, and operations professional focused on manufacturing, automotive, and material flow. OPT authorized.",
  openGraph: {
    title: "Hrishi Khandare | Supply Chain Management",
    description:
      "Procurement, supply planning, and operations — measurable impact in planning accuracy, cost savings, and on-time execution.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
