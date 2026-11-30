import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans } from "next/font/google";
import DisclaimerBar from "@/components/DisclaimerBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import References from "@/components/References";
import UsageGuide from "@/components/UsageGuide";
import { SITE_DESC } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PsySeek — A space to understand, a step toward seeking help",
    template: "%s · PsySeek",
  },
  description: SITE_DESC,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#konten"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Lewati ke konten
        </a>
        <DisclaimerBar />
        <Header />
        <main id="konten" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <References />
        <Footer />
        <UsageGuide />
      </body>
    </html>
  );
}
