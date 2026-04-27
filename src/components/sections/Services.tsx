'use client';
import {
  ArrowRight,
  Smile,
  Stethoscope,
  Shield,
  Sparkles,
  Award,
  Heart,
  type LucideIcon,
} from 'lucide-react';
import { SERVICES, type IconName } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { useBooking } from '@/components/shared/BookingProvider';

const ICONS: Record<IconName, LucideIcon> = {
  smile: Smile,
  tooth: Stethoscope,
  shield: Shield,
  sparkle: Sparkles,
  award: Award,
  heart: Heart,
  user: Stethoscope,
  star: Stethoscope,
};

export function Services() {
  const { openBooking } = useBooking();

  return (
    <section id="servicios" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Servicios"
          title={
            <>
              Tratamientos completos para <em>toda la familia</em>.
            </>
          }
          subtitle="Cada servicio combina precisión médica con atención profundamente humana — porque cuidar tu sonrisa también es cuidar de ti."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <ScrollReveal key={s.id} delay={Math.min(i, 3) * 0.06}>
                <button
                  type="button"
                  onClick={() => openBooking(s.id)}
                  className="group h-full w-full text-left bg-white border border-[var(--d-navy-10)] rounded-[var(--d-radius-lg)] p-7 flex flex-col gap-3.5 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--d-blue)] hover:shadow-[var(--d-shadow)]"
                >
                  <span
                    className="grid place-items-center w-12 h-12 rounded-[12px] transition-colors"
                    style={{
                      background: 'var(--d-blue-bg)',
                      color: 'var(--d-blue-deep)',
                    }}
                  >
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <h3
                    className="text-[19px] font-semibold"
                    style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                  >
                    {s.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed" style={{ color: 'var(--d-navy-60)' }}>
                    {s.description}
                  </p>
                  <span
                    className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-semibold text-[var(--d-blue)] group-hover:gap-2.5 transition-all"
                    style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                  >
                    Más información <ArrowRight size={14} />
                  </span>
                </button>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
