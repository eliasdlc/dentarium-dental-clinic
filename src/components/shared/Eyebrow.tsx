import { cn } from '@/lib/utils';

interface Props {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center';
  onDark?: boolean;
}

export function Eyebrow({ children, className, align = 'left', onDark = false }: Props) {
  return (
    <span
      className={cn(
        'eyebrow',
        onDark && 'on-dark',
        align === 'center' && 'justify-center',
        className,
      )}
    >
      {children}
    </span>
  );
}
