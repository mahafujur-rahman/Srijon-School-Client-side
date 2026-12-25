import { ArrowUpRight } from 'lucide-react';
import Container from './Container';

const footerLinks = [
  { label: 'হোম', href: '/' },
  { label: 'ভর্তির আবেদন', href: '/apply' },
  { label: 'আবেদনকারী শিক্ষার্থী', href: '/students' },
  { label: 'ভবিষ্যৎ পরিকল্পনা', href: '/future-plans' },
];

export default function Footer({ schoolName = 'সৃজন স্কুল', location = 'রাজশাহী' }) {
  return (
    <footer className="bg-navy-950 text-white">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-start">
          <div className="max-w-md">
            <a href="/" className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun-400">
              <img src="/srijon-school-logo.jpg" alt="" width="48" height="48" loading="lazy" className="h-12 w-12 shrink-0 rounded-full object-cover" />
              <span><span className="block font-display text-lg font-semibold">{schoolName}</span><span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-100/70">{location}</span></span>
            </a>
            <p className="mt-5 text-sm leading-6 text-slate-300">শেখা, বেড়ে ওঠা ও আগামীর স্বপ্ন গড়ার আঙিনা।</p>
          </div>

          <div className="md:justify-self-end">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-sun-400">ঘুরে দেখুন</p>
            <nav aria-label="ফুটারের নেভিগেশন" className="grid grid-cols-2 gap-x-8 gap-y-3">
              {footerLinks.map((link) => <a key={link.href} href={link.href} className="group inline-flex items-center gap-1 text-sm text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun-400">{link.label}<ArrowUpRight size={13} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></a>)}
            </nav>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {schoolName}</span>
          <span>শিক্ষা ও সম্ভাবনার জন্য নির্মিত।</span>
        </div>
      </Container>
    </footer>
  );
}
