import type { LucideIcon } from 'lucide-react';
import {
  Smile,
  Sparkles,
  Stethoscope,
  Building2,
  MapPin,
  User,
  Award,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type Tone = 'portrait' | 'interior' | 'map' | 'doctor' | 'team';

interface Props {
  label: string;
  tone?: Tone;
  icon?: LucideIcon;
  className?: string;
  initials?: string;
  rounded?: 'inherit' | 'lg' | 'none';
}

const TONE_GRADIENT: Record<Tone, string> = {
  portrait:
    'linear-gradient(140deg, #e6f4fb 0%, #f8f9fa 55%, #fdf6e3 100%)',
  interior:
    'linear-gradient(150deg, #f0f6fa 0%, #e6f4fb 60%, #fffaf0 100%)',
  map:
    'linear-gradient(160deg, #eef5fa 0%, #e6f4fb 50%, #f8f9fa 100%)',
  doctor:
    'linear-gradient(160deg, #eaf3fa 0%, #f7f3ec 100%)',
  team:
    'linear-gradient(155deg, #f1f7fb 0%, #faf6ec 100%)',
};

const TONE_DEFAULT_ICON: Record<Tone, LucideIcon> = {
  portrait: Smile,
  interior: Building2,
  map: MapPin,
  doctor: User,
  team: User,
};

export function Placeholder({
  label,
  tone = 'portrait',
  icon,
  className,
  initials,
  rounded = 'inherit',
}: Props) {
  const Icon = icon ?? TONE_DEFAULT_ICON[tone];
  return (
    <div
      className={cn(
        'relative isolate overflow-hidden flex flex-col items-center justify-center',
        rounded === 'lg' && 'rounded-[var(--d-radius-lg)]',
        className,
      )}
      style={{ background: TONE_GRADIENT[tone] }}
      role="img"
      aria-label={label}
    >
      {/* Soft inner ring */}
      <div
        aria-hidden
        className="absolute inset-3 rounded-[inherit] pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(0,43,77,0.06)' }}
      />
      {/* Centered glyph */}
      <div className="relative z-[1] flex flex-col items-center gap-3 px-6 text-center">
        {initials ? (
          <div
            className="grid place-items-center font-semibold text-[var(--d-navy)] bg-white/70 backdrop-blur-sm border border-[var(--d-navy-10)] rounded-full"
            style={{
              width: 72,
              height: 72,
              fontSize: 24,
              fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
              boxShadow: '0 8px 24px rgba(0,43,77,0.08)',
            }}
          >
            {initials}
          </div>
        ) : (
          <div
            className="grid place-items-center bg-white/75 backdrop-blur-sm border border-[var(--d-navy-10)]"
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              boxShadow: '0 8px 24px rgba(0,43,77,0.08)',
            }}
          >
            <Icon size={26} className="text-[var(--d-blue-deep)]" strokeWidth={1.7} />
          </div>
        )}
        <span
          className="text-[11px] tracking-wider uppercase text-[var(--d-navy-60)] font-medium max-w-[80%]"
          style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
        >
          {label}
        </span>
      </div>
      {/* Top-left highlight */}
      <div
        aria-hidden
        className="absolute -top-12 -left-10 w-48 h-48 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.6), transparent 70%)' }}
      />
      {/* Bottom-right gold glow */}
      <div
        aria-hidden
        className="absolute -bottom-16 -right-10 w-56 h-56 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.18), transparent 70%)' }}
      />
    </div>
  );
}

export const PLACEHOLDER_ICONS = {
  Smile,
  Sparkles,
  Stethoscope,
  Building2,
  MapPin,
  User,
  Award,
};
