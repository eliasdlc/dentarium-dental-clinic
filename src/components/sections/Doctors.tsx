import { DOCTORS } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';
import { Placeholder } from '@/components/shared/Placeholder';

export function Doctors() {
  return (
    <section id="doctores" className="section">
      <div className="container-main">
        <SectionHeader
          eyebrow="Nuestro equipo"
          title={
            <>
              Doctores que <em>escuchan</em> antes de hablar.
            </>
          }
          subtitle="Especialistas dominicanos con formación internacional y un compromiso compartido: hacerte sentir en casa."
        />

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS.map((d, i) => (
            <ScrollReveal key={d.id} delay={i * 0.08}>
              <article className="bg-white rounded-[var(--d-radius-lg)] border border-[var(--d-navy-10)] overflow-hidden h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-[var(--d-shadow)]">
                <Placeholder
                  label={`${d.name} · Retrato`}
                  tone="doctor"
                  initials={d.initials}
                  className="w-full aspect-[4/5]"
                  rounded="none"
                />
                <div className="p-[22px] pb-7">
                  <div
                    className="text-[13px] font-semibold uppercase tracking-[0.04em]"
                    style={{ color: 'var(--d-blue)', fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                  >
                    {d.role}
                  </div>
                  <h4
                    className="mt-1.5 text-[19px] font-semibold"
                    style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                  >
                    {d.name}
                  </h4>
                  <p className="mt-2.5 text-[14px]" style={{ color: 'var(--d-navy-60)' }}>
                    {d.bio}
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
