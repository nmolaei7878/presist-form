import { Row } from '@/app/(step)/_shared/types/row';
import { Button } from '@/app/_shared/components/Button';
import { Input } from '@/app/_shared/components/Input';
import { UseFormRegister } from 'react-hook-form';
import { columns } from '../../../constant/columns';

type Props = {
  index: number;
  rowId: string;
  register: UseFormRegister<{ rows: Row[] }>;
  onRemove: () => void;
};

export function TableRow({ index, rowId, register, onRemove }: Props) {
  return (
    <tr key={rowId} className="h-12 border-t">
      {columns.map((col) => (
        <td key={col}>
          <Input placeholder={`${col}`} {...register(`rows.${index}.${col}`)} />
        </td>
      ))}
      <td>
        <Button
          size="md"
          variant="danger"
          className="text-red-700"
          onClick={onRemove}
        >
          X
        </Button>
      </td>
    </tr>
  );
}
