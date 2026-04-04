import { Inter, Playfair_Display } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { ScrollProgressBar } from "@/components/ui/scroll-progress-bar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Nexora — AI Career Coach",
  icons: {
    icon: "/logo2.png",
    shortcut: "/favicon.ico",
    apple: "/logo2.png",
  },
  description: "Advance your career with AI-powered guidance, interview preparation, and resume optimization.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#09090E",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider appearance={{ baseTheme: "dark" }}>
      <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
        <body className={inter.className}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {/* Scroll progress bar */}
            <ScrollProgressBar />

            {/* Subtle grain texture overlay */}
            <div className="grain-overlay" aria-hidden="true" />

            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />

            {/* Luxury Footer */}
            <footer className="relative bg-[#080810] border-t border-[rgba(201,168,76,0.12)] py-16 z-[45]">
              <div className="max-w-[1180px] mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  {/* Logo + tagline */}
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <img
                      src="/logo2.png?v=2"
                      alt="Nexora Logo"
                      className="h-20 md:h-20 w-auto object-contain"
                    />
                    <p className="text-sm text-[#7A7A8C] font-display italic">
                      Architecting the future of careers.
                    </p>
                  </div>

                  {/* Links */}
                  <nav className="flex items-center gap-8 text-sm text-[#7A7A8C]">
                    {[
                      { href: "/dashboard", label: "Dashboard" },
                      { href: "/resume", label: "Resume" },
                      { href: "/mentors", label: "Mentors" },
                      { href: "/agent", label: "Interview" },
                    ].map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="hover:text-[#C9A84C] transition-colors duration-200"
                      >
                        {link.label}
                      </a>
                    ))}
                  </nav>
                </div>

                <div className="mt-12 pt-8 border-t border-[rgba(255,255,255,0.04)] flex flex-col md:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-[#7A7A8C] uppercase tracking-widest">
                    © {new Date().getFullYear()} Nexora. All rights reserved.
                  </p>
                  <p className="text-xs text-[#7A7A8C] font-display italic">
                    Made with care by <span className="text-[#C9A84C]">Sumit</span>
                  </p>
                </div>
              </div>
            </footer>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
