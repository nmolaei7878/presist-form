'use client';

import { StepNavigation } from '@/app/(step)/_shared/components/StepNavigation';
import { TableForm } from '@/app/(step)/_shared/components/TableForm';
import { useWizardStore } from '@/app/(step)/_shared/store';
import { Title } from '@/app/_shared/components/Title';

export default function Step2() {
  const step2 = useWizardStore((s) => s.step2);
  const setStepData = useWizardStore((s) => s.setStepData);

  return (
    <main>
      <Title level={3}>Step 2</Title>

      <TableForm
        defaultValues={step2}
        onSave={(rows) => setStepData(2, rows)}
      />

      <StepNavigation step={2} />
    </main>
  );
}
