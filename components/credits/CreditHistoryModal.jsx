"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function CreditHistoryModal({ open, onOpenChange, credits, transactions }) {
  const daily = credits?.dailyCredits ?? 0;
  const bonus = credits?.bonusCredits ?? 0;
  const paid = credits?.paidCredits ?? 0;
  const total = daily + bonus + paid;
  const usedDaily = Math.max(0, 10 - daily);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl bg-[#111118] border-[rgba(255,255,255,0.08)] text-[#F0EFE9]">
        <DialogHeader>
          <DialogTitle>Credit Wallet</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-lg bg-[#0A0A0F] p-3"><p className="text-xs text-[#7A7A8C]">Daily</p><p>{daily}</p></div>
            <div className="rounded-lg bg-[#0A0A0F] p-3"><p className="text-xs text-[#7A7A8C]">Bonus</p><p>{bonus}</p></div>
            <div className="rounded-lg bg-[#0A0A0F] p-3"><p className="text-xs text-[#7A7A8C]">Paid</p><p>{paid}</p></div>
          </div>
          <div>
            <p className="text-sm mb-2">Daily credits used: {usedDaily}/10</p>
            <div className="h-2 rounded bg-zinc-800">
              <div className="h-2 rounded bg-[#C9A84C]" style={{ width: `${Math.min(100, usedDaily * 10)}%` }} />
            </div>
          </div>
          <div>
            <p className="text-sm mb-2">Recent transactions</p>
            <div className="max-h-56 overflow-auto space-y-2 pr-1">
              {(transactions || []).map((tx) => (
                <div key={tx.id} className="flex items-center justify-between rounded bg-[#0A0A0F] px-3 py-2 text-sm">
                  <span className="text-[#C8C7C0]">{tx.description}</span>
                  <span className={tx.amount >= 0 ? "text-emerald-400" : "text-red-400"}>
                    {tx.amount >= 0 ? `+${tx.amount}` : tx.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="text-sm text-[#7A7A8C]">Total available: {total}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
