import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LogoForge - AI Logo Generator",
  description: "Create stunning logos in seconds with AI-powered design. Choose your style, colors, and industry to generate professional logo variations instantly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
