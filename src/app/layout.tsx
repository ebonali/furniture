import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A To All Marketing",
  description: "Premium Interior Design and LED Wall Decor",
  icons: {
    icon: "https://i.ibb.co.com/MDm1DJD6/cropped-circle-image1.png",
    shortcut: "https://i.ibb.co.com/MDm1DJD6/cropped-circle-image1.png",
    apple: "https://i.ibb.co.com/MDm1DJD6/cropped-circle-image1.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Anek+Bangla:wght@100..800&family=Raleway:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased text-neutral-900 overflow-x-hidden" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
