import localFont from "next/font/local";
import { site } from "@/lib/site";
import "./globals.css";

const mona = localFont({
  src: "./fonts/MonaSans.woff2",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-mona",
  display: "swap",
});

export const metadata = {
  title: site.title,
  description: site.description,
};

export const viewport = {
  themeColor: "#e3ebf9",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={mona.variable} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        {/* Without JavaScript nothing should stay hidden */}
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;translate:none!important}"}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
