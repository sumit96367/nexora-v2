"use client";

import { useEffect, useState } from "react";
import { getCoverLetters } from "@/actions/cover-letter";
import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import CoverLetterList from "./_components/cover-letter-list";
import { motion } from "motion/react";

export default function CoverLetterPage() {
  const [coverLetters, setCoverLetters] = useState([]);

  useEffect(() => {
    const fetchLetters = async () => {
      const data = await getCoverLetters();
      setCoverLetters(data);
    };
    fetchLetters();
  }, []);

  return (
    <div className="space-y-12 pb-20 pt-10 px-4">
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
        <div>
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             className="flex items-center gap-3 text-emerald-500 mb-2"
           >
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-[4px]">Strategic Communication</span>
           </motion.div>
           <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
             Cover <span className="text-emerald-500">Letter</span> Vault
           </h1>
        </div>

        <Link href="/ai-cover-letter/new">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl h-16 px-10 font-black flex items-center gap-3 shadow-2xl shadow-emerald-900/20 transition-all border-none text-lg">
              <Plus className="h-6 w-6" />
              Manifest New
            </Button>
          </motion.div>
        </Link>
      </div>

      <CoverLetterList coverLetters={coverLetters} />
    </div>
  );
}