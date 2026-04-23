  import type { Metadata } from "next";
  import { Nunito,Karla,Poppins } from "next/font/google";
  import Nav from "./components/nav";
import "./globals.css";
import SessionWrapper from "./SessionWrapper";
import { WatchlistProvider } from "./context/WatchlistContext";

  const nunito = Nunito({
    variable: "--font-Nunito",
    subsets: ["latin"],
    weight: ["200", "300", "500", "600"],
  });
  const pop = Poppins({
    variable: "--font-Poppins",
    subsets: ["latin"],
    weight: [ "100","200","500", "300", "700"],
  });

  const karl = Karla({
    variable: "--font-karla",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
  });


  export const metadata: Metadata = {
    title: "Fical",
    description: "Fical",
  };

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en" >
        <body className={`${nunito.variable} ${karl.variable} ${pop.variable} min-h-screen bg-gradient-to-b from-[#0f0a0a] via-[#1a1111] to-[#2a1717]`} >
          <SessionWrapper>
            <WatchlistProvider>
          <Nav/>
           {children}
            </WatchlistProvider>
           </SessionWrapper>

          
        </body>
      </html>
    );
  }
