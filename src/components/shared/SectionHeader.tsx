import { ScrollReveal } from './ScrollReveal';
import { Eyebrow } from './Eyebrow';
import { cn } from '@/lib/utils';

interface Props {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: 'left' | 'center';
  onDark?: boolean;
  className?: string;
  maxTitleWidth?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  onDark = false,
  className,
  maxTitleWidth,
}: Props) {
  const center = align === 'center';
  return (
    <div className={cn(center ? 'text-center mx-auto' : 'text-left', className)}>
      {eyebrow && (
        <ScrollReveal delay={0}>
          <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
        </ScrollReveal>
      )}
      <ScrollReveal delay={0.05}>
        <h2
          className={cn('section-title', onDark && 'text-white')}
          style={
            maxTitleWidth
              ? { maxWidth: maxTitleWidth, marginInline: center ? 'auto' : undefined }
              : undefined
          }
        >
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.1}>
          <p
            className={cn(
              'section-sub',
              center && 'center',
              onDark && '!text-white/70',
            )}
          >
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
