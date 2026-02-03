import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "E-Commerce Engineer | Future-Ready Portfolio",
  description: "High-performance e-commerce engineering for the next generation of commerce.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased bg-void-black text-white selection:bg-neon-teal selection:text-void-black`}
      >
        {children}
      </body>
    </html>
  );
}
