import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function FeatureCard({ icon: Icon, image, imageAlt = '', eyebrow, title, description, href, className = '' }) {
  const reduceMotion = useReducedMotion();
  const Wrapper = href ? motion.a : motion.article;

  return (
    <Wrapper
      href={href}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft ${href ? 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-4' : ''} ${className}`}
    >
      {image && <div className="relative h-48 overflow-hidden bg-emerald-50">
        <img src={image} alt={imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transition-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/35 to-transparent" />
      </div>}
      <div className="p-6 sm:p-7">
        <div className="mb-5 flex items-center justify-between">
          {Icon ? <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span> : <span />}
          {href && <ArrowUpRight className="h-5 w-5 text-slate-400 transition-colors group-hover:text-emerald-700" aria-hidden="true" />}
        </div>
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">{eyebrow}</p>}
        <h3 className="font-display text-xl font-semibold leading-snug text-navy-900">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-600 sm:text-base">{description}</p>
      </div>
    </Wrapper>
  );
}
