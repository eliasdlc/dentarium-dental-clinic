import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Urgency } from '@/components/sections/Urgency';
import { Services } from '@/components/sections/Services';
import { WhyUs } from '@/components/sections/WhyUs';
import { Doctors } from '@/components/sections/Doctors';
import { Team } from '@/components/sections/Team';
import { Testimonials } from '@/components/sections/Testimonials';
import { Insurance } from '@/components/sections/Insurance';
import { WhatsappGenerator } from '@/components/sections/WhatsappGenerator';
import { Location } from '@/components/sections/Location';
import { CTA } from '@/components/sections/CTA';
import { BookingProvider } from '@/components/shared/BookingProvider';
import { FloatingActions } from '@/components/shared/FloatingActions';

export default function Home() {
  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <Urgency />
        <Services />
        <WhyUs />
        <Team />
        <Testimonials />
        <Insurance />
        <WhatsappGenerator />
        <Location />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
    </BookingProvider>
  );
}
