'use client';

import { ReviewTable } from '../components/ReviewTable';
import { useWizardStore } from '../store';

export default function SubmitPage() {
  const { step1, step2, step3, reset } = useWizardStore();

  const handleSubmit = async () => {
    reset();
    setTimeout(() => {
      alert('Submitted successfully');
      window.location.href = '/';
    }, 0);
  };

  return (
    <main className="page">
      <h1>Review & Submit</h1>

      <ReviewTable title="Step 1" rows={step1} />
      <ReviewTable title="Step 2" rows={step2} />
      <ReviewTable title="Step 3" rows={step3} />

      <button className="btn-primary mt-4" onClick={handleSubmit}>
        Final Submit
      </button>
    </main>
  );
}
