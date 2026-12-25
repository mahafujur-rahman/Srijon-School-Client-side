import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ImagePlus,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Button, Container, Footer, FormField, Navbar } from '../components';
import { createApplication, getApplicationError } from '../services/applicationService';
import { banglaNumber, classLabel, englishDigits, genderLabel } from '../config/bangla';

const classOptions = ['Nursery', 'KG', ...Array.from({ length: 10 }, (_, index) => `Class ${index + 1}`)];

const initialForm = {
  studentFullName: '',
  dateOfBirth: '',
  gender: '',
  applyingClass: '',
  fatherName: '',
  motherName: '',
  parentPhone: '',
  email: '',
  presentAddress: '',
  previousSchool: '',
  studentPhoto: null,
};

const genderOptions = [
  { value: 'Female', label: 'Female' },
  { value: 'Male', label: 'Male' },
  { value: 'Other', label: 'Other' },
  { value: 'Prefer not to say', label: 'Prefer not to say' },
].map((option) => ({ ...option, label: genderLabel(option.value) }));

function validateForm(form) {
  const errors = {};
  const requiredText = [
    ['studentFullName', "শিক্ষার্থীর পূর্ণ নাম লিখুন।"],
    ['dateOfBirth', 'জন্মতারিখ নির্বাচন করুন।'],
    ['gender', 'লিঙ্গ নির্বাচন করুন।'],
    ['applyingClass', 'শ্রেণি নির্বাচন করুন।'],
    ['fatherName', "পিতার নাম লিখুন।"],
    ['motherName', "মাতার নাম লিখুন।"],
    ['parentPhone', 'অভিভাবকের ফোন নম্বর লিখুন।'],
    ['presentAddress', 'বর্তমান ঠিকানা লিখুন।'],
    ['previousSchool', 'পূর্ববর্তী বিদ্যালয়ের নাম লিখুন, প্রথম বিদ্যালয় হলে N/A লিখুন।'],
  ];

  requiredText.forEach(([field, message]) => {
    if (!String(form[field] || '').trim()) errors[field] = message;
  });

  if (form.studentFullName.trim() && form.studentFullName.trim().length < 2) {
    errors.studentFullName = 'কমপক্ষে ২টি অক্ষর লিখুন।';
  }

  if (form.dateOfBirth) {
    const selectedDate = new Date(`${form.dateOfBirth}T00:00:00`);
    if (Number.isNaN(selectedDate.getTime())) errors.dateOfBirth = 'সঠিক জন্মতারিখ লিখুন।';
    else if (selectedDate > new Date()) errors.dateOfBirth = 'জন্মতারিখ ভবিষ্যতের হতে পারে না।';
  }

  const normalizedPhone = englishDigits(form.parentPhone).replace(/[\s()-]/g, '');
  if (form.parentPhone.trim() && !/^(?:\+?8801[3-9]\d{8}|01[3-9]\d{8})$/.test(normalizedPhone)) {
    errors.parentPhone = 'সঠিক বাংলাদেশি মোবাইল নম্বর লিখুন।';
  }

  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'সঠিক ইমেইল লিখুন অথবা ঘরটি খালি রাখুন।';
  }

  if (!form.studentPhoto) errors.studentPhoto = 'শিক্ষার্থীর ছবি নির্বাচন করুন।';
  else if (!['image/jpeg', 'image/png', 'image/webp'].includes(form.studentPhoto.type)) errors.studentPhoto = 'PNG, JPEG বা WebP ছবি নির্বাচন করুন।';
  else if (form.studentPhoto.size > 5 * 1024 * 1024) errors.studentPhoto = 'ছবির আকার সর্বোচ্চ ৫ মেগাবাইট হতে হবে।';

  return errors;
}

function StepProgress({ currentStep }) {
  const steps = [
    { number: 1, title: 'শ্রেণি নির্বাচন', icon: ClipboardCheck },
    { number: 2, title: 'শিক্ষার্থীর বিবরণ', icon: FileText },
  ];

  return (
    <ol aria-label="আবেদনের ধাপ" className="mx-auto flex w-full max-w-xl items-center">
      {steps.map((step, index) => {
        const complete = currentStep > step.number;
        const active = currentStep === step.number;
        const Icon = complete ? Check : step.icon;
        return <li key={step.number} className="flex min-w-0 flex-1 items-center last:flex-none">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors ${active || complete ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-200 bg-white text-slate-400'}`} aria-current={active ? 'step' : undefined}>
              <Icon size={17} aria-hidden="true" />
            </span>
            <span className="hidden min-w-0 sm:block"><span className={`block text-[10px] font-semibold uppercase tracking-[0.12em] ${active ? 'text-emerald-700' : 'text-slate-400'}`}>ধাপ {banglaNumber(step.number)}</span><span className={`mt-0.5 block truncate text-xs font-semibold ${active ? 'text-navy-900' : 'text-slate-500'}`}>{step.title}</span></span>
          </div>
          {index === 0 && <span className={`mx-3 h-px flex-1 sm:mx-5 ${currentStep > 1 ? 'bg-emerald-500' : 'bg-slate-200'}`} aria-hidden="true" />}
        </li>;
      })}
    </ol>
  );
}

function PhotoField({ file, onChange, error }) {
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    if (!file) {
      setPreviewUrl('');
      return undefined;
    }
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <div>
      <label htmlFor="studentPhoto" className="block text-sm font-semibold text-navy-900">শিক্ষার্থীর ছবি <span className="ml-1 text-rose-600" aria-hidden="true">*</span></label>
      <div className={`mt-2 rounded-2xl border border-dashed p-4 transition-colors sm:p-5 ${error ? 'border-rose-400 bg-rose-50/50' : 'border-slate-300 bg-slate-50/70 hover:border-emerald-400'}`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-emerald-50 text-emerald-700">
            {previewUrl ? <img src={previewUrl} alt="নির্বাচিত ছবির পূর্বরূপ" className="h-full w-full object-cover" /> : <ImagePlus size={25} aria-hidden="true" />}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-navy-900">শিক্ষার্থীর পরিষ্কার ছবি নির্বাচন করুন</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">সর্বোচ্চ ৫ মেগাবাইটের PNG, JPEG বা WebP ছবি দিন। আবেদনের সঙ্গে ছবিটি জমা হবে।</p>
            <label htmlFor="studentPhoto" className="mt-3 inline-flex min-h-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white px-4 text-xs font-semibold text-navy-900 transition-colors hover:border-emerald-500 hover:text-emerald-700 focus-within:ring-2 focus-within:ring-emerald-600">
              {file ? 'অন্য ছবি বেছে নিন' : 'ছবি বেছে নিন'}
            </label>
            <input id="studentPhoto" type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" aria-invalid={Boolean(error)} aria-describedby={error ? 'studentPhoto-error' : 'studentPhoto-hint'} onChange={(event) => onChange(event.target.files?.[0] || null)} />
            {file && <p className="mt-2 max-w-full truncate text-xs text-slate-600">{file.name}</p>}
          </div>
        </div>
      </div>
      {!error && <p id="studentPhoto-hint" className="mt-1.5 text-xs text-slate-500">জমা দেওয়ার আগে এখানে ছবি দেখা যাবে।</p>}
      {error && <p id="studentPhoto-error" className="mt-1.5 text-xs font-medium text-rose-700" role="alert">{error}</p>}
    </div>
  );
}

function ClassSelection({ selectedClass, onSelect, onContinue }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section key="class-selection" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }} transition={{ duration: reduceMotion ? 0 : 0.25 }} aria-labelledby="class-selection-heading">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-sun-100 text-emerald-800"><Sparkles size={22} aria-hidden="true" /></span>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.19em] text-emerald-700">আবেদন শুরু করুন</p>
        <h1 id="class-selection-heading" className="mt-2 font-display text-3xl font-semibold tracking-[-0.035em] text-navy-900 sm:text-4xl">কোন শ্রেণিতে ভর্তি হতে চান?</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">প্রথমে শ্রেণি নির্বাচন করুন। পরের ধাপে শিক্ষার্থী ও অভিভাবকের তথ্য দিন।</p>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {classOptions.map((className, index) => {
          const selected = selectedClass === className;
          return <motion.button key={className} type="button" onClick={() => onSelect(className)} whileHover={reduceMotion ? undefined : { y: -2 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }} aria-pressed={selected} className={`group relative flex min-h-24 items-center justify-between rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 sm:min-h-28 sm:p-5 ${selected ? 'border-emerald-600 bg-emerald-50 shadow-soft' : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/40'}`}>
            <span><span className={`block text-[10px] font-bold uppercase tracking-[0.14em] ${selected ? 'text-emerald-700' : 'text-slate-400'}`}>{index < 2 ? 'প্রাথমিক প্রস্তুতি' : 'বিদ্যালয় পর্যায়'}</span><span className="mt-2 block font-display text-lg font-semibold text-navy-900 sm:text-xl">{classLabel(className)}</span></span>
            <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors ${selected ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300 bg-white text-transparent group-hover:border-emerald-500'}`}><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
          </motion.button>;
        })}
      </div>

      <div className="mt-7 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4 sm:flex-row sm:p-5">
        <p className="text-sm text-slate-700">{selectedClass ? <>নির্বাচিত শ্রেণি <strong className="text-navy-900">{classLabel(selectedClass)}</strong></> : 'এগিয়ে যেতে একটি শ্রেণি নির্বাচন করুন।'}</p>
        <Button type="button" size="lg" disabled={!selectedClass} onClick={onContinue}>শিক্ষার্থীর তথ্য দিন <ArrowRight size={16} aria-hidden="true" /></Button>
      </div>
    </motion.section>
  );
}

function ApplicationForm({ form, errors, submitting, submissionError, onChange, onPhotoChange, onBack, onSubmit }) {
  const reduceMotion = useReducedMotion();
  const localToday = new Date();
  const today = [localToday.getFullYear(), String(localToday.getMonth() + 1).padStart(2, '0'), String(localToday.getDate()).padStart(2, '0')].join('-');

  return (
    <motion.section key="application-form" initial={reduceMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -8 }} transition={{ duration: reduceMotion ? 0 : 0.25 }} aria-labelledby="application-form-heading">
      <div className="mb-7 flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">শিক্ষার্থীর আবেদন</p><h1 id="application-form-heading" className="mt-2 font-display text-3xl font-semibold tracking-[-0.035em] text-navy-900 sm:text-4xl">শিক্ষার্থীর তথ্য লিখুন</h1><p className="mt-2 text-sm text-slate-600">চিহ্নিত ঘরগুলো <span className="font-bold text-rose-600">*</span> পূরণ করা আবশ্যক।</p></div>
        <div className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800"><CheckCircle2 size={16} aria-hidden="true" /> আবেদনকৃত শ্রেণি {classLabel(form.applyingClass)}</div>
      </div>

      <form noValidate onSubmit={onSubmit} aria-busy={submitting} className="space-y-8">
        <section aria-labelledby="student-details-heading">
          <h2 id="student-details-heading" className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-navy-900"><span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><FileText size={16} aria-hidden="true" /></span>শিক্ষার্থীর তথ্য</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <FormField id="studentFullName" name="studentFullName" label="শিক্ষার্থীর পূর্ণ নাম" autoComplete="name" placeholder="শিক্ষার্থীর পূর্ণ নাম লিখুন" required value={form.studentFullName} error={errors.studentFullName} onChange={onChange} />
            <FormField id="dateOfBirth" name="dateOfBirth" label="জন্মতারিখ" type="date" max={today} required value={form.dateOfBirth} error={errors.dateOfBirth} onChange={onChange} />
            <FormField id="gender" name="gender" label="লিঙ্গ" as="select" required options={genderOptions} value={form.gender} error={errors.gender} onChange={onChange} />
            <FormField id="applyingClass" name="applyingClass" label="আবেদনকৃত শ্রেণি" as="select" required options={classOptions.map((className) => ({ value: className, label: classLabel(className) }))} value={form.applyingClass} error={errors.applyingClass} onChange={onChange} />
          </div>
        </section>

        <section aria-labelledby="guardian-details-heading" className="border-t border-slate-100 pt-7">
          <h2 id="guardian-details-heading" className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-navy-900"><span className="grid h-8 w-8 place-items-center rounded-lg bg-sun-100 text-emerald-800"><ShieldCheck size={16} aria-hidden="true" /></span>অভিভাবকের তথ্য</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <FormField id="fatherName" name="fatherName" label="পিতার নাম" autoComplete="off" placeholder="পিতার পূর্ণ নাম লিখুন" required value={form.fatherName} error={errors.fatherName} onChange={onChange} />
            <FormField id="motherName" name="motherName" label="মাতার নাম" autoComplete="off" placeholder="মাতার পূর্ণ নাম লিখুন" required value={form.motherName} error={errors.motherName} onChange={onChange} />
            <FormField id="parentPhone" name="parentPhone" label="অভিভাবকের ফোন" type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXXXXXXXX অথবা +8801XXXXXXXXX" hint="বাংলাদেশের মোবাইল নম্বর লিখুন, যেমন ০১৭১২৩৪৫৬৭৮ বা +8801712345678।" required value={form.parentPhone} error={errors.parentPhone} onChange={onChange} />
            <FormField id="email" name="email" label="ইমেইল" type="email" autoComplete="email" placeholder="name@example.com" optional value={form.email} error={errors.email} onChange={onChange} />
          </div>
        </section>

        <section aria-labelledby="school-history-heading" className="border-t border-slate-100 pt-7">
          <h2 id="school-history-heading" className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-navy-900"><span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700"><ImagePlus size={16} aria-hidden="true" /></span>ঠিকানা, পূর্ববর্তী বিদ্যালয় ও ছবি</h2>
          <div className="space-y-5">
            <FormField id="presentAddress" name="presentAddress" label="বর্তমান ঠিকানা" as="textarea" autoComplete="street-address" placeholder="শিক্ষার্থীর বর্তমান ঠিকানা লিখুন" required value={form.presentAddress} error={errors.presentAddress} onChange={onChange} />
            <FormField id="previousSchool" name="previousSchool" label="পূর্ববর্তী বিদ্যালয়" placeholder="বিদ্যালয়ের নাম লিখুন অথবা N/A" hint="প্রথম বিদ্যালয় হলে N/A লিখুন।" required value={form.previousSchool} error={errors.previousSchool} onChange={onChange} />
            <PhotoField file={form.studentPhoto} onChange={onPhotoChange} error={errors.studentPhoto} />
          </div>
        </section>

        {submissionError && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800" role="alert">{submissionError}</div>}
        {Object.keys(errors).length > 0 && <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800" role="alert">চিহ্নিত ঘরগুলো দেখে আবার চেষ্টা করুন।</div>}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Button type="button" variant="outline" onClick={onBack} disabled={submitting}><ArrowLeft size={16} aria-hidden="true" /> শ্রেণি নির্বাচনে ফিরুন</Button>
          <Button type="submit" size="lg" disabled={submitting} className="w-full sm:w-auto">
            {submitting ? <><LoaderCircle size={17} className="animate-spin motion-reduce:animate-none" aria-hidden="true" /> আবেদন জমা হচ্ছে…</> : <>আবেদন জমা দিন <ArrowRight size={17} aria-hidden="true" /></>}
          </Button>
        </div>
      </form>
    </motion.section>
  );
}

function SuccessScreen({ applicationId, studentName, applyingClass, onStartAgain }) {
  const reduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  async function copyId() {
    try {
      await navigator.clipboard.writeText(applicationId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <motion.section initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.3 }} className="mx-auto max-w-2xl text-center" aria-labelledby="success-heading" role="status" aria-live="polite">
      <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-700"><CheckCircle2 size={34} strokeWidth={1.8} aria-hidden="true" /></span>
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">আবেদন গৃহীত হয়েছে</p>
      <h1 id="success-heading" className="mt-2 font-display text-3xl font-semibold tracking-[-0.035em] text-navy-900 sm:text-4xl">আপনার আবেদন জমা হয়েছে</h1>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600">ধন্যবাদ, {studentName}। আপনার আবেদন সংরক্ষিত হয়েছে। নিচের আবেদন নম্বরটি নিজের কাছে রাখুন।</p>

      <div className="mt-8 rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5 text-left sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-800">আবেদন নম্বর</p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="break-all font-mono text-2xl font-bold tracking-wide text-navy-900 sm:text-3xl">{applicationId}</p>
          <Button type="button" variant="outline" size="sm" onClick={copyId} className="shrink-0">{copied ? <><Check size={15} aria-hidden="true" /> কপি হয়েছে</> : 'নম্বর কপি করুন'}</Button>
        </div>
        <div className="mt-5 flex flex-col gap-2 border-t border-emerald-200/70 pt-4 text-sm text-slate-600 sm:flex-row sm:justify-between"><span>{studentName} · {classLabel(applyingClass)}</span><span>রাজশাহী, বাংলাদেশ</span></div>
      </div>

      <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><Button href="/">হোমে ফিরুন <ArrowRight size={16} aria-hidden="true" /></Button><Button type="button" variant="outline" onClick={onStartAgain}>আরেকটি আবেদন শুরু করুন</Button></div>
    </motion.section>
  );
}

export default function ApplyPage() {
  const [step, setStep] = useState(1);
  const [selectedClass, setSelectedClass] = useState('');
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [applicationId, setApplicationId] = useState('');
  const [submittedApplicant, setSubmittedApplicant] = useState(null);
  const [submissionError, setSubmissionError] = useState('');
  const submissionLock = useRef(false);
  const reduceMotion = useReducedMotion();

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: name === 'parentPhone' ? englishDigits(value) : value }));
    if (errors[name]) setErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
    if (submissionError) setSubmissionError('');
  }

  function selectClass(className) {
    setSelectedClass(className);
    setForm((current) => ({ ...current, applyingClass: className }));
  }

  function continueToForm() {
    if (!selectedClass) return;
    setErrors({});
    setStep(2);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function returnToClassSelection() {
    setErrors({});
    setStep(1);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submissionLock.current) return;
    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalidField = Object.keys(nextErrors)[0];
      document.getElementById(firstInvalidField)?.focus();
      return;
    }

    submissionLock.current = true;
    setSubmitting(true);
    setSubmissionError('');
    try {
      const student = await createApplication(form);
      if (!student?.applicationId) throw new Error('সার্ভার আবেদন নম্বর দেয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।');
      setApplicationId(student.applicationId);
      setSubmittedApplicant({ studentName: student.studentName, applyingClass: student.applyingClass });
      setForm({ ...initialForm });
      setSelectedClass('');
      setErrors({});
      setStep(3);
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    } catch (error) {
      const result = getApplicationError(error);
      const fieldNames = { studentName: 'studentFullName', guardianPhone: 'parentPhone' };
      const fieldErrors = Object.fromEntries(Object.entries(result.fieldErrors)
        .filter(([, message]) => typeof message === 'string')
        .map(([field, message]) => [fieldNames[field] || field, message]));
      setErrors(fieldErrors);
      setSubmissionError(result.message);
      const firstInvalidField = Object.keys(fieldErrors)[0];
      if (firstInvalidField) document.getElementById(firstInvalidField)?.focus();
    } finally {
      submissionLock.current = false;
      setSubmitting(false);
    }
  }

  function startAgain() {
    setForm(initialForm);
    setSelectedClass('');
    setErrors({});
    setApplicationId('');
    setSubmittedApplicant(null);
    setSubmissionError('');
    setStep(1);
  }

  return (
    <div className="min-h-screen bg-[#fffefa] text-navy-900">
      <Navbar />
      <main className="relative min-h-[70vh] overflow-hidden py-9 sm:py-14">
        <div className="pointer-events-none absolute -right-48 -top-56 h-[34rem] w-[34rem] rounded-full bg-emerald-100/65 blur-3xl" />
        <Container className="relative">
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-center sm:justify-between">
            <a href="/" className="inline-flex w-fit items-center gap-2 text-xs font-semibold text-slate-600 transition-colors hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"><ArrowLeft size={15} aria-hidden="true" /> হোমে ফিরুন</a>
            {step < 3 && <StepProgress currentStep={step} />}
          </div>

          <div className={`mx-auto max-w-5xl rounded-[2rem] border border-slate-100 bg-white p-5 shadow-soft sm:p-8 lg:p-10 ${step === 1 ? 'max-w-5xl' : ''}`}>
            <AnimatePresence mode="wait">
              {step === 1 && <ClassSelection selectedClass={selectedClass} onSelect={selectClass} onContinue={continueToForm} />}
              {step === 2 && <ApplicationForm form={form} errors={errors} submitting={submitting} submissionError={submissionError} onChange={updateField} onPhotoChange={(studentPhoto) => { setForm((current) => ({ ...current, studentPhoto })); setErrors((current) => { const next = { ...current }; delete next.studentPhoto; return next; }); setSubmissionError(''); }} onBack={returnToClassSelection} onSubmit={handleSubmit} />}
              {step === 3 && submittedApplicant && <SuccessScreen applicationId={applicationId} studentName={submittedApplicant.studentName} applyingClass={submittedApplicant.applyingClass} onStartAgain={startAgain} />}
            </AnimatePresence>
          </div>

          {step < 3 && <p className="mx-auto mt-5 flex max-w-3xl items-center justify-center gap-2 px-3 text-center text-[11px] leading-5 text-slate-500"><ShieldCheck size={14} className="shrink-0 text-emerald-700" aria-hidden="true" />আবেদন জমা দেওয়ার পরেই তথ্য পাঠানো হবে।</p>}
        </Container>
      </main>
      <Footer />
    </div>
  );
}
