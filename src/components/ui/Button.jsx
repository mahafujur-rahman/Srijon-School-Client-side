import { motion, useReducedMotion } from 'framer-motion';

const variants = {
  primary: 'bg-emerald-700 text-white shadow-sm hover:bg-emerald-800 focus-visible:ring-emerald-600',
  secondary: 'bg-sun-400 text-navy-950 shadow-sm hover:bg-sun-500 focus-visible:ring-sun-500',
  outline: 'border border-slate-200 bg-white text-navy-900 hover:border-emerald-600 hover:text-emerald-700 focus-visible:ring-emerald-600',
  ghost: 'bg-transparent text-navy-900 hover:bg-emerald-50 focus-visible:ring-emerald-600',
};

const sizes = { sm: 'min-h-10 px-4 text-sm', md: 'min-h-12 px-5 text-sm', lg: 'min-h-14 px-7 text-base' };

export default function Button({ as, href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const reduceMotion = useReducedMotion();
  const Element = as || (href ? motion.a : motion.button);

  return (
    <Element
      href={href}
      whileHover={reduceMotion ? undefined : { y: -1 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      {children}
    </Element>
  );
}
