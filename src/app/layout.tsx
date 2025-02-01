import React from "react";
import "./globals.css";
import NavBar from "./navBar/NavBar";
import dynamic from "next/dynamic";
import * as Toast from "@radix-ui/react-toast";

const ThemeProvider = dynamic(
  () =>
    import("./providers/themeProvider").then((module) => module.ThemeProvider),
  {
    ssr: true,
  }
);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>HotchPooch</title>
      </head>
      <body>
        <Toast.Provider>
          <ThemeProvider>
            <NavBar />
            <Toast.Viewport className="ToastViewport" />
            {children}
          </ThemeProvider>
        </Toast.Provider>
      </body>
    </html>
  );
}
