import { TESTIMONIALS } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

export function Testimonials() {
  return (
    <section
      id="testimonios"
      className="section"
      style={{ background: 'var(--d-bg-2)' }}
    >
      <div className="container-main">
        <SectionHeader
          align="center"
          eyebrow="Lo que dicen nuestros pacientes"
          title={
            <>
              Reseñas <em>reales</em> de gente real.
            </>
          }
          maxTitleWidth="720px"
        />

        <div className="mt-11 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.08}>
              <article className="bg-white rounded-[var(--d-radius-lg)] border border-[var(--d-navy-10)] p-7 flex flex-col gap-4 h-full">
                <div
                  className="text-[14px]"
                  aria-label={`${t.stars} estrellas`}
                  style={{ color: 'var(--d-gold)', letterSpacing: 2 }}
                >
                  {'★'.repeat(t.stars)}
                </div>
                <blockquote
                  className="m-0 text-[17px] leading-[1.5]"
                  style={{
                    fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                    fontWeight: 500,
                  }}
                >
                  {t.parts.map((p, idx) =>
                    p.highlight ? (
                      <span
                        key={idx}
                        className="font-semibold"
                        style={{
                          background: 'var(--d-blue-bg)',
                          color: 'var(--d-blue-deep)',
                          padding: '0 4px',
                          borderRadius: 3,
                        }}
                      >
                        {p.text}
                      </span>
                    ) : (
                      <span key={idx}>{p.text}</span>
                    ),
                  )}
                </blockquote>
                <div className="mt-auto flex gap-3 items-center pt-2">
                  <span
                    className="grid place-items-center text-white font-semibold text-[14px]"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 999,
                      background: 'var(--d-navy)',
                      fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                    }}
                  >
                    {t.initials}
                  </span>
                  <div>
                    <div
                      className="font-semibold text-[14px]"
                      style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                    >
                      {t.name}
                    </div>
                    <div className="text-[12px]" style={{ color: 'var(--d-navy-60)' }}>
                      {t.meta}
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.25}>
          <div
            className="mt-9 mx-auto flex flex-wrap items-center justify-center gap-6 px-7 py-[22px] bg-white rounded-full border border-[var(--d-navy-10)]"
            style={{ maxWidth: 720 }}
          >
            <div
              className="flex items-center gap-1.5 text-[28px] font-bold"
              style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
            >
              4.9
              <span style={{ color: 'var(--d-gold)', fontSize: 18, letterSpacing: 2 }}>★★★★★</span>
            </div>
            <div className="text-[14px]" style={{ color: 'var(--d-navy-60)' }}>
              Promedio en{' '}
              <strong style={{ color: 'var(--d-navy)' }}>320+ reseñas verificadas</strong> de Google
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
