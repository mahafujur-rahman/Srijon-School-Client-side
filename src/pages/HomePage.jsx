import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  Brain,
  CalendarDays,
  ChevronRight,
  Compass,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Button, Container, FeatureCard, Footer, Navbar, Reveal, SectionHeading } from '../components';
import { classLabel } from '../config/bangla';

const classes = ['Nursery', 'KG', ...Array.from({ length: 10 }, (_, index) => `Class ${index + 1}`)];

const reasons = [
  { icon: Brain, title: 'উদ্দেশ্যপূর্ণ শিক্ষা', text: 'প্রতিটি বিষয় বুঝে শেখা এবং প্রশ্ন করার আগ্রহকে গুরুত্ব দেওয়া।' },
  { icon: HeartHandshake, title: 'প্রতিটি শিক্ষার্থীর যত্ন', text: 'শিক্ষার্থীর নিজস্ব শেখার গতি ও প্রয়োজনকে সম্মান করা।' },
  { icon: Compass, title: 'আগামীর প্রস্তুতি', text: 'জ্ঞান, দক্ষতা ও আত্মবিশ্বাস গড়ে তোলার দিকে মনোযোগ।' },
];

const facilities = [
  { icon: UsersRound, title: 'স্কাউট দলের মুহূর্ত', text: 'স্কাউট পোশাকে শিক্ষার্থীদের দলগত ছবি।', image: '/school-images/srijon-scout-group.jpg', imageAlt: 'স্কাউট পোশাকে শিক্ষার্থী ও প্রাপ্তবয়স্কদের দলগত ছবি' },
  { icon: GraduationCap, title: 'স্কাউটদের সারিবদ্ধতা', text: 'স্কাউট পোশাকে সারিবদ্ধ শিক্ষার্থীদের একটি মুহূর্ত।', image: '/school-images/srijon-scout-line.jpg', imageAlt: 'স্কাউট পোশাকে সারিবদ্ধ শিক্ষার্থীরা' },
  { icon: Sparkles, title: 'সম্মাননার মুহূর্ত', text: 'ট্রফি ও পদকসহ সম্মাননার একটি মুহূর্ত।', image: '/school-images/srijon-recognition.jpg', imageAlt: 'ট্রফি ও পদকসহ সম্মাননা অনুষ্ঠানে কয়েকজন' },
];

const activities = [
  { icon: CalendarDays, title: 'কার্যক্রমের নাম', text: 'কার্যক্রমের বিস্তারিত তথ্য এখানে যুক্ত করা হবে।' },
  { icon: UsersRound, title: 'কার্যক্রমের নাম', text: 'কার্যক্রমের বিস্তারিত তথ্য এখানে যুক্ত করা হবে।' },
  { icon: Sparkles, title: 'কার্যক্রমের নাম', text: 'কার্যক্রমের বিস্তারিত তথ্য এখানে যুক্ত করা হবে।' },
];

const testimonials = [
  { role: 'অভিভাবকের নমুনা বক্তব্য', quote: '“শেখার পরিবেশ আমাদের সন্তানের কৌতূহল ও আত্মবিশ্বাস বাড়াতে সাহায্য করেছে।”' },
  { role: 'শিক্ষার্থীর নমুনা বক্তব্য', quote: '“সহপাঠীদের সঙ্গে নতুন বিষয় জানতে আমার ভালো লাগে।”' },
  { role: 'পরিবারের নমুনা বক্তব্য', quote: '“শেখার সময় আমাদের সন্তান যে উৎসাহ পায়, তা আমরা মূল্য দিই।”' },
];

const heroImage = '/school-images/bangladesh-classroom.jpg';

const imageCredits = [
  ['শ্রেণিকক্ষ', 'Jubair1985', 'Class_Room_International_Bangladesh_Hope_School.jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
  ['বিদ্যালয়ের সমাবেশ', 'Meferdous31', 'School_Assembly_.jpg', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'],
];

function ImageCredits() {
  return <details className="mx-auto max-w-7xl px-5 py-5 text-xs text-slate-600 sm:px-8 lg:px-10">
    <summary className="cursor-pointer font-semibold text-emerald-800">ছবির উৎস ও লাইসেন্স</summary>
    <p className="mt-3">ছবিগুলো বাংলাদেশের অন্যান্য বিদ্যালয়ের প্রতীকী ছবি। এগুলো সৃজন স্কুলের নিজস্ব ছবি নয়। পর্দায় দেখানোর জন্য আকার ও দৃশ্যমান অংশ পরিবর্তিত হতে পারে।</p>
    <ul className="mt-3 space-y-2">{imageCredits.map(([label, author, file, license, url]) => <li key={file}>
      <a className="underline" href={`https://commons.wikimedia.org/wiki/File:${file}`}>{label}</a> · {author} · <a className="underline" href={url}>{license}</a>
    </li>)}</ul>
  </details>;
}

function ImageNote() {
  return <span className="absolute bottom-3 left-3 z-10 rounded-full border border-white/25 bg-navy-950/55 px-3 py-1.5 text-[10px] font-semibold text-white backdrop-blur-md">বাংলাদেশের বিদ্যালয়ের প্রতীকী ছবি</span>;
}

function HomePage() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="min-h-screen overflow-hidden bg-[#fffefa] text-navy-900">
      <Navbar />

      <main>
        <section className="relative isolate overflow-hidden pb-16 pt-9 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
          <div className="absolute -right-28 -top-32 -z-10 h-[38rem] w-[38rem] rounded-full bg-emerald-100/70 blur-3xl" />
          <div className="absolute -bottom-40 left-[-15rem] -z-10 h-[32rem] w-[32rem] rounded-full bg-sun-100/80 blur-3xl" />
          <Container className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
            <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }} className="relative z-10 max-w-2xl">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/85 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-emerald-800 shadow-sm">
                <MapPin size={14} className="text-emerald-700" aria-hidden="true" /> রাজশাহী, বাংলাদেশ
              </div>
              <p className="mb-3 text-sm font-bold uppercase tracking-[0.19em] text-emerald-700 sm:text-base">সৃজন স্কুলে স্বাগতম</p>
              <h1 className="font-display text-[2.8rem] font-semibold leading-[1.06] tracking-[-0.05em] text-navy-900 sm:text-6xl lg:text-[4.35rem]">
                জ্ঞানে গড়ি <span className="relative inline-block text-emerald-700">আলোকিত ভবিষ্যৎ<svg className="absolute -bottom-2 left-0 h-3 w-full text-sun-400" viewBox="0 0 220 14" fill="none" aria-hidden="true"><path d="M4 10C59 2 150 1 216 8" stroke="currentColor" strokeWidth="6" strokeLinecap="round" /></svg></span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                কল্পনা, অনুসন্ধান আর শেখার আনন্দে বেড়ে উঠুক প্রতিটি শিক্ষার্থী। সৃজন স্কুলে আপনার সন্তানের শিক্ষাযাত্রার প্রথম পদক্ষেপ নিন।
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/apply" size="lg">ভর্তির আবেদন <ArrowRight size={17} aria-hidden="true" /></Button>
                <a href="#about" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold text-navy-800 transition-colors hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600">
                  আমাদের সম্পর্কে জানুন <ArrowDown size={15} aria-hidden="true" />
                </a>
              </div>
              <div className="mt-9 flex items-center gap-3 border-t border-emerald-900/10 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-sun-100 text-emerald-800"><GraduationCap size={19} aria-hidden="true" /></span>
                <p className="text-xs leading-5 text-slate-600"><strong className="block text-sm text-navy-900">নার্সারি থেকে দশম শ্রেণি</strong>শ্রেণিগুলো দেখুন</p>
              </div>
            </motion.div>

            <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.96, x: 18 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-[44rem] lg:mx-0">
              <div className="absolute -left-4 -top-4 h-28 w-28 rounded-tl-[2.5rem] border-l-2 border-t-2 border-sun-400 sm:-left-6 sm:-top-6 sm:h-36 sm:w-36" />
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-emerald-100 shadow-[0_30px_70px_-30px_rgba(16,43,61,0.4)] sm:rounded-[2.5rem]">
                <motion.img src={heroImage} alt="শ্রেণিকক্ষে একসঙ্গে শেখার প্রতীকী ছবি" fetchPriority="high" className="h-full w-full object-cover" whileHover={reduceMotion ? undefined : { scale: 1.035 }} transition={{ duration: 0.65, ease: 'easeOut' }} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/0 to-transparent" />
                <div className="absolute bottom-8 left-7 right-7 sm:bottom-10 sm:left-10 sm:right-10">
                  <div className="max-w-sm rounded-2xl border border-white/20 bg-white/15 p-4 text-white shadow-lg backdrop-blur-lg sm:p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-sun-100">আলোকিত শুরু</span>
                    <p className="mt-1 font-display text-xl font-semibold sm:text-2xl">অপেক্ষায় আছে সম্ভাবনার নতুন দিগন্ত।</p>
                  </div>
                </div>
                <ImageNote />
              </div>
              <div className="absolute -bottom-5 -right-2 -z-10 h-28 w-28 rounded-full bg-emerald-700 sm:-bottom-8 sm:-right-5 sm:h-40 sm:w-40" />
              <div className="absolute -right-2 top-8 hidden rounded-2xl border border-white/60 bg-white/90 p-4 shadow-soft backdrop-blur sm:block lg:-right-8 lg:top-12">
                <p className="text-xs font-semibold text-slate-500">শেখার শুরু</p><p className="mt-1 font-display text-lg font-semibold text-navy-900">একটি প্রশ্ন থেকে।</p>
              </div>
            </motion.div>
          </Container>
        </section>

        <section id="about" className="scroll-mt-24 border-y border-slate-100 bg-white py-16 sm:py-24">
          <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative order-2 lg:order-1">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-sun-100 shadow-soft">
                <img src="/school-images/bangladesh-assembly.jpg" alt="বাংলাদেশের একটি বিদ্যালয়ে শিক্ষার্থীদের সমাবেশ" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]" />
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/25 to-transparent" />
                <ImageNote />
              </div>
              <div className="absolute -bottom-5 -right-3 rounded-2xl border border-emerald-100 bg-white p-4 shadow-soft sm:bottom-7 sm:-right-7 sm:p-5">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-sun-100 text-emerald-800"><BookOpenCheck size={20} aria-hidden="true" /></span><div><p className="text-xs text-slate-500">একসঙ্গে বেড়ে ওঠা</p><p className="font-semibold text-navy-900">ধাপে ধাপে এগিয়ে চলা</p></div></div>
              </div>
            </Reveal>
            <Reveal direction="right" className="order-1 lg:order-2">
              <SectionHeading eyebrow="সৃজন স্কুল সম্পর্কে" title="সম্ভাবনায় ভরা শিক্ষাযাত্রা" description="রাজশাহীর শিক্ষাঙ্গনে সৃজন স্কুলের এই আয়োজনে রয়েছে শেখা, চিন্তা ও সৃজনশীলতার প্রতি গুরুত্ব।" />
              <div className="mt-6 rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/70 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-800">বিদ্যালয়ের পরিচিতি</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">বিদ্যালয়ের বিস্তারিত পরিচিতি ও শিক্ষাদর্শ এখানে যুক্ত করা হবে।</p>
              </div>
              <Button href="/apply" variant="outline" className="mt-6">ভর্তির আবেদন <ArrowUpRight size={16} aria-hidden="true" /></Button>
            </Reveal>
          </Container>
        </section>

        <section className="py-16 sm:py-24">
          <Container>
            <Reveal><SectionHeading eyebrow="কেন সৃজন স্কুল" title="শিক্ষার্থীকে ঘিরে সুন্দর শুরুর প্রত্যয়" description="শেখার আনন্দ, যত্ন ও ভবিষ্যতের প্রস্তুতি আমাদের শিক্ষাভাবনার মূল বিষয়।" align="center" /></Reveal>
            <div className="mt-11 grid gap-4 md:grid-cols-3">
              {reasons.map((reason, index) => <Reveal key={reason.title} delay={index * 0.09} className="h-full">
                <div className="h-full rounded-3xl border border-slate-100 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-emerald-100 sm:p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-700"><reason.icon size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                  <h3 className="mt-5 font-display text-xl font-semibold text-navy-900">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{reason.text}</p>
                  <div className="mt-6 h-1 w-12 rounded-full bg-sun-400" />
                </div>
              </Reveal>)}
            </div>
          </Container>
        </section>

        <section id="classes" className="scroll-mt-24 overflow-hidden bg-navy-950 py-16 text-white sm:py-24">
          <div className="pointer-events-none absolute left-0 h-80 w-80 rounded-full bg-emerald-700/20 blur-3xl" />
          <Container className="relative">
            <Reveal><div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <SectionHeading eyebrow="একাডেমিক শ্রেণি" title="প্রতিটি ধাপে শেখার নতুন সুযোগ" description="নার্সারি থেকে দশম শ্রেণি পর্যন্ত শ্রেণিগুলো দেখুন।" className="text-white [&_h2]:text-white [&_p]:text-slate-300" />
              <p className="max-w-xs text-sm leading-6 text-slate-300 md:pb-1">আবেদন করতে নিচের বোতামে গিয়ে শ্রেণি নির্বাচন করুন।</p>
            </div></Reveal>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {classes.map((className, index) => <Reveal key={className} delay={(index % 6) * 0.035}>
                <a href="/apply" className="group flex min-h-24 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.055] p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/50 hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sun-400 sm:min-h-28 sm:p-5">
                  <span><span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-sun-400">{index < 2 ? 'প্রাথমিক প্রস্তুতি' : 'বিদ্যালয় পর্যায়'}</span><span className="mt-2 block font-display text-lg font-semibold text-white sm:text-xl">{classLabel(className)}</span></span>
                  <ChevronRight size={18} className="text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-sun-400" aria-hidden="true" />
                </a>
              </Reveal>)}
            </div>
            <div className="mt-9 flex flex-col items-start justify-between gap-5 rounded-3xl border border-white/10 bg-white/[0.055] p-5 sm:flex-row sm:items-center sm:p-7">
              <p className="max-w-xl text-sm leading-6 text-slate-300">শ্রেণি নির্বাচন নিয়ে সহায়তার তথ্য বিদ্যালয়ের পক্ষ থেকে জানানো হবে।</p>
              <Button href="/apply" variant="secondary" className="shrink-0">ভর্তির আবেদন <ArrowRight size={16} aria-hidden="true" /></Button>
            </div>
          </Container>
        </section>

        <section id="facilities" className="scroll-mt-24 py-16 sm:py-24">
          <Container>
            <Reveal><SectionHeading eyebrow="বিদ্যালয় জীবন" title="শেখার নানা আয়োজন" description="স্কাউট দল ও সম্মাননার কিছু মুহূর্ত।" /></Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {facilities.map((facility, index) => <Reveal key={`${facility.title}-${index}`} delay={index * 0.08}>
                <FeatureCard icon={facility.icon} image={facility.image} imageAlt={facility.imageAlt} title={facility.title} description={facility.text} />
              </Reveal>)}
            </div>
          </Container>
        </section>

        <section className="border-y border-emerald-100/70 bg-emerald-50/60 py-16 sm:py-24">
          <Container>
            <Reveal><SectionHeading eyebrow="বিদ্যালয়ের কার্যক্রম" title="পাঠের বাইরেও শেখার সুযোগ" description="বিদ্যালয়ের সহশিক্ষা কার্যক্রমের তথ্য এখানে যুক্ত করা হবে।" align="center" /></Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {activities.map((activity, index) => <Reveal key={activity.title + index} delay={index * 0.08}>
                <article className="flex h-full gap-4 rounded-3xl border border-white bg-white p-6 shadow-soft sm:p-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sun-100 text-emerald-800"><activity.icon size={21} aria-hidden="true" /></span>
                  <div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">কার্যক্রম</p><h3 className="mt-2 font-display text-xl font-semibold text-navy-900">{activity.title}</h3><p className="mt-3 text-sm leading-6 text-slate-600">{activity.text}</p></div>
                </article>
              </Reveal>)}
            </div>
          </Container>
        </section>

        <section className="py-16 sm:py-24">
          <Container>
            <Reveal><div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"><SectionHeading eyebrow="অনুভূতির কথা" title="বিদ্যালয় পরিবারের কথা" description="নিচের বক্তব্যগুলো নমুনা হিসেবে দেওয়া হয়েছে।" /><span className="inline-flex w-fit items-center gap-2 rounded-full border border-sun-400/60 bg-sun-100 px-3 py-2 text-[10px] font-bold uppercase tracking-[0.14em] text-navy-900"><Quote size={13} aria-hidden="true" /> নমুনা বক্তব্য</span></div></Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {testimonials.map((testimonial, index) => <Reveal key={testimonial.role} delay={index * 0.08}>
                <figure className="relative h-full overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-soft sm:p-7">
                  <span className="absolute right-5 top-4 font-display text-7xl leading-none text-emerald-50" aria-hidden="true">“</span>
                  <figcaption className="relative inline-flex rounded-full bg-sun-100 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-navy-900">নমুনা বক্তব্য</figcaption>
                  <blockquote className="relative mt-6 font-display text-lg font-medium leading-7 text-navy-900">{testimonial.quote}</blockquote>
                  <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-semibold text-emerald-800">{testimonial.role}</p>
                </figure>
              </Reveal>)}
            </div>
          </Container>
        </section>

        <section className="px-4 pb-16 sm:px-6 sm:pb-24">
          <Container className="relative overflow-hidden rounded-[2rem] bg-emerald-700 px-6 py-12 text-white shadow-[0_28px_60px_-30px_rgba(7,91,66,0.65)] sm:px-10 sm:py-16 lg:px-16">
            <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full border-[36px] border-white/[0.07]" />
            <div className="pointer-events-none absolute -bottom-36 right-1/3 h-64 w-64 rounded-full bg-sun-400/15 blur-2xl" />
            <Reveal className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-50"><Sparkles size={13} aria-hidden="true" /> পরবর্তী পদক্ষেপ</span><h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-4xl">শিক্ষাযাত্রা শুরু করতে প্রস্তুত?</h2><p className="mt-3 max-w-xl text-sm leading-6 text-emerald-50/85 sm:text-base">সৃজন স্কুল, রাজশাহীতে ভর্তির আবেদন প্রক্রিয়া শুরু করুন।</p></div>
              <Button href="/apply" variant="secondary" size="lg" className="shrink-0">ভর্তির আবেদন <ArrowRight size={17} aria-hidden="true" /></Button>
            </Reveal>
          </Container>
        </section>

        <section id="contact" className="scroll-mt-24 border-t border-slate-100 bg-white py-16 sm:py-24">
          <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal><SectionHeading eyebrow="যোগাযোগ" title="আপনার পরিবারের কথা শুনতে চাই" description="বিদ্যালয়ের নিশ্চিত যোগাযোগের তথ্য এখানে দেওয়া হবে।" />
              <Button href="/apply" className="mt-7">ভর্তির আবেদন <ArrowRight size={16} aria-hidden="true" /></Button>
            </Reveal>
            <Reveal direction="right"><div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: MapPin, label: 'অবস্থান', value: 'রাজশাহী, বাংলাদেশ', note: 'রাজশাহী, বাংলাদেশ' },
                { icon: MapPin, label: 'বিদ্যালয়ের ঠিকানা', value: 'ঠিকানা সংযোজনাধীন', note: 'তথ্য সংযোজনাধীন' },
                { icon: Phone, label: 'ভর্তির যোগাযোগ নম্বর', value: 'ফোন নম্বর সংযোজনাধীন', note: 'তথ্য সংযোজনাধীন' },
                { icon: MessageCircle, label: 'ইমেইল ঠিকানা', value: 'ইমেইল সংযোজনাধীন', note: 'তথ্য সংযোজনাধীন' },
              ].map((item) => <div key={item.label} className="rounded-2xl border border-slate-100 bg-[#fffefa] p-5 transition-colors hover:border-emerald-100">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><item.icon size={19} aria-hidden="true" /></span>
                <p className="mt-4 text-xs font-semibold text-slate-500">{item.label}</p><p className="mt-1 break-words font-semibold text-navy-900">{item.value}</p><p className="mt-2 text-[10px] text-slate-400">{item.note}</p>
              </div>)}
            </div></Reveal>
          </Container>
        </section>
      </main>

      <ImageCredits />
      <Footer />
    </div>
  );
}

export default HomePage;
