import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed, Rye } from "next/font/google";
import "./globals.css";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-barlow" });
const barlowCond = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-barlow-cond" });
const rye = Rye({ subsets: ["latin"], weight: "400", variable: "--font-rye" });

export const metadata: Metadata = {
  title: "Fit Like a Mother",
  description: "Pelvic floor routine, before every workout.",
  applicationName: "Fit Like a Mother",
  appleWebApp: { capable: true, title: "Fit Like a Mother", statusBarStyle: "black-translucent" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3d7c7d" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1920" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${barlow.variable} ${barlowCond.variable} ${rye.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
