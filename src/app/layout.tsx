import type { Metadata } from "next";
import { Geist, Geist_Mono, M_PLUS_Rounded_1c } from "next/font/google";
import "./globals.css";
import { GoogleTagManager } from "@next/third-parties/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const mPlusRounded = M_PLUS_Rounded_1c({
  weight: ["300", "400", "500", "700"],
  variable: "--font-m-plus-rounded",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s | malvageee",
    default: "Home",
  },
  description:
    "包丁を置いてキーボードを握った元日本料理人。現在はスマートキャンプで開発チームリーダー。",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/malvageee/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
  },
  openGraph: {
    images: ["/malvageee/icon.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      {process.env.NODE_ENV === "production" && (
        <GoogleTagManager gtmId="GTM-XYZ" />
      )}
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${mPlusRounded.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
