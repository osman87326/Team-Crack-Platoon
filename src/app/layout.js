import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "../components/SmoothScroll";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Team Crack Platoon | Rajshahi's 1st Formula Student Team",
  description: "Team Crack Platoon is Rajshahi's first and pioneering Formula Student team, established to push the boundaries of automotive engineering and innovation. We design, build, and race high-performance electric vehicles.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
