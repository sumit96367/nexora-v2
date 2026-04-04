"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Link from "next/link";

export default function InsufficientCreditsModal({ open, onOpenChange, needed = 5 }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#111118] border-[rgba(255,255,255,0.08)] text-[#F0EFE9]">
        <DialogHeader>
          <DialogTitle>You're out of credits</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 text-sm text-[#C8C7C0]">
          <p>You need {needed} credits to start a mock interview.</p>
          <ul className="space-y-1">
            <li>- Complete profile for +15</li>
            <li>- Complete onboarding for +20</li>
            <li>- Return tomorrow for +10 daily reset</li>
          </ul>
          <Link href="/onboarding" className="inline-flex items-center justify-center rounded-lg bg-[#C9A84C] text-black px-4 py-2 font-medium min-h-[44px]">
            Complete profile for +15 credits
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
