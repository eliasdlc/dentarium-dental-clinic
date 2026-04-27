'use client';
import { useState, useEffect } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { CONTACT, NAV_LINKS } from '@/data/content';
import { LogoMark } from '@/components/shared/LogoMark';
import { useBooking } from '@/components/shared/BookingProvider';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-[border-color,box-shadow] duration-200',
        'border-b border-transparent',
        scrolled && 'border-[var(--d-navy-10)]',
      )}
      style={{
        background: 'rgba(255, 255, 255, 0.86)',
        backdropFilter: 'saturate(150%) blur(14px)',
        WebkitBackdropFilter: 'saturate(150%) blur(14px)',
        boxShadow: scrolled ? '0 1px 0 rgba(212,175,55,0.18)' : 'none',
      }}
    >
      <div className="container-main">
        <div className="flex items-center justify-between gap-4 py-3.5">
          <a href="#top" className="flex items-center gap-2.5 font-bold text-[20px] tracking-tight" style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}>
            <LogoMark size={34} />
            <span>Dentarium</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-[var(--d-navy)] hover:text-[var(--d-blue)] transition-colors py-1.5"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => openBooking()}
              className="hidden sm:inline-flex btn btn-primary btn-sm"
            >
              <Calendar size={16} />
              Agendar Cita
            </button>

            {/* Mobile menu trigger */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className="lg:hidden grid place-items-center w-11 h-11 rounded-[10px] border border-[var(--d-navy-10)] bg-white"
                aria-label="Abrir menú"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-white p-0 border-l border-[var(--d-navy-10)]">
                <SheetTitle className="sr-only">Menú de navegación</SheetTitle>
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--d-navy-10)]">
                    <span className="flex items-center gap-2.5 font-bold text-[18px]" style={{ fontFamily: 'var(--d-font-heading), Poppins, sans-serif' }}>
                      <LogoMark size={30} />
                      Dentarium
                    </span>
                  </div>
                  <nav className="flex flex-col px-6 py-4 flex-1">
                    {NAV_LINKS.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="py-3.5 font-medium border-b border-[var(--d-navy-10)] last:border-b-0 hover:text-[var(--d-blue)] transition-colors"
                      >
                        {l.label}
                      </a>
                    ))}
                  </nav>
                  <div className="p-6 border-t border-[var(--d-navy-10)]">
                    <button
                      onClick={() => {
                        setOpen(false);
                        openBooking();
                      }}
                      className="btn btn-primary w-full"
                    >
                      <Calendar size={16} />
                      Agendar Cita
                    </button>
                    <a
                      href={CONTACT.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center text-sm text-[var(--d-navy-60)] mt-3"
                    >
                      o escríbenos al {CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
