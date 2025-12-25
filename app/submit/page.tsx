'use client';

import { ReviewTable } from '../(step)/_shared/components/ReviewTable';
import { useWizardStore } from '../(step)/_shared/store';
import { Button } from '../_shared/components/Button';
import { Title } from '../_shared/components/Title';

export default function SubmitPage() {
  const { step1, step2, step3, reset } = useWizardStore();

  const handleSubmit = () => {
    reset();
    window.location.href = '/';
  };

  return (
    <main>
      <Title level={2}>Review & Submit</Title>
      <ReviewTable title="Step 1" rows={step1} />
      <ReviewTable title="Step 2" rows={step2} />
      <ReviewTable title="Step 3" rows={step3} />
      <div className="flex gap-4 mt-6 pr-6 items-end justify-end w-full">
        <Button onClick={handleSubmit}>Submit</Button>
      </div>
    </main>
  );
}
