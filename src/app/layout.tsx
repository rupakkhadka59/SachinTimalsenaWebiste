import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "Sachin Timalsena – Official Political Website",
  description:
    "Official website of Sachin Timalsena – vision, manifesto, achievements, media and ways to join the movement.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Sachin Timalsena – Vision for a Stronger Tomorrow",
    description:
      "Explore Sachin Timalsena’s political vision, manifesto, achievements and join the movement for a stronger tomorrow.",
    type: "website",
    url: "https://example.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sachin Timalsena – Official Political Website",
    description:
      "Learn about Sachin Timalsena’s policies, vision and work for the people.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-950 antialiased dark:bg-slate-950 dark:text-slate-50">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
