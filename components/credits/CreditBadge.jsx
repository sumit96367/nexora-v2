"use client";

import { useMemo, useState } from "react";
import { Coins } from "lucide-react";
import CreditHistoryModal from "./CreditHistoryModal";

export default function CreditBadge({ credits, transactions }) {
  const [open, setOpen] = useState(false);
  const total = (credits?.dailyCredits ?? 0) + (credits?.bonusCredits ?? 0) + (credits?.paidCredits ?? 0);

  const colorClass = useMemo(() => {
    if (total <= 1) return "text-red-400 border-red-500/40";
    if (total <= 5) return "text-orange-400 border-orange-500/40";
    return "text-[#C9A84C] border-[#C9A84C]/40";
  }, [total]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-sm min-h-[44px] min-w-[44px] ${colorClass}`}
        title="View credit history"
      >
        <Coins className="w-4 h-4" />
        <span>{total}</span>
      </button>
      <CreditHistoryModal open={open} onOpenChange={setOpen} credits={credits} transactions={transactions} />
    </>
  );
}
