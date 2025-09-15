import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TopNav from "./components/TopNav";
import Footer from "./components/Footer";
import { Analytics } from '@vercel/analytics/react';
import bg from "@/public/BG.png"
import Image from "next/image";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "gambhir.xyz",
  description: "web-developer",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* <Image src={bg} alt=""
            layout="fill"
            objectFit="cover" 
            quality={100}
            className="relative border-2 -z-10 min-h-full"
          />
          */}

        <div className="lg:mx-40 lg:mt-8 md:mx-32 md:mt-4 mx-4 mt-3">
          <TopNav />
          {children}
          <Analytics />
          <Footer />
        </div>
        {/* <div className="bg-[url('../public/gradient.png')] bg-contain w-full h-10"></div> */}
      </body>
    </html>
  );
}
