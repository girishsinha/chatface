import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "ChatFace",
  description: "A chat application for talking to AI persons",
};
import Sidebar from "./components/Sidebar";
import { HistoryProvider } from "./context/ChatHistory";


export default function RootLayout({ children }) {
  return (
    <HistoryProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <div className="flex h-screen">
            <Sidebar />
            {children}
          </div>
        </body>
      </html>
    </HistoryProvider>
  );
}
