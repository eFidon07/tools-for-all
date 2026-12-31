import { isNumeric, tidy, type Field } from '@/lib/fields';
import { LogoInput } from './LogoInput';
import { input } from './ui';

interface Props {
  field: Field;
  id: string;
  value: string | boolean;
  error?: string;
  className?: string;
  onChange: (value: string | boolean) => void;
}

export function FieldInput({ field: f, id, value, error, className = '', onChange }: Props) {
  const wide = f.wide || f.kind === 'area' || f.kind === 'check' ? 'col-span-full' : '';
  if (f.kind === 'check') {
    return (
      <label className={`flex min-h-11 items-center gap-2.5 text-[15px] font-medium ${wide} ${className}`}>
        <input type="checkbox" id={id} checked={value === true} onChange={(e) => onChange(e.target.checked)} className="size-5.5 flex-none accent-solid" />
        {f.label}
      </label>
    );
  }
  if (f.kind === 'image') return <LogoInput id={id} label={f.label} hint={f.hint} value={String(value)} onChange={onChange} />;
  const describedBy = [error && `${id}-error`, f.hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  const common = {
    id,
    value: String(value),
    className: input,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    onChange: (e: { target: { value: string } }) => onChange(e.target.value),
  };
  const box =
    f.kind === 'area' ? <textarea {...common} rows={3} placeholder={f.example} />
    : f.kind === 'select' ? <select {...common}>{!Object.hasOwn(f.options!, String(value)) && <option value={String(value)}>Choose</option>}{Object.entries(f.options!).map(([v, name]) => <option key={v} value={v}>{name}</option>)}</select>
    : f.kind === 'date' ? <input {...common} type="date" />
    : (
      <input
        {...common}
        type="text"
        inputMode={f.kind === 'percent' || f.kind === 'number' ? 'decimal' : undefined}
        placeholder={f.example}
        onBlur={(e) => {
          const next = isNumeric(f) ? tidy(f, e.target.value) : e.target.value;
          if (next !== value) onChange(next);
        }}
      />
    );
  return (
    <div className={`${wide} ${className}`}>
      <label htmlFor={id} className="block text-sm leading-snug font-semibold">{f.label}</label>
      {box}
      {error && <p id={`${id}-error`} className="mt-1 text-sm font-semibold text-danger">{error}</p>}
      {f.hint && <p id={`${id}-hint`} className="mt-1 text-sm text-soft">{f.hint}</p>}
    </div>
  );
}
