'use client';

import Link from 'next/link';

export function StepNavigation({ step }: { step: number }) {
  return (
    <div className="flex gap-4 mt-6 pr-6 items-end justify-end w-full">
      {step > 1 && <Link href={`/step-${step - 1}`}>Previous</Link>}
      {step < 3 && <Link href={`/step-${step + 1}`}>Next</Link>}
      {step === 3 && <Link href="/submit">Submit</Link>}
    </div>
  );
}
