export function GoldButton({ children, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`
      inline-flex items-center justify-center gap-2
      px-8 py-3.5 rounded-full font-medium text-[#09090E]
      bg-gradient-to-r from-[#C9A84C] to-[#E8C96A]
      shadow-[0_4px_24px_rgba(201,168,76,0.3)]
      hover:shadow-[0_6px_32px_rgba(201,168,76,0.5)]
      hover:scale-[1.02] active:scale-[0.99]
      transition-all duration-200 ease-out
      ${className}
    `} {...props}>
      {children}
    </button>
  )
}
