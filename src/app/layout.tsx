import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";

export const metadata: Metadata = {
  title: "Crossroads — Meet who you could become",
  description:
    "Stand at your crossroads and talk to three versions of your future self. An AI reflection tool that helps you make today's decisions with the wisdom of hindsight.",
  keywords: ["future self", "decision", "AI", "reflection", "career", "teens", "self-discovery"],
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
    <html lang="en">
      <body className="twilight-bg stars antialiased text-text-primary min-h-screen">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
