'use client';

import { useWizardStore } from '@/app/(step)/_shared/store';
import { Row } from '@/app/(step)/_shared/types/row';
import { useEffect, useRef } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { v4 as uuid } from 'uuid';

export type FormValues = {
  rows: Row[];
};

type Params = {
  defaultValues: Row[];
  onSave: (rows: Row[]) => void;
};

export function useTableForm({ defaultValues, onSave }: Params) {
  const hasHydrated = useWizardStore((s) => s.hasHydrated);
  const initializedRef = useRef(false);

  const form = useForm<FormValues>({
    defaultValues: { rows: [] },
  });

  const { control, watch, reset, register } = form;

  const fieldArray = useFieldArray({
    control,
    name: 'rows',
  });

  useEffect(() => {
    if (!hasHydrated || initializedRef.current) return;

    const rows: Row[] =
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

  useEffect(() => {
    if (!hasHydrated) {
      initializedRef.current = false;
    }
  }, [hasHydrated]);

  useEffect(() => {
    if (!hasHydrated || !initializedRef.current) return;

    const sub = watch((value) => {
      //@ts-ignore
      onSave(value.rows ?? []);
    });

    return () => sub.unsubscribe();
  }, [watch, hasHydrated, onSave]);

  return {
    hasHydrated,
    register,
    ...fieldArray,
  };
}
