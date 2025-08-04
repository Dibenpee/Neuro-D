import type React from "react";
import Link from "next/link";
import HeaderComponent from "@/components/header-component";
import FooterComponent from "./footer-component";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 w-full border-b bg-[#39A5AD]">
        <HeaderComponent />
      </header>

      <main className="flex-1 pt-[80px]"> {/* Adjust '80px' to your header's height */}
        {children}
      </main>

      <footer className="border-t bg-background">
        <FooterComponent />
      </footer>
    </div>
  );
}
