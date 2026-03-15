export function GoldBadge({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 
      rounded-full border border-[var(--accent-gold-border)] 
      bg-[var(--accent-gold-muted)] text-[var(--accent-gold)] 
      text-label-caps text-xs tracking-widest ${className}`}>
      <span className="w-1 h-1 rounded-full bg-[var(--accent-gold)]" />
      {children}
    </span>
  )
}
