import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
  Target,
  Briefcase,
  Linkedin,
  MessageSquare,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { checkUser } from "@/lib/checkUser";
import CreditBadge from "@/components/credits/CreditBadge";
import { getUserCredits } from "@/actions/credits";
import { db } from "@/lib/prisma";

const Header = async () => {
  const user = await checkUser();
  const isMentor = user?.mentorStatus === "APPROVED";
  const credits = user ? await getUserCredits().catch(() => null) : null;
  const transactions = user
    ? await db.creditTransaction.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 20,
    })
    : [];

  return (
    <header
      className="fixed top-0 w-full z-50 transition-all duration-300"
      style={{
        background: "rgba(10,10,15,0.80)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(201,168,76,0.12)",
      }}
    >
      <nav className="max-w-[1180px] mx-auto px-4 md:px-6 h-[76px] flex items-center justify-between">
        {/* Left: Logo */}
        <Link href="/" className="flex items-center gap-2 group shrink-0">
          <img
            src="/logo2.png?v=2"
            alt="Nexora Logo"
            className="h-40 md:h-40 w-auto object-contain transition-opacity group-hover:opacity-80 drop-shadow-md"
          />
        </Link>

        {/* Center: Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8 absolute left-1/2 -translate-x-1/2">
          <SignedIn>
            <Link href="/dashboard" className="text-sm font-medium text-[#C8C7C0] hover:text-[#C9A84C] transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
            </Link>

            <Link href="/job-tracker" className="text-sm font-medium text-[#C8C7C0] hover:text-[#C9A84C] transition-colors flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5" /> Job Tracker
            </Link>

            {/* Documents Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 text-sm font-medium text-[#C8C7C0] hover:text-[#C9A84C] transition-colors outline-none cursor-pointer">
                <FileText className="w-3.5 h-3.5" /> Documents <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-[200px] p-2 rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#111118] shadow-2xl">
                <DropdownMenuLabel className="text-xs text-[#7A7A8C] uppercase tracking-wider font-semibold px-3 pt-2 pb-1">Creation & Optimization</DropdownMenuLabel>
                <DropdownMenuItem asChild className="rounded-xl cursor-pointer mt-1">
                  <Link href="/resume" className="flex items-center gap-2.5 py-2 px-2 text-[#C8C7C0] hover:text-[#C9A84C]">
                    <FileText className="w-4 h-4 text-[#C9A84C]" /> <span className="text-sm">Build Resume</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                  <Link href="/precision-weaver" className="flex items-center gap-2.5 py-2 px-2 text-[#C8C7C0] hover:text-[#C9A84C]">
                    <Sparkles className="w-4 h-4 text-[#C9A84C]" /> <span className="text-sm">Precision Weaver</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                  <Link href="/ai-cover-letter" className="flex items-center gap-2.5 py-2 px-2 text-[#C8C7C0] hover:text-[#C9A84C]">
                    <PenBox className="w-4 h-4 text-[#C9A84C]" /> <span className="text-sm">Cover Letter</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                  <Link href="/linkedin-optimizer" className="flex items-center gap-2.5 py-2 px-2 text-[#C8C7C0] hover:text-[#C9A84C]">
                    <Linkedin className="w-4 h-4 text-[#C9A84C]" /> <span className="text-sm">LinkedIn Review</span>
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* AI & Guidance Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1.5 text-sm font-medium text-[#C8C7C0] hover:text-[#C9A84C] transition-colors outline-none cursor-pointer">
                <Target className="w-3.5 h-3.5" /> Guidance <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-[220px] p-2 rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#111118] shadow-2xl">
                <DropdownMenuLabel className="text-xs text-[#7A7A8C] uppercase tracking-wider font-semibold px-3 pt-2 pb-1">Coaching & Strategy</DropdownMenuLabel>
                <DropdownMenuItem asChild className="rounded-xl cursor-pointer mt-1">
                  <Link href="/career-roadmap" className="flex items-center gap-2.5 py-2 px-2 text-[#C8C7C0] hover:text-[#C9A84C]">
                    <Target className="w-4 h-4 text-[#C9A84C]" /> <span className="text-sm">Career Roadmap</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                  <Link href="/ai-mentor" className="flex items-center gap-2.5 py-2 px-2 text-[#C8C7C0] hover:text-[#C9A84C]">
                    <MessageSquare className="w-4 h-4 text-[#C9A84C]" /> <span className="text-sm">AI Mentor Chat</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-[rgba(255,255,255,0.05)] mx-2 my-1" />
                <DropdownMenuLabel className="text-xs text-[#7A7A8C] uppercase tracking-wider font-semibold px-3 pt-1 pb-1">Community</DropdownMenuLabel>
                <DropdownMenuItem asChild className="rounded-xl cursor-pointer">
                  <Link href="/mentors" className="flex items-center gap-2.5 py-2 px-2 text-[#C8C7C0] hover:text-[#C9A84C]">
                    <Users className="w-4 h-4 text-[#C9A84C]" /> <span className="text-sm">Human Mentors</span>
                  </Link>
                </DropdownMenuItem>
                {isMentor && (
                  <DropdownMenuItem asChild className="rounded-xl cursor-pointer mt-1 bg-[rgba(201,168,76,0.05)]">
                    <Link href="/mentors/dashboard" className="flex items-center gap-2.5 py-2 px-2 text-[#C9A84C] hover:opacity-80">
                      <UserCheck className="w-4 h-4" /> <span className="text-sm font-bold">Mentor Dashboard</span>
                    </Link>
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>
        </div>

        {/* Right side: Actions & Profile */}
        <div className="flex items-center gap-3 shrink-0">
          <SignedIn>
            {/* Interview Agent - Visible on sm and up */}
            <Link href="/agent" className="hidden sm:block">
              <button className="btn-gold-outline inline-flex items-center gap-2 px-4 py-2 hover:-translate-y-0.5 transition-transform rounded-full text-xs font-bold uppercase tracking-wide">
                <GraduationCap className="w-4 h-4" />
                <span>Interview Agent</span>
              </button>
            </Link>

            <CreditBadge credits={credits} transactions={transactions} />

            <div className="border-l border-[rgba(255,255,255,0.07)] pl-3 h-8 flex items-center">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-8 h-8 border-2 border-[rgba(201,168,76,0.3)] hover:border-[rgba(201,168,76,0.8)] shadow-lg transition-all ring-0",
                    userButtonPopoverCard: "shadow-2xl rounded-2xl border-[rgba(255,255,255,0.07)]",
                    userPreviewMainIdentifier: "font-semibold",
                  },
                }}
              />
            </div>

            {/* Mobile Menu Trigger */}
            <div className="lg:hidden ml-1">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full border border-[rgba(255,255,255,0.07)] text-[#C8C7C0] hover:text-[#C9A84C]">
                    <Menu className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 p-3 rounded-2xl border border-[rgba(255,255,255,0.07)] bg-[#111118] shadow-2xl max-h-[85vh] overflow-y-auto">
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <Link href="/dashboard" className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(201,168,76,0.08)] text-[#C8C7C0] hover:text-[#C9A84C] transition-colors">
                      <LayoutDashboard className="w-5 h-5 text-[#C9A84C]" />
                      <span className="text-[11px] font-semibold text-center">Dashboard</span>
                    </Link>
                    <Link href="/job-tracker" className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-[rgba(255,255,255,0.02)] hover:bg-[rgba(201,168,76,0.08)] text-[#C8C7C0] hover:text-[#C9A84C] transition-colors">
                      <Briefcase className="w-5 h-5 text-[#C9A84C]" />
                      <span className="text-[11px] font-semibold text-center">Job Tracker</span>
                    </Link>
                  </div>

                  <DropdownMenuLabel className="text-xs text-[#7A7A8C] uppercase font-semibold px-2">Documents</DropdownMenuLabel>
                  <Link href="/resume" className="flex items-center gap-3 py-2 px-2 text-sm text-[#C8C7C0] hover:text-[#C9A84C] rounded-lg hover:bg-[rgba(255,255,255,0.02)]"><FileText className="w-4 h-4 text-[#C9A84C]" /> Build Resume</Link>
                  <Link href="/precision-weaver" className="flex items-center gap-3 py-2 px-2 text-sm text-[#C8C7C0] hover:text-[#C9A84C] rounded-lg hover:bg-[rgba(255,255,255,0.02)]"><Sparkles className="w-4 h-4 text-[#C9A84C]" /> Precision Weaver</Link>
                  <Link href="/ai-cover-letter" className="flex items-center gap-3 py-2 px-2 text-sm text-[#C8C7C0] hover:text-[#C9A84C] rounded-lg hover:bg-[rgba(255,255,255,0.02)]"><PenBox className="w-4 h-4 text-[#C9A84C]" /> Cover Letter</Link>
                  <Link href="/linkedin-optimizer" className="flex items-center gap-3 py-2 px-2 text-sm text-[#C8C7C0] hover:text-[#C9A84C] rounded-lg hover:bg-[rgba(255,255,255,0.02)]"><Linkedin className="w-4 h-4 text-[#C9A84C]" /> LinkedIn Review</Link>

                  <DropdownMenuSeparator className="bg-[rgba(255,255,255,0.05)] mx-2 my-2" />

                  <DropdownMenuLabel className="text-xs text-[#7A7A8C] uppercase font-semibold px-2">Guidance</DropdownMenuLabel>
                  <Link href="/career-roadmap" className="flex items-center gap-3 py-2 px-2 text-sm text-[#C8C7C0] hover:text-[#C9A84C] rounded-lg hover:bg-[rgba(255,255,255,0.02)]"><Target className="w-4 h-4 text-[#C9A84C]" /> Career Roadmap</Link>
                  <Link href="/ai-mentor" className="flex items-center gap-3 py-2 px-2 text-sm text-[#C8C7C0] hover:text-[#C9A84C] rounded-lg hover:bg-[rgba(255,255,255,0.02)]"><MessageSquare className="w-4 h-4 text-[#C9A84C]" /> AI Mentor Chat</Link>
                  <Link href="/agent" className="flex items-center gap-3 py-2 px-2 text-sm font-bold text-[#C9A84C] rounded-lg hover:bg-[rgba(201,168,76,0.05)] sm:hidden"><GraduationCap className="w-4 h-4" /> Interview Agent</Link>
                  <Link href="/mentors" className="flex items-center gap-3 py-2 px-2 text-sm text-[#C8C7C0] hover:text-[#C9A84C] rounded-lg hover:bg-[rgba(255,255,255,0.02)]"><Users className="w-4 h-4 text-[#C9A84C]" /> Human Mentors</Link>

                  {isMentor && (
                    <Link href="/mentors/dashboard" className="flex items-center gap-3 py-2 px-2 text-sm font-bold text-[#C9A84C] mt-1 bg-[rgba(201,168,76,0.05)] rounded-lg hover:opacity-80"><UserCheck className="w-4 h-4" /> Mentor Dashboard</Link>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <button className="btn-gold-outline inline-flex items-center gap-2 px-6 py-2.5 hover:scale-105 transition-transform rounded-full text-sm font-semibold">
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
