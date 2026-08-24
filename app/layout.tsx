import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeSense AI — Home Resource Intelligence",
  description: "Find invisible home resource waste, put a price on it, then automate the proven gaps.",
  openGraph: { title: "HomeSense AI", description: "See waste. Measure impact. Start saving.", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "HomeSense AI", description: "See waste. Measure impact. Start saving.", images: ["/og.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
