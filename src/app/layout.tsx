import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Alya Hana Tamira 🌸 | Official Fan Page",
  description: "Website super gemas untuk Alya Hana Tamira yang lucu dan menggemaskan! 💕",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
