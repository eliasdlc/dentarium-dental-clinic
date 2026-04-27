'use client';
import { createContext, useCallback, useContext, useState, useEffect } from 'react';
import { BookingModal } from '@/components/booking/BookingModal';

interface BookingCtx {
  open: boolean;
  openBooking: (preselectedServiceId?: string) => void;
  closeBooking: () => void;
}

const Ctx = createContext<BookingCtx | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [preselected, setPreselected] = useState<string | undefined>(undefined);

  const openBooking = useCallback((preselectedServiceId?: string) => {
    setPreselected(preselectedServiceId);
    setOpen(true);
  }, []);

  const closeBooking = useCallback(() => setOpen(false), []);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <Ctx.Provider value={{ open, openBooking, closeBooking }}>
      {children}
      <BookingModal
        open={open}
        onClose={closeBooking}
        preselectedServiceId={preselected}
      />
    </Ctx.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
