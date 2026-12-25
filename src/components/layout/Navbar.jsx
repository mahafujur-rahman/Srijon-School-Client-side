import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Container from './Container';
import Button from '../ui/Button';

const links = [
  { label: 'হোম', href: '/' },
  { label: 'ভর্তির আবেদন', href: '/apply' },
  { label: 'আবেদনকারী শিক্ষার্থী', href: '/students' },
  { label: 'ভবিষ্যৎ পরিকল্পনা', href: '/future-plans' },
];

const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

export default function Navbar({ schoolName = 'সৃজন স্কুল', location = 'রাজশাহী' }) {
  const [activeHref, setActiveHref] = useState(() => normalizePath(window.location.pathname));
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const syncActiveLink = () => setActiveHref(normalizePath(window.location.pathname));
    window.addEventListener('popstate', syncActiveLink);
    return () => window.removeEventListener('popstate', syncActiveLink);
  }, []);

  const closeMenu = (href) => {
    setActiveHref(normalizePath(href));
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100/80 bg-white/90 shadow-nav backdrop-blur-xl">
      <Container className="flex h-[4.5rem] items-center justify-between gap-5 lg:h-20">
        <a href="/" onClick={() => closeMenu('/')} className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600" aria-label={`${schoolName}, ${location} — হোম`}>
          <img src="/srijon-school-logo.jpg" alt="" width="44" height="44" className="h-11 w-11 shrink-0 rounded-full object-cover" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-base font-bold text-navy-900 sm:text-lg">{schoolName}</span>
            <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.19em] text-emerald-700">{location}</span>
          </span>
        </a>

        <nav aria-label="প্রধান নেভিগেশন" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const active = activeHref === link.href;
            return <a key={link.href} href={link.href} onClick={() => closeMenu(link.href)} aria-current={active ? 'page' : undefined} className={`relative rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${active ? 'text-emerald-800' : 'text-slate-600 hover:text-navy-900'}`}>
              {link.label}
              {active && <motion.span layoutId="nav-active" className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-sun-400" transition={{ duration: reduceMotion ? 0 : 0.22 }} />}
            </a>;
          })}
        </nav>

        <div className="hidden lg:block"><Button href="/apply" size="sm" className="min-h-11">ভর্তির আবেদন</Button></div>
        <button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-navy-900 transition-colors hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 lg:hidden" aria-label={menuOpen ? 'নেভিগেশন মেনু বন্ধ করুন' : 'নেভিগেশন মেনু খুলুন'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && <motion.nav id="mobile-navigation" aria-label="Mobile navigation" initial={reduceMotion ? false : { opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={reduceMotion ? undefined : { opacity: 0, height: 0 }} transition={{ duration: reduceMotion ? 0 : 0.2 }} className="overflow-hidden border-t border-slate-100 bg-white lg:hidden">
          <Container className="py-3">
            <div className="flex flex-col">
              {links.map((link) => {
                const active = activeHref === link.href;
                return <a key={link.href} href={link.href} onClick={() => closeMenu(link.href)} aria-current={active ? 'page' : undefined} className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${active ? 'bg-emerald-50 text-emerald-800' : 'text-slate-700 hover:bg-slate-50'}`}>{link.label}</a>;
              })}
              <Button href="/apply" onClick={() => closeMenu('/apply')} className="mt-3 w-full">ভর্তির আবেদন</Button>
            </div>
          </Container>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
