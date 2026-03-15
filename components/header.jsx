import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  ChevronDown,
  LayoutDashboard,
  FileText,
  PenBox,
  GraduationCap,
  Users,
  UserCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { checkUser } from "@/lib/checkUser";

const Header = async () => {
  const user = await checkUser();
  const isMentor = user?.mentorStatus === "APPROVED";

  return (
    <header
      className="fixed top-0 w-full z-50"
      style={{
        background: "rgba(10,10,15,0.80)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
      }}
    >
      <nav className="max-w-[1180px] mx-auto px-6 h-[72px] flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src="/logo2.png"
            alt="Nexora Logo"
            width={160}
            height={42}
            className="h-9 w-auto object-contain transition-opacity group-hover:opacity-80"
            priority
          />
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3 md:gap-5">
          <SignedIn>
            {/* Interview Agent */}
            <Link href="/agent" className="hidden md:block">
              <button
                className="btn-gold-outline inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                Interview Agent
              </button>
            </Link>

            {/* Career Tools dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="flex items-center gap-2 text-sm rounded-full px-4 py-2 border border-[rgba(255,255,255,0.07)] hover:border-[rgba(201,168,76,0.3)] hover:text-[#C9A84C] text-[#7A7A8C] transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Career Tools</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 p-2 rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#111118] shadow-2xl"
              >
                {[
                  { href: "/dashboard", icon: LayoutDashboard, label: "Industry Insights" },
                  { href: "/resume", icon: FileText, label: "Build Resume" },
                  { href: "/ai-cover-letter", icon: PenBox, label: "Cover Letter" },
                  { href: "/mentors", icon: Users, label: "Find Mentors" },
                ].map(({ href, icon: Icon, label }) => (
                  <DropdownMenuItem key={href} asChild className="rounded-xl cursor-pointer group">
                    <Link
                      href={href}
                      className="flex items-center gap-3 py-2.5 px-3 text-[#7A7A8C] hover:text-[#C9A84C] transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="text-sm font-medium">{label}</span>
                    </Link>
                  </DropdownMenuItem>
                ))}

                {isMentor && (
                  <div className="mt-1 pt-1 border-t border-[rgba(255,255,255,0.06)]">
                    <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                      <Link
                        href="/mentors/dashboard"
                        className="flex items-center gap-3 py-2.5 px-3 text-[#C9A84C] hover:opacity-80 transition-opacity"
                      >
                        <UserCheck className="w-3.5 h-3.5" />
                        <span className="text-sm font-bold">Mentor Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User avatar */}
            <div className="border-l border-[rgba(255,255,255,0.07)] pl-4 h-8 flex items-center">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8 border-2 border-[rgba(201,168,76,0.3)] hover:border-[rgba(201,168,76,0.6)] transition-all ring-0",
                    userButtonPopoverCard: "shadow-2xl rounded-2xl border-[rgba(255,255,255,0.07)]",
                    userPreviewMainIdentifier: "font-semibold",
                  },
                }}
              />
            </div>
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="btn-gold-outline inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold">
                Sign In
              </button>
            </SignInButton>
          </SignedOut>
        </div>
      </nav>
    </header>
  );
};

export default Header;
