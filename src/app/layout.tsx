import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "UMBRA | The Haunted Maze",
  description: "Experience the ultimate horror at UMBRA. Live actors, themed rooms, and special effects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${oswald.variable} font-sans antialiased bg-black text-white overflow-x-hidden`} suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
