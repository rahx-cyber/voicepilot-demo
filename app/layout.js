import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://voicepilot.example.com"),
  title: {
    default: "VoicePilot — Your AI Employee That Never Misses a Customer",
    template: "%s | VoicePilot",
  },
  description:
    "VoicePilot is the AI receptionist that answers every call, qualifies leads, books appointments, and works around the clock — so your business never misses a customer again.",
  keywords: [
    "AI receptionist",
    "AI phone answering service",
    "virtual receptionist",
    "appointment booking automation",
    "never miss a call",
    "VoicePilot",
  ],
  openGraph: {
    title: "VoicePilot — Your AI Employee That Never Misses a Customer",
    description:
      "VoicePilot answers calls, qualifies leads, books appointments and works 24/7 for your business.",
    url: "https://voicepilot.example.com",
    siteName: "VoicePilot",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VoicePilot — Your AI Employee That Never Misses a Customer",
    description:
      "VoicePilot answers calls, qualifies leads, books appointments and works 24/7 for your business.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
