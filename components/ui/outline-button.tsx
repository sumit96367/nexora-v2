export function OutlineButton({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`
      inline-flex items-center justify-center gap-2
      px-6 py-3 rounded-full font-medium
      border border-[var(--accent-gold-border)] 
      text-[var(--accent-gold)]
      hover:bg-[var(--accent-gold-muted)]
      transition-all duration-200
      ${className}
    `} {...props}>
      {children}
    </button>
  )
}
