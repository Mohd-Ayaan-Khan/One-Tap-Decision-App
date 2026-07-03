import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Tap Decision",
  description: "A local-first decision memory app for tracking choices and outcomes.",
  manifest: "/manifest.webmanifest"
};

export const viewport: Viewport = {
  themeColor: "#1f7a6b",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
