'use client';
import { useState } from 'react';
import { Shield, Check } from 'lucide-react';
import { CONTACT, WHATSAPP_FORM_OPTIONS } from '@/data/content';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { WhatsAppIcon } from '@/components/shared/WhatsAppIcon';

interface FormState {
  name: string;
  service: string;
  when: string;
  message: string;
  firstTime: boolean;
}

function compose(form: FormState): string {
  const lines: string[] = [
    `¡Hola Dentarium!${form.name ? ' Soy ' + form.name + '.' : ''}`,
    '',
    `Me gustaría agendar una cita para: *${form.service}*.`,
    `Disponibilidad preferida: ${form.when}.`,
    form.firstTime ? 'Es mi primera vez en la clínica.' : 'Soy paciente recurrente.',
  ];
  if (form.message.trim()) {
    lines.push('', 'Detalle adicional:', form.message.trim());
  }
  lines.push('', '¿Me pueden confirmar disponibilidad? Gracias 🙏');
  return lines.join('\n');
}

export function WhatsappGenerator() {
  const [form, setForm] = useState<FormState>({
    name: '',
    service: 'Consulta general',
    when: 'Esta semana',
    message: '',
    firstTime: true,
  });
  const preview = compose(form);
  const waUrl = `${CONTACT.whatsapp}?text=${encodeURIComponent(preview)}`;

  const inputBase =
    'w-full text-[15px] py-3.5 px-3.5 rounded-[10px] border border-[var(--d-navy-10)] bg-[var(--d-bg)] text-[var(--d-navy)] outline-none transition focus:border-[var(--d-blue)] focus:bg-white focus:shadow-[0_0_0_3px_rgba(0,144,214,0.18)] min-h-12';

  return (
    <section
      id="whatsapp"
      className="section relative overflow-hidden text-white"
      style={{ background: 'linear-gradient(180deg, var(--d-navy) 0%, #00253E 100%)' }}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 80% 100%, rgba(0,144,214,0.28) 0%, transparent 55%), radial-gradient(ellipse at 0% 0%, rgba(212,175,55,0.10) 0%, transparent 55%)',
        }}
      />

      <div className="container-main relative">
        <div style={{ maxWidth: 640 }}>
          <SectionHeader
            onDark
            eyebrow="Contacto rápido"
            title={
              <>
                Genera tu mensaje y <em>envíalo</em> en un toque.
              </>
            }
            subtitle="Completa los campos y armamos por ti el mensaje perfecto. Lo abrimos directamente en WhatsApp para que solo tengas que presionar enviar."
          />
        </div>

        <div className="mt-11 grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14 items-start">
          {/* Form */}
          <div
            className="bg-white text-[var(--d-navy)] rounded-[var(--d-radius-lg)] p-7"
            style={{ boxShadow: 'var(--d-shadow-lg)' }}
          >
            <h3
              className="text-[26px] mb-1.5"
              style={{
                fontFamily: 'var(--d-font-display), Fraunces, serif',
                fontStyle: 'italic',
                fontWeight: 400,
                letterSpacing: '-0.01em',
              }}
            >
              Cuéntanos qué necesitas.
            </h3>
            <p className="text-[13px] mb-5" style={{ color: 'var(--d-navy-60)' }}>
              Toda la información es opcional — solo nos ayuda a responderte mejor.
            </p>

            <Field label="Tu nombre">
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ej. María Rodríguez"
                className={inputBase}
              />
            </Field>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Tratamiento de interés">
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className={inputBase}
                  style={{ appearance: 'none' }}
                >
                  {WHATSAPP_FORM_OPTIONS.services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
              <Field label="¿Cuándo te queda?">
                <select
                  value={form.when}
                  onChange={(e) => setForm({ ...form, when: e.target.value })}
                  className={inputBase}
                  style={{ appearance: 'none' }}
                >
                  {WHATSAPP_FORM_OPTIONS.when.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </Field>
            </div>

            <Field label="¿Algo más que debamos saber? (opcional)">
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tengo dolor en una muela del lado derecho desde el sábado…"
                className={inputBase}
                style={{ minHeight: 80, resize: 'vertical' }}
              />
            </Field>

            <label className="flex items-center gap-2.5 px-3.5 py-3 rounded-[10px] bg-[var(--d-bg)] text-[14px] cursor-pointer mt-2">
              <input
                type="checkbox"
                checked={form.firstTime}
                onChange={(e) => setForm({ ...form, firstTime: e.target.checked })}
              />
              <span>Es mi primera vez en Dentarium</span>
            </label>

            <div className="mt-4 flex items-start gap-2 text-[12px]" style={{ color: 'var(--d-navy-60)' }}>
              <Shield size={14} className="mt-0.5 shrink-0" />
              <span>
                No guardamos tu mensaje. Se envía directamente a WhatsApp desde tu teléfono.
              </span>
            </div>
          </div>

          {/* Preview */}
          <div>
            <div
              className="rounded-[var(--d-radius-lg)] overflow-hidden flex flex-col"
              style={{ boxShadow: 'var(--d-shadow-lg)', minHeight: 420 }}
            >
              <div
                className="flex items-center gap-3 px-4 py-3.5 text-white"
                style={{ background: '#075E54' }}
              >
                <span
                  className="grid place-items-center font-bold"
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 999,
                    background: 'var(--d-blue)',
                    fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                  }}
                >
                  D
                </span>
                <div className="min-w-0">
                  <div
                    className="text-[15px] font-semibold leading-tight"
                    style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
                  >
                    Dentarium
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">en línea · responde en minutos</div>
                </div>
              </div>

              <div className="wa-chat-bg flex-1 flex flex-col p-4 sm:p-5">
                <div className="flex-1" />
                <div
                  className="self-end max-w-[88%] py-3 px-3.5 pb-5 relative whitespace-pre-wrap text-[14px] leading-[1.5]"
                  style={{
                    background: '#DCF8C6',
                    color: '#1B2A2D',
                    borderRadius: '12px 12px 2px 12px',
                    boxShadow: '0 1px 1px rgba(0,0,0,0.08)',
                  }}
                >
                  {preview}
                  <span
                    className="absolute bottom-1.5 right-2.5 text-[10px] flex items-center gap-0.5"
                    style={{ color: 'rgba(0,0,0,0.45)' }}
                  >
                    ahora
                    <Check size={12} strokeWidth={2.5} className="-mr-1.5" />
                    <Check size={12} strokeWidth={2.5} />
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5">
              <a
                className="btn btn-whatsapp w-full"
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon size={20} />
                Enviar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 mb-4">
      <label
        className="text-[13px] font-semibold"
        style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
      >
        {label}
      </label>
      {children}
    </div>
  );
}
