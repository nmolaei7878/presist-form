// components/ui/LinkButton.tsx
'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { ReactNode } from 'react';

type LinkButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
};

export function LinkButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className,
}: LinkButtonProps) {
  const base =
    'inline-block rounded-md font-semibold focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all text-center';
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-300',
    secondary:
      'bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-200',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-300',
  };
  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <Link
      href={href}
      className={clsx(base, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}
