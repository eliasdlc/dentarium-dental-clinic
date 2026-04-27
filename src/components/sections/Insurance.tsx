import { ARS_LIST } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ScrollReveal } from '@/components/shared/ScrollReveal';

export function Insurance() {
  return (
    <section
      id="ars"
      className="section"
      style={{
        background:
          'linear-gradient(180deg, var(--d-white) 0%, var(--d-bg) 100%)',
      }}
    >
      <div className="container-main">
        <SectionHeader
          align="center"
          className="mx-auto max-w-[760px]"
          eyebrow="Aseguradoras y ARS"
          title={
            <>
              Trabajamos con tu <em>seguro de salud</em>.
            </>
          }
          subtitle={
            <span className="mx-auto block text-center">
              Aceptamos las principales ARS del país. Llámanos antes de tu cita
              y verificamos tu cobertura sin compromiso.
            </span>
          }
          maxTitleWidth="680px"
        />

        <div
          className="mt-10 rounded-(--d-radius-lg) border border-(--d-navy-10) p-4 sm:p-6"
          style={{
            background:
              'linear-gradient(150deg, rgba(255,255,255,0.95) 0%, rgba(238,245,250,0.9) 100%)',
            boxShadow: 'var(--d-shadow-sm)',
          }}
        >
          <div
            className="grid gap-3.5 sm:gap-4"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            }}
          >
            {ARS_LIST.map((a, i) => (
              <ScrollReveal key={a.name} delay={Math.min(i, 6) * 0.05}>
                <article
                  className="group h-full rounded-(--d-radius) border border-(--d-navy-10) bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-(--d-blue) hover:shadow-(--d-shadow)"
                  style={{ minHeight: 110 }}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className="grid place-items-center shrink-0 text-white font-bold"
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 12,
                        background:
                          'linear-gradient(155deg, var(--d-navy) 0%, var(--d-navy-soft) 100%)',
                        fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                        fontSize: 13,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {a.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3
                        className="font-bold text-[16px] leading-snug wrap-break-word"
                        style={{
                          fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                          color: 'var(--d-navy)',
                          letterSpacing: '-0.01em',
                        }}
                      >
                        {a.name}
                      </h3>
                      <p
                        className="mt-2 inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] wrap-break-word"
                        style={{
                          color: 'var(--d-blue-deep)',
                          borderColor: 'var(--d-blue-tint)',
                          background: 'var(--d-blue-bg)',
                        }}
                      >
                        {a.tag}
                      </p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="mt-7 flex justify-center">
          <p
            className="w-full max-w-[760px] rounded-(--d-radius) border border-(--d-navy-10) px-5 py-4 text-center text-[14px] leading-relaxed sm:text-[15px]"
            style={{
              color: 'var(--d-navy-60)',
              background: 'var(--d-white)',
              boxShadow: 'var(--d-shadow-sm)',
            }}
          >
            ¿No ves tu ARS?{' '}
            <strong
              className="text-(--d-navy)"
              style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
            >
              Contáctanos
            </strong>{' '}
            — trabajamos con planes adicionales y ofrecemos pago directo con
            descuento.
          </p>
        </div>
      </div>
    </section>
  );
}
