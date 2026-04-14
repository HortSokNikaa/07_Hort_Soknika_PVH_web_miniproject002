import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Provider from "./provider";
import NavbarComponent from "@/components/NavbarComponent";
import { auth } from "./auth";
import toast, { Toaster } from "react-hot-toast";
import { Toast } from "@heroui/react";
import { color } from "framer-motion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "PurelyStore",
  description:
    "Curated skincare, makeup, and fragrance — a student demo storefront.",
};

export default async function RootLayout({ children }) {
  const session = await auth();
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fafafa] text-gray-900">
        <Provider>
          <NavbarComponent session={session} />
          <main className="flex-grow">
             {children}
          </main>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#333',
                color: '#fff',
              },
            }}
          />
          
        </Provider>
       

        
      </body>
    </html>
  );
}
