'use client';

import { StepNavigation } from '@/app/components/StepNavigation';
import { TableForm } from '@/app/components/TableForm';
import { useWizardStore } from '@/app/store';

export default function Step1() {
  const step1 = useWizardStore((s) => s.step1);
  const setStepData = useWizardStore((s) => s.setStepData);

  return (
    <main>
      <h1>Step 1</h1>

      <TableForm
        defaultValues={step1}
        onSave={(rows) => setStepData(1, rows)}
      />

      <StepNavigation step={1} />
    </main>
  );
}
