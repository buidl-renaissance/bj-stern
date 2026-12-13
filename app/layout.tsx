import type { Metadata } from "next";
import { Newsreader, Outfit } from "next/font/google";
import StyledComponentsRegistry from "@/app/registry";
import { BIOGRAPHY } from "@/lib/published";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bj-stern.vercel.app"),
  title: "BJ Stern — Fine Artist",
  description: `${BIOGRAPHY[0]} Studio: Russell Industrial Center, Building 2, unit 2-323, 1600 Clay Street, Detroit, MI 48211.`,
  openGraph: {
    title: "BJ Stern — Fine Artist",
    description: BIOGRAPHY[0],
    images: ["/images/self-portrait.jpeg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <StyledComponentsRegistry>{children}</StyledComponentsRegistry>
      </body>
    </html>
  );
}
