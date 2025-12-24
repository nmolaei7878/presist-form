'use client';

import { StepNavigation } from '@/app/components/StepNavigation';
import { TableForm } from '@/app/components/TableForm';
import { useWizardStore } from '@/app/store';

export default function Step3() {
  const step3 = useWizardStore((s) => s.step3);
  const setStepData = useWizardStore((s) => s.setStepData);

  return (
    <main>
      <h1>Step 3</h1>

      <TableForm
        defaultValues={step3}
        onSave={(rows) => setStepData(3, rows)}
      />

      <StepNavigation step={3} />
    </main>
  );
}
