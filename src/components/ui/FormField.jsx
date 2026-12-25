export default function FormField({
  id,
  label,
  as = 'input',
  type = 'text',
  required = false,
  optional = false,
  error,
  hint,
  options = [],
  className = '',
  ...props
}) {
  const Element = as;
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined;
  const controlClass = `mt-2 min-h-12 w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 ${error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200'} ${className}`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-navy-900">
        {label}
        {required && <span className="ml-1 text-rose-600" aria-hidden="true">*</span>}
        {optional && <span className="ml-2 text-xs font-normal text-slate-500">ঐচ্ছিক</span>}
      </label>
      {as === 'select' ? (
        <select id={id} className={controlClass} required={required} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props}>
          <option value="">{label} নির্বাচন করুন</option>
          {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      ) : as === 'textarea' ? (
        <textarea id={id} className={`${controlClass} min-h-28 resize-y`} required={required} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />
      ) : (
        <input id={id} type={type} className={controlClass} required={required} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />
      )}
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-xs leading-5 text-slate-500">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-rose-700" role="alert">{error}</p>}
    </div>
  );
}
