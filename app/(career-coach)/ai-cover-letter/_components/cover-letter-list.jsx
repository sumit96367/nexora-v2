"use client";

import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Eye, Trash2, Calendar, Briefcase } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { deleteCoverLetter } from "@/actions/cover-letter";
import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldBadge } from "@/components/ui/gold-badge";

export default function CoverLetterList({ coverLetters }) {
  const router = useRouter();

  const handleDelete = async (id) => {
    try {
      await deleteCoverLetter(id);
      toast.success("Cover letter successfully extracted from vault.");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Extraction failed.");
    }
  };

  if (!coverLetters?.length) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <GlassCard className="p-16 text-center flex flex-col items-center justify-center">
          <p className="text-[#7A7A8C] text-lg font-medium">
            The tactical vault is currently empty. Initialize a new cover letter to begin your conquest.
          </p>
        </GlassCard>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-6">
      {coverLetters.map((letter, index) => (
        <motion.div
          key={letter.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <GlassCard className="relative overflow-hidden group p-8">
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 relative z-10">
              <div className="flex-1 space-y-4">
                <GoldBadge>Strategic Asset</GoldBadge>

                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F0EFE9] group-hover:text-[#C9A84C] transition-colors">
                  {letter.jobTitle} <span className="text-[#7A7A8C] text-xl ml-2 font-normal">@ {letter.companyName}</span>
                </h3>
                
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2 text-[#7A7A8C] text-sm">
                    <Calendar className="w-4 h-4 text-[#C9A84C]" />
                    {format(new Date(letter.createdAt), "PPP")}
                  </div>
                  <div className="flex items-center gap-2 text-[#7A7A8C] text-sm">
                    <Briefcase className="w-4 h-4 text-[#C9A84C]" />
                    Technical Role fit
                  </div>
                </div>

                <p className="text-[#C8C7C0] text-sm leading-relaxed line-clamp-2 max-w-3xl">
                  {letter.jobDescription}
                </p>
              </div>

              <div className="flex items-center gap-4 xl:border-l border-[rgba(255,255,255,0.06)] xl:pl-8 justify-end">
                <button
                  onClick={() => router.push(`/ai-cover-letter/${letter.id}`)}
                  className="w-12 h-12 flex items-center justify-center rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] text-[#7A7A8C] hover:text-[#C9A84C] hover:border-[#C9A84C] hover:bg-[rgba(201,168,76,0.1)] transition-all"
                >
                  <Eye className="h-5 w-5" />
                </button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <button 
                      className="w-12 h-12 flex items-center justify-center rounded-xl bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] text-[#7A7A8C] hover:text-[#F87171] hover:border-[#F87171] hover:bg-[rgba(248,113,113,0.1)] transition-all"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </AlertDialogTrigger>
                  <AlertDialogContent className="bg-[#111119] border-[rgba(255,255,255,0.07)] rounded-[2rem] p-8">
                    <AlertDialogHeader>
                      <AlertDialogTitle className="font-display text-2xl font-bold text-[#F0EFE9]">Decommission Asset?</AlertDialogTitle>
                      <AlertDialogDescription className="text-[#7A7A8C]">
                        This tactical asset for <span className="text-[#F0EFE9] font-semibold">{letter.jobTitle}</span> will be permanently purged from the vault. This protocol cannot be reversed.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="mt-8 gap-4">
                      <AlertDialogCancel className="rounded-xl border border-[rgba(255,255,255,0.07)] bg-transparent text-[#F0EFE9] hover:bg-[rgba(255,255,255,0.05)] h-12 px-6">Abort Protocol</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(letter.id)}
                        className="rounded-xl bg-[#F87171] hover:bg-red-500 text-[#09090E] h-12 font-bold border-none px-6"
                      >
                        Confirm Purge
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}