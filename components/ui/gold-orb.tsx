export function GoldOrb({ className = "" }: { className?: string }) {
  return (
    <div className={`
      absolute rounded-full pointer-events-none
      bg-[var(--accent-gold)] opacity-[0.07] blur-[120px]
      ${className}
    `} />
  )
}
