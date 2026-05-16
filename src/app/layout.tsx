import type { Metadata } from "next";
import "./globals.css";
import { UserProvider } from "@/context/UserContext";

export const metadata: Metadata = {
  title: "CredLane — AI-Powered Talent Verification",
  description: "Get verified. Get hired. CredLane assesses, validates, and showcases your real skills to employers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 antialiased">
        <UserProvider>{children}</UserProvider>
      </body>
    </html>
  );
}
