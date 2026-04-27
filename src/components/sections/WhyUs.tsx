import { Heart, Shield, Sparkles, User, Award, type LucideIcon } from 'lucide-react';
import { WHY_FEATURES, type IconName } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Placeholder } from '@/components/shared/Placeholder';

const ICONS: Record<IconName, LucideIcon> = {
  heart: Heart,
  shield: Shield,
  sparkle: Sparkles,
  user: User,
  smile: Heart,
  tooth: Heart,
  award: Award,
  star: Heart,
};

export function WhyUs() {
  return (
    <section id="por-que" className="section bg-white">
      <div className="container-main">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div>
            <SectionHeader
              eyebrow="Por qué Dentarium"
              title={
                <>
                  Precisión médica con <em>trato cálido</em>.
                </>
              }
              subtitle="No somos solo otra clínica. Somos el lugar donde nuestros pacientes encuentran tranquilidad — desde el momento en que cruzan la puerta."
            />
            <div className="mt-9 grid gap-7">
              {WHY_FEATURES.map((f, i) => {
                const Icon = ICONS[f.icon];
                return (
                  <ScrollReveal key={f.title} delay={i * 0.05}>
                    <div className="grid grid-cols-[48px_1fr] gap-[18px]">
                      <div
                        className="relative w-12 h-12 rounded-[12px] grid place-items-center text-white"
                        style={{ background: 'var(--d-navy)' }}
                      >
                        <span
                          aria-hidden
                          className="absolute inset-1 rounded-[8px] pointer-events-none"
                          style={{ border: '1px solid var(--d-gold-soft)' }}
                        />
                        <Icon size={20} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h4
                          className="text-[17px] font-semibold"
                          style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                        >
                          {f.title}
                        </h4>
                        <p
                          className="mt-1 text-[14.5px] leading-[1.55]"
                          style={{ color: 'var(--d-navy-60)' }}
                        >
                          {f.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          <ScrollReveal delay={0.1} direction="right">
            <div className="relative w-full max-w-[520px] mx-auto" style={{ aspectRatio: '1 / 1' }}>
              <Placeholder
                label="Instalaciones modernas · Sala de espera"
                tone="interior"
                className="w-full h-full rounded-[var(--d-radius-lg)]"
              />
              <div
                className="absolute bottom-6 left-6 bg-white rounded-[var(--d-radius)] p-3.5 px-4 flex items-center gap-3"
                style={{ boxShadow: 'var(--d-shadow-lg)' }}
              >
                <span
                  className="grid place-items-center w-[38px] h-[38px] rounded-[10px]"
                  style={{ background: 'var(--d-blue-bg)', color: 'var(--d-blue-deep)' }}
                >
                  <Award size={18} />
                </span>
                <div>
                  <div
                    className="text-[14px] font-semibold"
                    style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                  >
                    Certificación ADO
                  </div>
                  <div className="text-[12px] mt-0.5" style={{ color: 'var(--d-navy-60)' }}>
                    Asociación Dominicana de Odontología
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
