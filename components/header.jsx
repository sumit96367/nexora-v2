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
  StarsIcon,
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
    <header className="fixed top-0 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl z-50">
      <nav className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Image
            src="/logo2.png"
            alt="Sensai Logo"
            width={180}
            height={48}
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
            priority
          />
        </Link>

        <div className="flex items-center space-x-3 md:space-x-6">
          <SignedIn>
            <Link href="/agent">
              <Button
                variant="default"
                className="hidden md:inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 transition-all font-semibold"
              >
                <GraduationCap className="h-4 w-4" />
                Interview Agent
              </Button>
              <Button variant="ghost" className="md:hidden w-10 h-10 p-0 rounded-full text-emerald-500 hover:bg-emerald-500/10">
                <GraduationCap className="h-5 w-5" />
              </Button>
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="secondary" 
                  className='flex items-center gap-2 rounded-xl bg-slate-800/50 hover:bg-slate-800 text-slate-200 border-border/50 transition-all'
                >
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <span className="hidden sm:inline">Career Tools</span>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl bg-card/95 backdrop-blur-xl border-border/50 shadow-2xl">
                <DropdownMenuItem asChild className="rounded-xl focus:bg-emerald-500 focus:text-white transition-colors cursor-pointer group">
                  <Link href={"/dashboard"} className="flex items-center gap-3 py-2">
                    <LayoutDashboard className="h-4 w-4 group-focus:scale-110 transition-transform" />
                    <span className="font-medium">Industry Insights</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl focus:bg-emerald-500 focus:text-white transition-colors cursor-pointer group">
                  <Link href={"/resume"} className="flex items-center gap-3 py-2">
                    <FileText className="h-4 w-4 group-focus:scale-110 transition-transform" />
                    <span className="font-medium">Build Resume</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl focus:bg-emerald-500 focus:text-white transition-colors cursor-pointer group">
                  <Link href={"/ai-cover-letter"} className="flex items-center gap-3 py-2">
                    <PenBox className="h-4 w-4 group-focus:scale-110 transition-transform" />
                    <span className="font-medium">Cover Letter</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className="rounded-xl focus:bg-emerald-500 focus:text-white transition-colors cursor-pointer group">
                  <Link href={"/mentors"} className="flex items-center gap-3 py-2">
                    <Users className="h-4 w-4 group-focus:scale-110 transition-transform" />
                    <span className="font-medium">Find Mentors</span>
                  </Link>
                </DropdownMenuItem>
                {isMentor && (
                  <div className="mt-1 pt-1 border-t border-border/50">
                    <DropdownMenuItem asChild className="rounded-xl focus:bg-emerald-500 focus:text-white transition-colors cursor-pointer group">
                      <Link href={"/mentors/dashboard"} className="flex items-center gap-3 py-2">
                        <UserCheck className="h-4 w-4 text-emerald-400 group-focus:text-white transition-transform" />
                        <span className="font-bold">Mentor Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>

          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="default" className="rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-6 font-bold shadow-lg shadow-emerald-600/20">
                Sign In
              </Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <div className="flex items-center border-l border-white/10 pl-4 h-8 transition-opacity">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-9 h-9 border-2 border-emerald-500/20 hover:border-emerald-500/50 transition-all",
                    userButtonPopoverCard: "shadow-2xl rounded-2xl border-white/10",
                    userPreviewMainIdentifier: "font-bold",
                  },
                }}
              />
            </div>
          </SignedIn>
        </div>
      </nav>
    </header>
  );
};

export default Header;
