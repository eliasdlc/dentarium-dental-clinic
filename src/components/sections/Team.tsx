'use client';
import { useState } from 'react';
import { TEAM_GROUPS } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Placeholder } from '@/components/shared/Placeholder';
import { cn } from '@/lib/utils';

export function Team() {
  const [activeId, setActiveId] = useState<typeof TEAM_GROUPS[number]['id']>('doctores');
  const active = TEAM_GROUPS.find((g) => g.id === activeId)!;

  return (
    <section
      id="equipo"
      className="section relative"
      style={{ background: 'var(--d-bg-2)' }}
    >
      <div className="container-main">
        <SectionHeader
          eyebrow="Conoce al equipo"
          title={
            <>
              Las personas detrás de tu <em>sonrisa</em>.
            </>
          }
          subtitle="Más de 13 personas trabajando juntas para que tu visita sea cómoda, segura y, sobre todo, humana."
        />

        <div
          role="tablist"
          aria-label="Filtros de equipo"
          className="mt-8 inline-flex bg-white border border-[var(--d-navy-10)] rounded-full p-1.5 gap-1 max-w-full overflow-x-auto"
        >
          {TEAM_GROUPS.map((g) => {
            const isActive = g.id === activeId;
            return (
              <button
                key={g.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(g.id)}
                className={cn(
                  'px-5 py-2.5 rounded-full text-[14px] font-semibold transition-colors whitespace-nowrap',
                  isActive
                    ? 'bg-[var(--d-navy)] text-white'
                    : 'text-[var(--d-navy-60)] hover:text-[var(--d-navy)]',
                )}
                style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
              >
                {g.label}{' '}
                <span className={cn('ml-1', isActive ? 'text-white/55' : 'opacity-55')}>
                  {g.members.length}
                </span>
              </button>
            );
          })}
        </div>

        <div
          className={cn(
            'mt-9 grid gap-5',
            'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
          )}
        >
          {active.members.map((m, i) => (
            <ScrollReveal key={m.name} delay={Math.min(i, 3) * 0.05}>
              <article className="bg-white rounded-[var(--d-radius-lg)] border border-[var(--d-navy-10)] overflow-hidden h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--d-shadow)]">
                <Placeholder
                  label={m.name}
                  tone="team"
                  initials={m.initials}
                  className="w-full aspect-square"
                  rounded="none"
                />
                <div className="p-[18px] pb-6">
                  <div
                    className="text-[12px] font-semibold uppercase tracking-[0.06em]"
                    style={{
                      color: 'var(--d-blue)',
                      fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                    }}
                  >
                    {m.role}
                  </div>
                  <h4
                    className="mt-1 text-[17px] font-semibold"
                    style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                  >
                    {m.name}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.55]" style={{ color: 'var(--d-navy-60)' }}>
                    {m.bio}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
