"use client";

import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { Edit2, Eye, Trash2, Calendar, Building2, Briefcase } from "lucide-react";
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
import { Button } from "@/components/ui/button";
import { deleteCoverLetter } from "@/actions/cover-letter";
import { motion } from "motion/react";

export default function CoverLetterList({ coverLetters }) {
  const router = useRouter();

  const handleDelete = async (id) => {
    try {
      await deleteCoverLetter(id);
      toast.success("Cover letter safely extracted from vault.");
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
        className="bg-card/40 backdrop-blur-3xl p-16 rounded-[48px] border border-white/5 text-center shadow-2xl"
      >
        <p className="text-slate-400 text-lg font-medium">
          The tactical vault is currently empty. Initialize a new cover letter to begin your conquest.
        </p>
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
          className="group bg-card/20 backdrop-blur-xl p-8 rounded-[40px] border border-white/5 shadow-xl hover:shadow-emerald-500/5 transition-all duration-500 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-700" />
          
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 relative z-10">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3 text-emerald-500">
                 <div className="bg-emerald-500/20 h-0.5 w-6 rounded-full" />
                 <span className="text-[10px] font-black uppercase tracking-[3px]">Strategic Asset</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-black text-white tracking-tighter group-hover:text-emerald-400 transition-colors">
                {letter.jobTitle} <span className="text-slate-500 text-xl font-medium ml-2">@ {letter.companyName}</span>
              </h3>
              
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
                  <Calendar className="w-4 h-4 text-emerald-500/50" />
                  {format(new Date(letter.createdAt), "PPP")}
                </div>
                <div className="flex items-center gap-2 text-slate-500 text-sm font-bold">
                  <Briefcase className="w-4 h-4 text-emerald-500/50" />
                  Technical Role fit
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed line-clamp-2 font-medium max-w-3xl">
                {letter.jobDescription}
              </p>
            </div>

            <div className="flex items-center gap-4 border-l border-white/5 pl-8 md:min-w-[150px] justify-end">
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "rgba(16,185,129,0.1)" }}
                whileTap={{ scale: 0.9 }}
                onClick={() => router.push(`/ai-cover-letter/${letter.id}`)}
                className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-emerald-500 shadow-xl transition-all"
              >
                <Eye className="h-6 w-6" />
              </motion.button>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <motion.button 
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(239,68,68,0.1)" }}
                    whileTap={{ scale: 0.9 }}
                    className="w-14 h-14 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-red-500 shadow-xl transition-all"
                  >
                    <Trash2 className="h-6 w-6" />
                  </motion.button>
                </AlertDialogTrigger>
                <AlertDialogContent className="bg-slate-900 border-white/10 rounded-[32px] p-8">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="text-2xl font-black text-white tracking-tighter">Decommission Asset?</AlertDialogTitle>
                    <AlertDialogDescription className="text-slate-400 font-medium">
                      This tactical asset for <span className="text-white font-bold">{letter.jobTitle}</span> will be permanently purged from the vault. This protocol cannot be reversed.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter className="mt-8 gap-4">
                    <AlertDialogCancel className="rounded-xl bg-white/5 border-white/10 text-white hover:bg-white/10 h-12">Abort Protocol</AlertDialogCancel>
                    <AlertDialogAction
                      onClick={() => handleDelete(letter.id)}
                      className="rounded-xl bg-red-600 hover:bg-red-500 text-white h-12 font-black border-none"
                    >
                      Confirm Purge
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}