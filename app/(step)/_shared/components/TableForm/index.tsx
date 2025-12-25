'use client';

import { Row } from '@/app/(step)/_shared/types/row';
import { Button } from '@/app/_shared/components/Button';
import { v4 as uuid } from 'uuid';
import { useTableForm } from '../../hooks/useTableForm';
import { TableHeader } from './TableHeader';
import { TableRow } from './TableRow';

type Props = {
  defaultValues: Row[];
  onSave: (rows: Row[]) => void;
};

export function TableForm({ defaultValues, onSave }: Props) {
  const { hasHydrated, fields, append, remove, register } = useTableForm({
    defaultValues,
    onSave,
  });

  if (!hasHydrated) return null;

  return (
    <section className="mt-2 rounded-xl border bg-white p-4 overflow-x-auto">
      <table className="w-full border-collapse">
        <TableHeader />
        <tbody>
          {fields.map((field, index) => (
            <TableRow
              key={field.id}
              rowId={field.id}
              index={index}
              register={register}
              onRemove={() => remove(index)}
            />
          ))}
        </tbody>
      </table>

      <Button
        className="mt-2"
        onClick={() =>
          append({
            id: uuid(),
            firstname: '',
            lastname: '',
            gender: '',
            nationalcode: '',
            phone: '',
            address: '',
            postalcode: '',
            age: '',
          })
        }
      >
        + Add Row
      </Button>
    </section>
  );
}
