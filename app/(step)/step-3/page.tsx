'use client';

import { StepNavigation } from '@/app/(step)/_shared/components/StepNavigation';
import { TableForm } from '@/app/(step)/_shared/components/TableForm';
import { useWizardStore } from '@/app/(step)/_shared/store';
import { Title } from '@/app/_shared/components/Title';

export default function Step3() {
  const step3 = useWizardStore((s) => s.step3);
  const setStepData = useWizardStore((s) => s.setStepData);

  return (
    <main>
      <Title level={3}>Step 3</Title>

      <TableForm
        defaultValues={step3}
        onSave={(rows) => setStepData(3, rows)}
      />

      <StepNavigation step={3} />
    </main>
  );
}
