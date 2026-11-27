import type { ComponentProps } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function Field({ label, error, id, ...input }: { label: string; error?: string } & ComponentProps<'input'> & { id: string }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} aria-invalid={error ? true : undefined} className="h-10" {...input} />
      {error && <p className="text-sm text-destructive" aria-live="polite" dangerouslySetInnerHTML={{ __html: error }} />}
    </div>
  );
}
