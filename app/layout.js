import { Geist, Geist_Mono, Michroma } from "next/font/google";
import "./globals.css";
import Navbar from "@/Component/Navbar";
import { ThemeProvider } from "@/context/ThemeContext";
import { MailProvider } from "@/components/mail/MailProvider";
import Footer from "./HomePage/Footer";
import Backdrop from "@/components/three/Backdrop";

// Michroma config
const michroma = Michroma({
  weight: "400", // Michroma usually only has 400 weight
  subsets: ["latin"],
  variable: "--font-michroma", // Match this with your CSS variable
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Swetha J | Full Stack Web Developer",
  description:
    "Portfolio of Swetha J, Full Stack Web Developer working with WordPress, React and Spring Boot.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${michroma.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          <Backdrop />
          <Navbar />
          <MailProvider>{children}</MailProvider>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
