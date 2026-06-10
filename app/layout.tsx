import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IVY | Creative Storyteller",
  description:
    "An immersive portfolio foundation for IVY: creative storytelling, design, video production, and AI creation."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
