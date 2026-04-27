'use client';
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ArrowLeft,
  ArrowRight,
  Check,
  Calendar,
  Shield,
  Smile,
  Sparkles,
  Award,
  Heart,
  type LucideIcon,
} from 'lucide-react';
import {
  BOOKING_SERVICES,
  BOOKING_SLOTS,
  BOOKING_TAKEN_SLOTS,
  CONTACT,
  type IconName,
} from '@/data/content';
import { cn } from '@/lib/utils';

const SERVICE_ICONS: Record<IconName, LucideIcon> = {
  smile: Smile,
  tooth: Calendar, // unused for booking but keeps map exhaustive
  shield: Shield,
  sparkle: Sparkles,
  award: Award,
  heart: Heart,
  user: Calendar,
  star: Calendar,
};

const DOWS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'] as const;
const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] as const;

interface BookingDay {
  id: string;
  dow: string;
  num: number;
  mo: string;
  disabled: boolean;
}

interface FormData {
  service: string | null;
  day: string | null;
  slot: string | null;
  name: string;
  phone: string;
  email: string;
  notes: string;
  firstTime: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  preselectedServiceId?: string;
}

const STEP_TITLES = [
  '¿Qué tratamiento necesitas?',
  'Elige fecha y hora',
  'Tus datos',
  'Confirma tu cita',
];

const TOTAL_STEPS = 4;

export function BookingModal({ open, onClose, preselectedServiceId }: Props) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState<FormData>({
    service: preselectedServiceId ?? null,
    day: null,
    slot: null,
    name: '',
    phone: '',
    email: '',
    notes: '',
    firstTime: true,
  });

  // Reset when re-opened
  useEffect(() => {
    if (open) {
      setStep(0);
      setDone(false);
      setData((d) => ({ ...d, service: preselectedServiceId ?? d.service }));
    }
  }, [open, preselectedServiceId]);

  // Esc to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') reset();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Generate next 14 days from today (Sundays disabled)
  const days = useMemo<BookingDay[]>(() => {
    const out: BookingDay[] = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dow = d.getDay();
      out.push({
        id: d.toISOString().slice(0, 10),
        dow: DOWS[dow],
        num: d.getDate(),
        mo: MONTHS[d.getMonth()],
        disabled: dow === 0,
      });
    }
    return out;
  }, [open]);

  if (!open || typeof document === 'undefined') return null;

  const selectedService = BOOKING_SERVICES.find((s) => s.id === data.service);
  const selectedDay = days.find((d) => d.id === data.day);

  const canNext = (): boolean => {
    if (step === 0) return !!data.service;
    if (step === 1) return !!data.day && !!data.slot;
    if (step === 2) return data.name.trim().length > 0 && data.phone.trim().length > 0;
    return true;
  };

  function reset() {
    setStep(0);
    setDone(false);
    setData({
      service: null,
      day: null,
      slot: null,
      name: '',
      phone: '',
      email: '',
      notes: '',
      firstTime: true,
    });
    onClose();
  }

  function submit() {
    setDone(true);
  }

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-title"
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
      style={{
        background: 'rgba(0, 31, 63, 0.55)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        animation: 'dFadeIn 0.2s ease',
      }}
      onClick={reset}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-[540px] flex flex-col overflow-hidden"
        style={{
          maxHeight: '92vh',
          borderRadius: 'var(--d-radius-lg) var(--d-radius-lg) 0 0',
          animation: 'dSlideUp 0.3s cubic-bezier(0.2,0.8,0.2,1)',
        }}
      >
        <style>{`
          @keyframes dFadeIn { from { opacity: 0; } to { opacity: 1; } }
          @keyframes dSlideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          @keyframes dPop { 0% { transform: scale(0.4); opacity: 0; } 60% { transform: scale(1.1); } 100% { transform: scale(1); opacity: 1; } }
          @media (min-width: 700px) {
            .booking-card { border-radius: var(--d-radius-lg) !important; }
          }
        `}</style>

        {/* Head */}
        <div className="flex items-center justify-between gap-3 px-6 py-5 border-b border-[var(--d-navy-10)]">
          <h3
            id="booking-title"
            className="text-[18px] font-semibold"
            style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
          >
            {done ? '¡Cita solicitada!' : STEP_TITLES[step]}
          </h3>
          <button
            onClick={reset}
            aria-label="Cerrar"
            className="grid place-items-center w-9 h-9 rounded-full bg-[var(--d-bg)] hover:bg-[var(--d-navy)] hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 overflow-y-auto flex-1">
          {!done && (
            <div className="flex gap-2 mb-6" aria-label={`Paso ${step + 1} de ${TOTAL_STEPS}`}>
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'flex-1 h-1 rounded-full transition-colors',
                    i < step
                      ? 'bg-[var(--d-blue)]'
                      : i === step
                        ? 'bg-[var(--d-navy)]'
                        : 'bg-[var(--d-navy-10)]',
                  )}
                />
              ))}
            </div>
          )}

          {done ? (
            <SuccessView data={data} selectedService={selectedService} selectedDay={selectedDay} />
          ) : step === 0 ? (
            <ServiceStep
              value={data.service}
              onChange={(id) => setData({ ...data, service: id })}
            />
          ) : step === 1 ? (
            <DayStep
              days={days}
              dayValue={data.day}
              slotValue={data.slot}
              onDay={(id) => setData({ ...data, day: id, slot: null })}
              onSlot={(s) => setData({ ...data, slot: s })}
            />
          ) : step === 2 ? (
            <ContactStep data={data} onChange={(patch) => setData({ ...data, ...patch })} />
          ) : (
            <ConfirmStep data={data} selectedService={selectedService} selectedDay={selectedDay} />
          )}
        </div>

        {/* Foot */}
        {!done ? (
          <div className="px-6 py-4 border-t border-[var(--d-navy-10)] flex items-center justify-between gap-3">
            {step > 0 ? (
              <button className="btn btn-ghost btn-sm" onClick={() => setStep(step - 1)}>
                <ArrowLeft size={14} /> Atrás
              </button>
            ) : (
              <span />
            )}
            {step < TOTAL_STEPS - 1 ? (
              <button
                className="btn btn-primary"
                disabled={!canNext()}
                onClick={() => setStep(step + 1)}
              >
                Continuar <ArrowRight size={14} />
              </button>
            ) : (
              <button className="btn btn-primary" onClick={submit}>
                <Check size={16} strokeWidth={3} /> Confirmar cita
              </button>
            )}
          </div>
        ) : (
          <div className="px-6 py-4 border-t border-[var(--d-navy-10)]">
            <button className="btn btn-primary w-full" onClick={reset}>
              Listo
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

/* ---------- Step 0: Service ---------- */

function ServiceStep({ value, onChange }: { value: string | null; onChange: (id: string) => void }) {
  return (
    <div className="grid gap-2.5">
      {BOOKING_SERVICES.map((s) => {
        const Icon = SERVICE_ICONS[s.icon];
        const selected = value === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => onChange(s.id)}
            className={cn(
              'flex items-center gap-3.5 p-4 text-left rounded-xl border transition-all',
              selected
                ? 'border-[var(--d-blue)] bg-[var(--d-blue-bg)]'
                : 'border-[var(--d-navy-10)] bg-white hover:border-[var(--d-blue-soft)] hover:bg-[var(--d-blue-bg)]',
            )}
            style={{ borderWidth: 1.5 }}
          >
            <span
              className={cn(
                'grid place-items-center w-[38px] h-[38px] rounded-[10px] shrink-0',
                selected ? 'bg-white text-[var(--d-blue-deep)]' : 'bg-[var(--d-blue-bg)] text-[var(--d-blue-deep)]',
              )}
            >
              <Icon size={20} />
            </span>
            <div className="flex-1 min-w-0">
              <div
                className="font-semibold text-[15px]"
                style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
              >
                {s.label}
              </div>
              <div className="text-[13px] text-[var(--d-navy-60)] mt-0.5">{s.desc}</div>
            </div>
            <span
              className={cn(
                'grid place-items-center w-[22px] h-[22px] rounded-full shrink-0 transition-colors',
                selected
                  ? 'bg-[var(--d-blue)] border-[var(--d-blue)] text-white'
                  : 'bg-white text-transparent',
              )}
              style={{ border: selected ? undefined : '1.5px solid var(--d-navy-10)' }}
            >
              <Check size={14} strokeWidth={3} />
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ---------- Step 1: Day + slot ---------- */

function DayStep({
  days,
  dayValue,
  slotValue,
  onDay,
  onSlot,
}: {
  days: BookingDay[];
  dayValue: string | null;
  slotValue: string | null;
  onDay: (id: string) => void;
  onSlot: (s: string) => void;
}) {
  return (
    <>
      <SubLabel>Próximas 2 semanas</SubLabel>
      <div
        className="flex gap-2 overflow-x-auto pb-1.5 mb-4"
        style={{ scrollbarWidth: 'none' }}
      >
        {days.map((d) => {
          const selected = dayValue === d.id;
          return (
            <button
              key={d.id}
              type="button"
              disabled={d.disabled}
              onClick={() => onDay(d.id)}
              className={cn(
                'flex-none min-w-[64px] py-2.5 px-3 text-center transition-all',
                'rounded-xl',
                selected
                  ? 'bg-[var(--d-navy)] text-white border-[var(--d-navy)]'
                  : 'bg-white text-[var(--d-navy)] border-[var(--d-navy-10)] hover:border-[var(--d-blue)]',
                d.disabled && 'opacity-35 cursor-not-allowed hover:border-[var(--d-navy-10)]',
              )}
              style={{
                borderWidth: 1.5,
                borderStyle: 'solid',
                fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
              }}
            >
              <div
                className={cn(
                  'text-[11px] font-semibold uppercase tracking-wider',
                  selected ? 'text-white/70' : 'text-[var(--d-navy-60)]',
                )}
              >
                {d.dow}
              </div>
              <div className="text-[19px] font-bold leading-tight mt-0.5">{d.num}</div>
              <div
                className={cn(
                  'text-[11px]',
                  selected ? 'text-white/70' : 'text-[var(--d-navy-60)]',
                )}
              >
                {d.mo}
              </div>
            </button>
          );
        })}
      </div>

      {dayValue && (
        <>
          <SubLabel>Horarios disponibles</SubLabel>
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))' }}
          >
            {BOOKING_SLOTS.map((s) => {
              const taken = BOOKING_TAKEN_SLOTS.has(s);
              const selected = slotValue === s;
              return (
                <button
                  key={s}
                  type="button"
                  disabled={taken}
                  onClick={() => onSlot(s)}
                  className={cn(
                    'py-3 px-2.5 rounded-[10px] text-center text-[14px] font-semibold transition-all',
                    selected
                      ? 'bg-[var(--d-navy)] text-white'
                      : 'bg-white text-[var(--d-navy)] hover:border-[var(--d-blue)]',
                    taken && 'cursor-not-allowed text-[var(--d-navy-30)]',
                  )}
                  style={{
                    borderWidth: 1.5,
                    borderStyle: taken ? 'dashed' : 'solid',
                    borderColor: selected ? 'var(--d-navy)' : 'var(--d-navy-10)',
                    fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
                  }}
                  aria-label={taken ? `${s} (no disponible)` : s}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

/* ---------- Step 2: Contact ---------- */

function ContactStep({
  data,
  onChange,
}: {
  data: FormData;
  onChange: (patch: Partial<FormData>) => void;
}) {
  return (
    <>
      <Field label="Nombre completo">
        <input
          autoFocus
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="Ej. María Rodríguez"
          className="d-input"
        />
      </Field>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Field label="Teléfono / WhatsApp">
          <input
            value={data.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            placeholder="+1 (809) 000-0000"
            className="d-input"
          />
        </Field>
        <Field label="Email (opcional)">
          <input
            type="email"
            value={data.email}
            onChange={(e) => onChange({ email: e.target.value })}
            placeholder="tu@email.com"
            className="d-input"
          />
        </Field>
      </div>
      <Field label="¿Algo que debamos saber? (opcional)">
        <textarea
          value={data.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          placeholder="Miedo al dentista, alergias, embarazo, tratamiento previo…"
          className="d-input"
          style={{ minHeight: 80, resize: 'vertical' }}
        />
      </Field>
      <label
        className="flex items-center gap-2.5 px-3.5 py-3 rounded-[10px] bg-[var(--d-bg)] text-[14px] cursor-pointer"
      >
        <input
          type="checkbox"
          checked={data.firstTime}
          onChange={(e) => onChange({ firstTime: e.target.checked })}
        />
        <span>Es mi primera vez en Dentarium</span>
      </label>
      <DInputStyles />
    </>
  );
}

/* ---------- Step 3: Confirm ---------- */

function ConfirmStep({
  data,
  selectedService,
  selectedDay,
}: {
  data: FormData;
  selectedService: ReturnType<typeof BOOKING_SERVICES.find>;
  selectedDay: BookingDay | undefined;
}) {
  return (
    <>
      <p className="text-[14px] text-[var(--d-navy-60)] mb-4">
        Revisa los detalles antes de confirmar. Te contactaremos por WhatsApp para reconfirmar.
      </p>
      <SummaryBox>
        <SummaryRow k="Tratamiento" v={selectedService?.label ?? '—'} />
        <SummaryRow
          k="Fecha"
          v={selectedDay ? `${selectedDay.dow} ${selectedDay.num} ${selectedDay.mo}` : '—'}
        />
        <SummaryRow k="Hora" v={data.slot ?? '—'} />
        <SummaryRow k="Paciente" v={data.name} />
        <SummaryRow k="WhatsApp" v={data.phone} />
        {data.firstTime && <SummaryRow k="Primera visita" v="Sí" highlight />}
      </SummaryBox>
      <div
        className="mt-4 p-3.5 rounded-[10px] flex items-start gap-2.5 text-[13px]"
        style={{ background: 'var(--d-blue-bg)', color: 'var(--d-navy)' }}
      >
        <Shield size={18} className="text-[var(--d-blue-deep)] shrink-0 mt-0.5" />
        <span>
          Sin compromiso. Si necesitas cambiar la fecha, escríbenos por WhatsApp y la movemos sin
          cargo.
        </span>
      </div>
    </>
  );
}

/* ---------- Success ---------- */

function SuccessView({
  data,
  selectedService,
  selectedDay,
}: {
  data: FormData;
  selectedService: ReturnType<typeof BOOKING_SERVICES.find>;
  selectedDay: BookingDay | undefined;
}) {
  const firstName = data.name.split(' ')[0] || 'paciente';
  return (
    <div className="text-center py-2 pb-5">
      <div
        className="grid place-items-center w-[72px] h-[72px] rounded-full mx-auto mb-4"
        style={{
          background: 'var(--d-blue-bg)',
          color: 'var(--d-blue)',
          animation: 'dPop 0.4s ease',
        }}
      >
        <Check size={36} strokeWidth={3} />
      </div>
      <h3
        className="text-[22px] font-bold mb-2"
        style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}
      >
        Te esperamos, {firstName}.
      </h3>
      <p className="text-[var(--d-navy-60)]">
        Recibirás una confirmación por WhatsApp al{' '}
        <strong className="text-[var(--d-navy)]">{data.phone}</strong> en los próximos minutos.
      </p>
      <SummaryBox className="mt-5 text-left">
        <SummaryRow k="Tratamiento" v={selectedService?.label ?? '—'} />
        <SummaryRow
          k="Fecha"
          v={selectedDay ? `${selectedDay.dow} ${selectedDay.num} ${selectedDay.mo}` : '—'}
        />
        <SummaryRow k="Hora" v={data.slot ?? '—'} />
        <SummaryRow k="Lugar" v={`${CONTACT.address.street}, Santiago`} />
      </SummaryBox>
    </div>
  );
}

/* ---------- Helpers ---------- */

function SubLabel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="text-[13px] font-semibold uppercase tracking-wider mb-2.5"
      style={{ color: 'var(--d-navy-60)' }}
    >
      {children}
    </div>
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

function SummaryBox({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn('grid gap-3 p-4 rounded-[14px] border border-[var(--d-navy-10)]', className)}
      style={{ background: 'var(--d-bg)' }}
    >
      {children}
    </div>
  );
}

function SummaryRow({
  k,
  v,
  highlight = false,
}: {
  k: string;
  v: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div className="flex justify-between items-start gap-4 text-[14px]">
      <span style={{ color: 'var(--d-navy-60)' }}>{k}</span>
      <span
        className="font-semibold text-right"
        style={{
          fontFamily: 'var(--d-font-heading), Poppins, sans-serif',
          color: highlight ? 'var(--d-blue-deep)' : undefined,
        }}
      >
        {v}
      </span>
    </div>
  );
}

function DInputStyles() {
  return (
    <style>{`
      .d-input {
        font-family: var(--d-font-body), 'Open Sans', system-ui, sans-serif;
        font-size: 15px;
        padding: 13px 14px;
        border: 1px solid var(--d-navy-10);
        border-radius: 10px;
        background: white;
        color: var(--d-navy);
        outline: none;
        transition: border-color .15s, box-shadow .15s;
        min-height: 48px;
        width: 100%;
      }
      .d-input:focus {
        border-color: var(--d-blue);
        box-shadow: 0 0 0 3px rgba(0,144,214,0.18);
      }
    `}</style>
  );
}
