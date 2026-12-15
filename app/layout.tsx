import type { Metadata } from "next";
import Header from "@/components/Header";
import { MotionConfig } from "@/components/motion";
import { Footer } from "@/components/Shared";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "BARC Bali | Bali Dog Adoption and Rehabilitation Centre", template: "%s | BARC Bali" },
  description: "BARC rescues, rehabilitates and protects abandoned and injured dogs across Bali, giving them a second chance at life, love and safety.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <MotionConfig reducedMotion="user">
          <div className="topbar"><div><i />100% of donations go directly to the dogs. Registered non-profit in Australia &amp; Indonesia</div></div>
          <Header />
          {children}
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
