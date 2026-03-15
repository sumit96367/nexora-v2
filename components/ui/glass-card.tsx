export function GlassCard({ children, className = "", hover = true }: { children: React.ReactNode, className?: string, hover?: boolean }) {
  return (
    <div className={`
      rounded-2xl border border-[var(--border-default)] 
      bg-[var(--bg-surface)] p-8 
      ${hover ? `transition-all duration-300 
        hover:border-[var(--accent-gold-border)] 
        hover:shadow-[0_0_30px_var(--accent-gold-glow)]` : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}
