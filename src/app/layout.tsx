import React, { Suspense } from "react";
import "./globals.css";
import NavBar from "./navBar/NavBar";
import dynamic from "next/dynamic";

const ThemeProvider = dynamic(
  () =>
    import("./providers/themeProvider").then((module) => module.ThemeProvider),
  {
    ssr: false,
  }
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <ThemeProvider>
            <NavBar />
            {children}
          </ThemeProvider>
        </Suspense>
      </body>
    </html>
  );
}
