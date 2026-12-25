export default function SectionHeading({ eyebrow, title, description, align = 'left', className = '' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.19em] text-emerald-700 sm:text-sm">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-[-0.035em] text-navy-900 sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">{description}</p>}
    </div>
  );
}
