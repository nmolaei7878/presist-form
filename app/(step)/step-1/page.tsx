'use client';

import { StepNavigation } from '@/app/(step)/_shared/components/StepNavigation';
import { TableForm } from '@/app/(step)/_shared/components/TableForm';
import { useWizardStore } from '@/app/(step)/_shared/store';
import { Title } from '@/app/_shared/components/Title';

export default function Step1() {
  const step1 = useWizardStore((s) => s.step1);
  const setStepData = useWizardStore((s) => s.setStepData);

  return (
    <main>
      <Title level={3}>Step 1</Title>

      <TableForm
        defaultValues={step1}
        onSave={(rows) => setStepData(1, rows)}
      />

      <StepNavigation step={1} />
    </main>
  );
}
