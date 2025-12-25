'use client';

import { LinkButton } from '@/app/_shared/components/LinkButton';

export function StepNavigation({ step }: { step: number }) {
  return (
    <div className="flex gap-4 mt-6 pr-6 items-end justify-end w-full">
      {step > 1 && <LinkButton href={`/step-${step - 1}`}>Previous</LinkButton>}
      {step < 3 && <LinkButton href={`/step-${step + 1}`}>Next</LinkButton>}
      {step === 3 && <LinkButton href="/submit">Check</LinkButton>}
    </div>
  );
}
