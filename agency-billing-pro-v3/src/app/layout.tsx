import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Agency Billing Pro | KaliNova AI", description: "Internal agency billing and financial management" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
