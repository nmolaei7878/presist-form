'use client';

import clsx from 'clsx';
import { ReactNode } from 'react';

type TitleProps = {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4;
  className?: string;
};

export function Title({ children, level = 1, className }: TitleProps) {
  const baseClasses = 'font-bold text-white leading-tight';

  const sizes = {
    1: 'text-3xl md:text-4xl',
    2: 'text-2xl md:text-3xl',
    3: 'text-xl md:text-2xl',
    4: 'text-lg md:text-xl',
  };

  return (
    <h1 className={clsx(baseClasses, sizes[level], className)}>{children}</h1>
  );
}
