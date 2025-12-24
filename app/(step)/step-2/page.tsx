'use client';

import { StepNavigation } from '@/app/components/StepNavigation';
import { TableForm } from '@/app/components/TableForm';
import { useWizardStore } from '@/app/store';

export default function Step2() {
  const step2 = useWizardStore((s) => s.step2);
  const setStepData = useWizardStore((s) => s.setStepData);

  return (
    <main>
      <h1>Step 2</h1>

      <TableForm
        defaultValues={step2}
        onSave={(rows) => setStepData(2, rows)}
      />

      <StepNavigation step={2} />
    </main>
  );
}
