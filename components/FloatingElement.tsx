'use client';
import { ReactNode, useEffect, useRef, useContext } from 'react';
import { cn } from '@/lib/utils';
import { FloatingContext } from './Floating';

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  depth?: number;
}

export default function FloatingElement({
  children,
  className,
  depth = 1,
}: FloatingElementProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const idRef = useRef<string>('');
  if (idRef.current === '') 
    idRef.current = Math.random().toString(36).substring(7)

  const context = useContext(FloatingContext);

  useEffect(() => {
    if (!elementRef.current || !context) return;
    const d = depth ?? 1;
    const id = idRef.current;
    context.registerElement(id, elementRef.current, d);
    return () => context.unregisterElement(id);
  }, [depth, context]);
  return (
    <div
      ref={elementRef}
      className={cn('absolute will-change-transform', className)}
    >
      {children}
    </div>
  );
}
