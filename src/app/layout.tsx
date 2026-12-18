import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inspro — Frontend Inspiration Vault",
  description:
    "Curate and organize frontend development inspirations by purpose, Git repository, live URL, category, and description.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
