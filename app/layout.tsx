import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// RELATIVE IMPORT (No @ symbol)
import { CartProvider } from './CartContext';
import CartDrawer from '../components/CartDrawer';
import LocationModal from '../components/LocationModal';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shaheen Foods",
  description: "The gold standard in frozen food.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="bg-white">
        <CartProvider>
          {children}
          <CartDrawer /> 
          <LocationModal />
        </CartProvider>
      </body>
    </html>
  );
}