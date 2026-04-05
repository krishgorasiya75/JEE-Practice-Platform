import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JEE Practice Platform",
  description: "Practice mock questions and test your knowledge for JEE",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen animated-bg antialiased">{children}</body>
    </html>
  );
}
