import { cn } from '@/lib/utils';

interface Props {
  size?: number;
  variant?: 'navy' | 'white';
  className?: string;
}

/**
 * Refined geometric mark — rounded square with inset stroke and a subtle tooth glyph.
 * Replaces the prototype's literal "D" letter mark.
 */
export function LogoMark({ size = 34, variant = 'navy', className }: Props) {
  const isWhite = variant === 'white';
  const bg = isWhite ? '#ffffff' : 'var(--d-navy)';
  const fg = isWhite ? 'var(--d-navy)' : '#ffffff';
  const stroke = isWhite ? 'rgba(0,43,77,0.18)' : 'var(--d-gold-soft)';

  return (
    <span
      className={cn('relative grid place-items-center shrink-0', className)}
      style={{
        width: size,
        height: size,
        background: bg,
        color: fg,
        borderRadius: Math.round(size * 0.29),
      }}
      aria-hidden="true"
    >
      <span
        className="absolute pointer-events-none"
        style={{
          inset: Math.max(2, Math.round(size * 0.09)),
          borderRadius: Math.round(size * 0.21),
          border: `1px solid ${stroke}`,
        }}
      />
      <svg
        width={size * 0.55}
        height={size * 0.55}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="relative"
      >
        <path d="M12 2c2.5 0 5 1 5 4 0 1-.3 1.8-.7 2.5C16 9.5 16 11 16 12.5c0 2.5-.7 5.5-2 7.5-.5.7-1.2 1-2 1s-1.3-.4-1.8-1.5C9.7 18 9 16 9 14c0-1-.5-2-1.5-2.5C7 11 6.5 10 6.5 9c0-2.7 2-4 5.5-4z" />
      </svg>
    </span>
  );
}
