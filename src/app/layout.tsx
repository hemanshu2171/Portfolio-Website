import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Hemanshu Kumar · Software Engineer",
    template: "%s · Hemanshu Kumar",
  },
  description:
    "Software engineer building scalable backends, real-time trading systems, and distributed compute with Go, Node.js, Kafka, and Ray.",
  openGraph: {
    title: "Hemanshu Kumar · Software Engineer",
    description:
      "Software engineer building scalable backends, real-time trading systems, and distributed compute with Go, Node.js, Kafka, and Ray.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-base leading-relaxed">
        {children}
      </body>
    </html>
  );
}
