import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({
  as = 'div',
  children,
  className = '',
  delay = 0,
  direction = 'up',
  once = true,
}) {
  const reduceMotion = useReducedMotion();
  const Element = motion[as] || motion.div;
  const offset = direction === 'left' ? { x: 24 } : direction === 'right' ? { x: -24 } : { y: 22 };

  return (
    <Element
      initial={reduceMotion ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.16 }}
      transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Element>
  );
}
