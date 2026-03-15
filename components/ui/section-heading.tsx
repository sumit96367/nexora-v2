import { GoldBadge } from "./gold-badge"

interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export function SectionHeading({ badge, title, subtitle, center = true }: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-4 ${center ? 'items-center text-center' : ''}`}>
      {badge && <GoldBadge>{badge}</GoldBadge>}
      <h2 className="text-display-lg text-[var(--text-primary)] max-w-2xl">{title}</h2>
      {subtitle && (
        <p className="text-body-lg text-[var(--text-muted)] max-w-xl">{subtitle}</p>
      )}
    </div>
  )
}
