import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const title = "Crossroads — Meet who you could become";
const description =
  "Stand at your crossroad and talk to three versions of your future self. An AI reflection tool that gives you the wisdom of hindsight before you make the choice.";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["future self", "decision", "AI", "reflection", "career", "teens", "self-discovery"],
  authors: [{ name: "Crossroads" }],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Crossroads",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0E0B1A",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="twilight-bg grain antialiased text-text-primary min-h-screen font-sans">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
