import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Facebook - connect with friends and the world around you",
  description:
    "Facebook helps you connect and share with the people in your life.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en"> 
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
        </body>
    </html>
  );
}
