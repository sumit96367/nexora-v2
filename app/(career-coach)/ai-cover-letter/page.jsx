"use client";

import { useEffect, useState } from "react";
import { getCoverLetters } from "@/actions/cover-letter";
import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import { GoldButton } from "@/components/ui/gold-button";
import CoverLetterList from "./_components/cover-letter-list";
import { SectionHeading } from "@/components/ui/section-heading";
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
    <div className="space-y-12 pb-20 pt-10 relative">
      <div className="flex flex-col md:flex-row gap-6 items-start md:items-end justify-between">
        <SectionHeading 
          badge="STRATEGIC COMMUNICATION" 
          title="Cover Letter Vault" 
          center={false} 
        />

        <Link href="/ai-cover-letter/new">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <GoldButton>
              <Plus className="h-5 w-5" />
              Manifest New
            </GoldButton>
          </motion.div>
        </Link>
      </div>

      <CoverLetterList coverLetters={coverLetters} />
    </div>
  );
}