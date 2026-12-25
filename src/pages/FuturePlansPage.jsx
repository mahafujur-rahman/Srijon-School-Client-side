import {
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  ClipboardCheck,
  GraduationCap,
  HeartHandshake,
  LibraryBig,
  Mail,
  MessagesSquare,
  NotebookTabs,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button, Container, Footer, Navbar } from '../components';

const futureFeatures = [
  { icon: ClipboardCheck, title: 'শিক্ষার্থীর উপস্থিতি ব্যবস্থাপনা', description: 'দৈনিক উপস্থিতি সংরক্ষণ ও পর্যালোচনার ব্যবস্থা।' },
  { icon: UsersRound, title: 'শিক্ষক ব্যবস্থাপনা', description: 'শিক্ষকদের তথ্য ও শ্রেণির দায়িত্ব সাজিয়ে রাখার ব্যবস্থা।' },
  { icon: CircleDollarSign, title: 'অনলাইনে বেতন পরিশোধ', description: 'অনলাইনে বেতন পরিশোধ ও হিসাব দেখার ব্যবস্থা।' },
  { icon: BookOpenCheck, title: 'পরীক্ষা ও ফলাফল', description: 'পরীক্ষা পরিচালনা ও পরিবারের কাছে ফলাফল পৌঁছানোর ব্যবস্থা।' },
  { icon: CalendarClock, title: 'শ্রেণির রুটিন ব্যবস্থাপনা', description: 'শিক্ষার্থী ও শিক্ষকদের জন্য সহজে দেখার মতো রুটিন।' },
  { icon: HeartHandshake, title: 'অভিভাবক পোর্টাল', description: 'বিদ্যালয়ের খবর ও শিক্ষার্থীর অগ্রগতি জানার পোর্টাল।' },
  { icon: Mail, title: 'এসএমএস ও ইমেইল বিজ্ঞপ্তি', description: 'সময়মতো বিদ্যালয়ের ঘোষণা ও স্মরণবার্তা।' },
  { icon: LibraryBig, title: 'অনলাইন শিক্ষা ব্যবস্থাপনা', description: 'পাঠ, শিক্ষাসামগ্রী ও শ্রেণি কার্যক্রমের ডিজিটাল ব্যবস্থা।' },
  { icon: NotebookTabs, title: 'ডিজিটাল অগ্রগতি প্রতিবেদন', description: 'অভিভাবকদের জন্য শিক্ষার্থীর অগ্রগতির প্রতিবেদন।' },
  { icon: CalendarDays, title: 'বিদ্যালয়ের অনুষ্ঠান ব্যবস্থাপনা', description: 'গুরুত্বপূর্ণ তারিখ ও বিদ্যালয়ের অনুষ্ঠানের ক্যালেন্ডার।' },
];

const roadmap = [
  { number: '01', icon: CheckCircle2, title: 'দৈনন্দিন বিদ্যালয় কার্যক্রম', text: 'উপস্থিতি, শিক্ষক তথ্য ও রুটিনের ব্যবস্থা।' },
  { number: '02', icon: MessagesSquare, title: 'পরিবারের সঙ্গে যোগাযোগ', text: 'অভিভাবক পোর্টাল, বিজ্ঞপ্তি ও বেতনের তথ্য।' },
  { number: '03', icon: GraduationCap, title: 'শেখা ও অগ্রগতি', text: 'ডিজিটাল শিক্ষাসামগ্রী, ফলাফল ও প্রতিবেদন।' },
  { number: '04', icon: Sparkles, title: 'সংযুক্ত বিদ্যালয় পরিবার', text: 'অনুষ্ঠান ও জরুরি খবর এক জায়গায়।' },
];

function FuturePlansPage() {
  const reduceMotion = useReducedMotion();
  const cardVariants = {
    hidden: { opacity: 0, y: 22 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.48, delay: reduceMotion ? 0 : index * 0.045, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#fffefa] text-navy-900">
      <Navbar />
      <main>
        <section className="relative isolate overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pb-28">
          <div className="absolute -right-40 -top-44 -z-10 h-[35rem] w-[35rem] rounded-full bg-emerald-100/70 blur-3xl" />
          <div className="absolute -bottom-52 left-[-13rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-sun-100/80 blur-3xl" />
          <Container className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <motion.div initial={reduceMotion ? false : { opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.65 }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-emerald-800 shadow-sm"><Sparkles size={14} aria-hidden="true" /> আগামীর ভাবনা</span>
              <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">সৃজন স্কুল · রাজশাহী</p>
              <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-navy-900 sm:text-6xl">আরও সংযুক্ত <span className="text-emerald-700">বিদ্যালয় পরিবার।</span></h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">শিক্ষার্থী, পরিবার ও শিক্ষকদের জন্য বিদ্যালয়ের কাজ সহজ করতে সম্ভাব্য ডিজিটাল সেবাগুলোর ভাবনা এখানে তুলে ধরা হয়েছে।</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"><Button href="#ideas" size="lg">ভবিষ্যতের ভাবনা দেখুন <ArrowDown size={16} aria-hidden="true" /></Button><a href="/apply" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-navy-800 transition-colors hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">ভর্তি <ArrowRight size={15} aria-hidden="true" /></a></div>
            </motion.div>

            <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.1 }} className="relative mx-auto w-full max-w-lg">
              <div className="absolute -right-3 -top-4 h-24 w-24 rounded-tr-[2rem] border-r-2 border-t-2 border-sun-400 sm:-right-5 sm:-top-6 sm:h-32 sm:w-32" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-gradient-to-br from-emerald-800 via-emerald-700 to-[#0f3547] p-6 text-white shadow-[0_30px_70px_-30px_rgba(16,43,61,0.45)] sm:rounded-[2.5rem] sm:p-9">
                <div className="absolute -right-14 -top-14 h-44 w-44 rounded-full border border-white/10" /><div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-white/10" />
                <div className="relative flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/12 text-sun-200"><GraduationCap size={24} aria-hidden="true" /></span><span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] text-emerald-50">ভবিষ্যৎ পরিকল্পনা</span></div>
                <p className="relative mt-14 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">শেখার পথ<br />আরও সমৃদ্ধ হোক।</p>
                <p className="relative mt-4 max-w-sm text-sm leading-6 text-emerald-50/80">বিদ্যালয় পরিবারের জন্য ধাপে ধাপে ডিজিটাল সেবা গড়ার ভাবনা।</p>
                <div className="relative mt-9 flex items-center gap-3 border-t border-white/15 pt-5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-sun-300 text-navy-900"><Sparkles size={16} aria-hidden="true" /></span><p className="text-xs leading-5 text-emerald-50/80"><strong className="block text-sm text-white">পরিকল্পনায় যত্ন</strong>শিক্ষার্থী ও পরিবারের প্রয়োজনকে গুরুত্ব</p></div>
              </div>
              <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-soft sm:-left-8"><span className="grid h-10 w-10 place-items-center rounded-xl bg-sun-100 text-emerald-800"><Sparkles size={18} aria-hidden="true" /></span><span className="text-xs font-semibold text-navy-900">আগামীর সম্ভাবনা</span></div>
            </motion.div>
          </Container>
        </section>

        <section id="ideas" className="scroll-mt-24 py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">যেসব ভাবনা রয়েছে</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-navy-900 sm:text-4xl">বিদ্যালয় জীবনের সহায়ক সেবা</h2><p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">এগুলো সম্ভাব্য ভবিষ্যৎ সেবা। প্রয়োজন অনুযায়ী পরিকল্পনা পরিবর্তিত হতে পারে।</p></div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {futureFeatures.map(({ icon: Icon, title, description }, index) => <motion.article key={title} custom={index} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} whileHover={reduceMotion ? undefined : { y: -5 }} className="group flex min-h-[230px] flex-col rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_8px_28px_-22px_rgba(16,43,61,0.35)] transition-shadow hover:shadow-[0_18px_38px_-24px_rgba(16,43,61,0.35)] sm:p-6">
                <div className="flex items-start justify-between gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700 transition-colors group-hover:bg-emerald-700 group-hover:text-white"><Icon size={21} strokeWidth={1.8} aria-hidden="true" /></span><span className="shrink-0 rounded-full border border-sun-200 bg-sun-50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-amber-800">ভবিষ্যৎ ভাবনা</span></div>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-navy-900">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600 sm:text-[13px]">{description}</p>
              </motion.article>)}
            </div>
          </Container>
        </section>

        <section className="relative overflow-hidden py-16 sm:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-[#eef7f2] via-[#f8faf7] to-[#fff4d4]/65" />
          <Container className="relative">
            <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">সম্ভাব্য পথরেখা</p><h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-navy-900 sm:text-4xl">বিদ্যালয় পরিবারের জন্য পরিকল্পনা</h2><p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">এটি সম্ভাব্য ধাপগুলোর একটি ধারণা।</p></div>
            <div className="relative mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <div className="absolute left-[8%] right-[8%] top-8 hidden h-px bg-emerald-200 lg:block" />
              {roadmap.map(({ number, icon: Icon, title, text }, index) => <motion.article key={number} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.45, delay: reduceMotion ? 0 : index * 0.08 }} className="relative rounded-3xl border border-white bg-white/80 p-5 shadow-soft backdrop-blur-sm sm:p-6"><div className="relative z-10 flex items-center gap-3"><span className="grid h-14 w-14 place-items-center rounded-2xl border-4 border-[#eef7f2] bg-emerald-700 text-white"><Icon size={20} aria-hidden="true" /></span><span className="font-mono text-xs font-bold tracking-widest text-emerald-700">{number}</span></div><h3 className="mt-5 font-display text-lg font-semibold text-navy-900">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></motion.article>)}
            </div>
            <p className="mx-auto mt-8 max-w-3xl text-center text-xs leading-5 text-slate-500">সেবার পরিধি ও সময় বিদ্যালয়ের অগ্রাধিকারের ওপর নির্ভর করবে।</p>
          </Container>
        </section>

        <section className="py-16 sm:py-20">
          <Container><div className="relative overflow-hidden rounded-[2rem] bg-navy-900 px-6 py-10 text-center text-white shadow-[0_25px_55px_-30px_rgba(16,43,61,0.5)] sm:px-12 sm:py-14"><div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-emerald-600/30 blur-2xl" /><div className="relative mx-auto max-w-2xl"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-sun-200"><Sparkles size={22} aria-hidden="true" /></span><h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">উজ্জ্বল ভবিষ্যতের শুরু প্রথম পদক্ষেপে।</h2><p className="mt-4 text-sm leading-7 text-slate-300">সৃজন স্কুলে ভর্তির প্রক্রিয়া সম্পর্কে জানুন।</p><Button href="/apply" size="lg" className="mt-7">ভর্তি সম্পর্কে জানুন <ArrowRight size={16} aria-hidden="true" /></Button></div></div></Container>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default FuturePlansPage;
