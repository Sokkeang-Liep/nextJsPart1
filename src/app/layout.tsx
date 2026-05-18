import type { Metadata } from "next";
import {Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavBarComponent } from "./components/Navigation/NavBar";
import { FooterComponent } from "./components/Navigation/FooterComponent";



const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Project App",
  description: "Generated Next Js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (


    
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        
          <NavBarComponent/>
        
        {children}
        
          <FooterComponent/>
        
        
      </body>
    </html>
  );
}
