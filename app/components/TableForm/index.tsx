'use client';

import { useWizardStore } from '@/app/store';
import { Row } from '@/app/types/row';
import { useEffect, useRef } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { v4 as uuid } from 'uuid';

type Props = {
  defaultValues: Row[];
  onSave: (rows: Row[]) => void;
};

const columns: (keyof Row)[] = [
  'firstname',
  'lastname',
  'gender',
  'nationalcode',
  'phone',
  'address',
  'postalcode',
  'age',
];

export function TableForm({ defaultValues, onSave }: Props) {
  const hasHydrated = useWizardStore((s) => s.hasHydrated);

  const form = useForm<{ rows: Row[] }>({
    defaultValues: { rows: [] },
  });

  const { control, register, watch, reset } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'rows',
  });

  const initializedRef = useRef(false);

  useEffect(() => {
    if (!hasHydrated || initializedRef.current) return;

    const rows =
      defaultValues.length > 0
        ? defaultValues
        : [
            {
              id: uuid(),
              firstname: '',
              lastname: '',
              gender: '',
              nationalcode: '',
              phone: '',
              address: '',
              postalcode: '',
              age: '',
            },
          ];

    reset({ rows });
    initializedRef.current = true;
  }, [hasHydrated, defaultValues, reset]);

  function normalizeRows(
    rows:
      | (
          | {
              id?: string;
              col1?: string;
              col2?: string;
              col3?: string;
              col4?: string;
              col5?: string;
              col6?: string;
              col7?: string;
              col8?: string;
            }
          | undefined
        )[]
      | undefined
  ): Row[] {
    if (!rows) return [];

    return rows
      .filter((r): r is Row => Boolean(r?.id))
      .map((row) => ({
        id: row.id!,
        firstname: row.firstname ?? '',
        lastname: row.lastname ?? '',
        gender: row.gender ?? '',
        nationalcode: row.nationalcode ?? '',
        age: row.age ?? '',
        phone: row.phone ?? '',
        address: row.address ?? '',
        postalcode: row.postalcode ?? '',
      }));
  }

  useEffect(() => {
    if (!hasHydrated) {
      initializedRef.current = false;
    }
  }, [hasHydrated]);

  // Persist on change

  useEffect(() => {
    if (!hasHydrated || !initializedRef.current) return;

    const subscription = watch((value) => {
      const rows = normalizeRows(value.rows);
      onSave(rows);
    });

    return () => subscription.unsubscribe();
  }, [watch, hasHydrated, onSave]);

  if (!hasHydrated) return null;

  return (
    <section className="mt-2 rounded-xl border bg-white p-4 overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="text-left">
            {columns.map((e) => (
              <th key={e} className="px-2 py-1 font-medium text-black">
                {e}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {fields.map((field, index) => (
            <tr key={field.id} className="mt-2 h-12">
              {columns.map((col) => (
                <td key={col}>
                  <input
                    {...register(`rows.${index}.${col}`)}
                    className="rounded border border-gray-300 bg-gray-50 px-1 py-1.5 text-xs font-semibold text-black focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-200"
                  />
                </td>
              ))}
              <td>
                <button
                  type="button"
                  className=" text-red-700"
                  onClick={() => remove(index)}
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        type="button"
        className="text-blue-600 mt-4"
        onClick={() =>
          append({
            id: uuid(),
            address: '',
            age: '',
            firstname: '',
            gender: '',
            lastname: '',
            nationalcode: '',
            phone: '',
            postalcode: '',
          })
        }
      >
        + Add Row
      </button>
    </section>
  );
}
