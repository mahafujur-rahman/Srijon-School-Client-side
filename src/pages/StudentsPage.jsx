import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  ClipboardList,
  Download,
  Eye,
  FilePenLine,
  FilterX,
  GraduationCap,
  LoaderCircle,
  RefreshCw,
  Search,
  Trash2,
  UserRound,
  X,
} from 'lucide-react';
import { Button, Container, Footer, FormField, Loading, Navbar } from '../components';
import { deleteStudent, getStudent, getStudentApiError, getStudentPhoto, getStudentPhotoBlob, getStudents, updateStudent } from '../services/studentService';
import { downloadStudentApplicationPdf } from '../services/studentApplicationPdf';
import { banglaNumber, classLabel, englishDigits, genderLabel } from '../config/bangla';

const classOptions = ['Nursery', 'KG', ...Array.from({ length: 10 }, (_, index) => `Class ${index + 1}`)];
const pageSize = 10;

const emptyEditForm = {
  studentName: '',
  dateOfBirth: '',
  gender: '',
  applyingClass: '',
  fatherName: '',
  motherName: '',
  guardianPhone: '',
  email: '',
  presentAddress: '',
  previousSchool: '',
};

const genderOptions = ['Female', 'Male', 'Other', 'Prefer not to say'].map((value) => ({ value, label: genderLabel(value) }));
const classSelectOptions = classOptions.map((value) => ({ value, label: classLabel(value) }));

function formatDate(date) {
  if (!date) return '—';
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? '—' : new Intl.DateTimeFormat('bn-BD', { day: 'numeric', month: 'short', year: 'numeric' }).format(parsed);
}

function dateInputValue(date) {
  if (!date) return '';
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString().slice(0, 10);
}

function getErrorField(errors, field) {
  return typeof errors[field] === 'string' ? errors[field] : undefined;
}

function StudentAvatar({ student, size = 'md', photoUrl }) {
  const sizeClass = size === 'lg' ? 'h-20 w-20 rounded-2xl' : 'h-11 w-11 rounded-xl';
  return <div className={`grid shrink-0 place-items-center overflow-hidden bg-emerald-50 text-emerald-700 ${sizeClass}`}>
    {photoUrl ? <img src={photoUrl} alt={`${student.studentName} শিক্ষার্থীর ছবি`} className="h-full w-full object-cover" /> : <UserRound size={size === 'lg' ? 30 : 20} aria-hidden="true" />}
  </div>;
}

function StudentActions({ student, onView, onEdit, onDelete, onDownload, busy, downloading }) {
  return <div className="flex items-center justify-end gap-1.5">
    <button type="button" onClick={() => onDownload(student)} disabled={busy || downloading} aria-label={`আবেদনের পিডিএফ ডাউনলোড করুন ${student.studentName}`} title="আবেদনের পিডিএফ ডাউনলোড করুন" className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:opacity-50">{downloading ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : <Download size={17} aria-hidden="true" />}</button>
    <button type="button" onClick={() => onView(student)} disabled={busy} aria-label={`দেখুন ${student.studentName}`} title="বিস্তারিত দেখুন" className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-emerald-50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:opacity-50"><Eye size={17} aria-hidden="true" /></button>
    <button type="button" onClick={() => onEdit(student)} disabled={busy} aria-label={`সম্পাদনা করুন ${student.studentName}`} title="তথ্য সম্পাদনা" className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-sun-100 hover:text-navy-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:opacity-50">{busy ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : <FilePenLine size={17} aria-hidden="true" />}</button>
    <button type="button" onClick={() => onDelete(student)} disabled={busy} aria-label={`মুছুন ${student.studentName}`} title="শিক্ষার্থীর আবেদন মুছুন" className="grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 disabled:opacity-50"><Trash2 size={17} aria-hidden="true" /></button>
  </div>;
}

function DetailsDialog({ student, onClose, onEdit, onDelete }) {
  const [photoUrl, setPhotoUrl] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    let objectUrl;
    getStudentPhoto(student._id, controller.signal).then((url) => {
      objectUrl = url;
      setPhotoUrl(url);
    }).catch(() => {});
    return () => {
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [student._id]);
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const rows = [
    ['জন্মতারিখ', formatDate(student.dateOfBirth)],
    ['লিঙ্গ', genderLabel(student.gender)],
    ["পিতার নাম", student.fatherName],
    ["মাতার নাম", student.motherName],
    ['অভিভাবকের ফোন', student.guardianPhone],
    ['ইমেইল', student.email || 'দেওয়া হয়নি'],
    ['বর্তমান ঠিকানা', student.presentAddress],
    ['পূর্ববর্তী বিদ্যালয়', student.previousSchool],
    ['জমার তারিখ', formatDate(student.createdAt)],
  ];

  return <div className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="student-detail-heading" className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-[2rem] bg-white p-5 shadow-2xl sm:rounded-[2rem] sm:p-8">
      <div className="flex items-start justify-between gap-4"><div className="flex min-w-0 items-center gap-4"><StudentAvatar student={student} size="lg" photoUrl={photoUrl} /><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">শিক্ষার্থীর বিবরণ</p><h2 id="student-detail-heading" className="mt-1 truncate font-display text-2xl font-semibold text-navy-900">{student.studentName}</h2><p className="mt-1 font-mono text-xs text-slate-500">{student.applicationId}</p></div></div><button type="button" onClick={onClose} aria-label="শিক্ষার্থীর বিবরণ বন্ধ করুন" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"><X size={18} aria-hidden="true" /></button></div>
      <div className="mt-6 flex items-center justify-between rounded-2xl bg-emerald-50 px-4 py-3"><span className="text-xs font-semibold text-emerald-800">আবেদনকৃত শ্রেণি</span><span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-900 shadow-sm">{classLabel(student.applyingClass)}</span></div>
      <dl className="mt-5 grid gap-x-6 sm:grid-cols-2">{rows.map(([label, value]) => <div key={label} className="border-b border-slate-100 py-3"><dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{label}</dt><dd className="mt-1 break-words text-sm font-medium leading-6 text-navy-900">{value || '—'}</dd></div>)}</dl>
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={onClose}>বন্ধ করুন</Button><Button type="button" variant="outline" className="border-rose-200 text-rose-700 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-800" onClick={() => onDelete(student)}><Trash2 size={15} aria-hidden="true" /> মুছুন</Button><Button type="button" onClick={() => onEdit(student)}><FilePenLine size={15} aria-hidden="true" /> তথ্য সম্পাদনা</Button></div>
    </section>
  </div>;
}

function EditDialog({ student, form, errors, saving, errorMessage, onChange, onClose, onSave }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !saving) onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, saving]);

  return <div className="fixed inset-0 z-[70] flex items-end justify-center bg-navy-950/45 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(event) => { if (event.target === event.currentTarget && !saving) onClose(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="edit-student-heading" className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-t-[2rem] bg-white p-5 shadow-2xl sm:rounded-[2rem] sm:p-8">
      <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700">আবেদন সম্পাদনা</p><h2 id="edit-student-heading" className="mt-1 font-display text-2xl font-semibold text-navy-900">শিক্ষার্থীর তথ্য হালনাগাদ</h2><p className="mt-1 font-mono text-xs text-slate-500">{student.applicationId}</p></div><button type="button" onClick={onClose} disabled={saving} aria-label="সম্পাদনা বন্ধ করুন" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 disabled:opacity-50"><X size={18} aria-hidden="true" /></button></div>
      <form noValidate onSubmit={onSave} className="mt-6 space-y-6" aria-busy={saving}>
        <section><h3 className="mb-3 font-display text-lg font-semibold text-navy-900">শিক্ষার্থীর তথ্য</h3><div className="grid gap-4 sm:grid-cols-2">
          <FormField id="edit-studentName" name="studentName" label="শিক্ষার্থীর পূর্ণ নাম" required value={form.studentName} error={getErrorField(errors, 'studentName')} onChange={onChange} />
          <FormField id="edit-dateOfBirth" name="dateOfBirth" label="জন্মতারিখ" type="date" required value={form.dateOfBirth} error={getErrorField(errors, 'dateOfBirth')} onChange={onChange} />
          <FormField id="edit-gender" name="gender" label="লিঙ্গ" as="select" required options={genderOptions} value={form.gender} error={getErrorField(errors, 'gender')} onChange={onChange} />
          <FormField id="edit-applyingClass" name="applyingClass" label="আবেদনকৃত শ্রেণি" as="select" required options={classSelectOptions} value={form.applyingClass} error={getErrorField(errors, 'applyingClass')} onChange={onChange} />
        </div></section>
        <section className="border-t border-slate-100 pt-5"><h3 className="mb-3 font-display text-lg font-semibold text-navy-900">অভিভাবকের তথ্য</h3><div className="grid gap-4 sm:grid-cols-2">
          <FormField id="edit-fatherName" name="fatherName" label="পিতার নাম" required value={form.fatherName} error={getErrorField(errors, 'fatherName')} onChange={onChange} />
          <FormField id="edit-motherName" name="motherName" label="মাতার নাম" required value={form.motherName} error={getErrorField(errors, 'motherName')} onChange={onChange} />
          <FormField id="edit-guardianPhone" name="guardianPhone" label="অভিভাবকের ফোন" type="tel" required value={form.guardianPhone} hint="০১ অথবা +880 দিয়ে নম্বর লিখুন।" error={getErrorField(errors, 'guardianPhone')} onChange={onChange} />
          <FormField id="edit-email" name="email" label="ইমেইল" type="email" optional value={form.email} error={getErrorField(errors, 'email')} onChange={onChange} />
        </div></section>
        <section className="border-t border-slate-100 pt-5"><h3 className="mb-3 font-display text-lg font-semibold text-navy-900">ঠিকানা ও পূর্ববর্তী বিদ্যালয়</h3><div className="space-y-4">
          <FormField id="edit-presentAddress" name="presentAddress" label="বর্তমান ঠিকানা" as="textarea" required value={form.presentAddress} error={getErrorField(errors, 'presentAddress')} onChange={onChange} />
          <FormField id="edit-previousSchool" name="previousSchool" label="পূর্ববর্তী বিদ্যালয়" required value={form.previousSchool} error={getErrorField(errors, 'previousSchool')} onChange={onChange} />
        </div></section>
        {errorMessage && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{errorMessage}</div>}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={onClose} disabled={saving}>বাতিল</Button><Button type="submit" disabled={saving}>{saving ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> সংরক্ষণ হচ্ছে…</> : <><Check size={16} aria-hidden="true" /> পরিবর্তন সংরক্ষণ</>}</Button></div>
      </form>
    </section>
  </div>;
}

function DeleteDialog({ student, deleting, errorMessage, onCancel, onConfirm }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && !deleting) onCancel();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleting, onCancel]);

  return <div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy-950/50 p-4 backdrop-blur-sm">
    <section role="alertdialog" aria-modal="true" aria-labelledby="delete-student-heading" aria-describedby="delete-student-description" className="w-full max-w-md rounded-3xl border border-slate-100 bg-white p-6 shadow-2xl sm:p-7">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-50 text-rose-700"><Trash2 size={21} aria-hidden="true" /></span>
      <h2 id="delete-student-heading" className="mt-5 font-display text-2xl font-semibold text-navy-900">এই আবেদন মুছবেন?</h2>
      <p id="delete-student-description" className="mt-2 text-sm leading-6 text-slate-600">এতে <strong className="text-navy-900">{student.studentName}</strong> এর আবেদন ও ছবি স্থায়ীভাবে মুছে যাবে।</p>
      <p className="mt-3 rounded-xl bg-slate-50 px-3 py-2 font-mono text-xs text-slate-600">{student.applicationId}</p>
      {errorMessage && <p role="alert" className="mt-4 text-sm text-rose-700">{errorMessage}</p>}
      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end"><Button type="button" variant="outline" onClick={onCancel} disabled={deleting}>আবেদন রাখুন</Button><Button type="button" onClick={onConfirm} disabled={deleting} className="bg-rose-700 text-white hover:bg-rose-800 focus-visible:ring-rose-600">{deleting ? <><LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> মুছে ফেলা হচ্ছে…</> : <><Trash2 size={15} aria-hidden="true" /> আবেদন মুছুন</>}</Button></div>
    </section>
  </div>;
}

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [totalApplications, setTotalApplications] = useState(0);
  const [filteredTotal, setFilteredTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [applyingClass, setApplyingClass] = useState('');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const [requestError, setRequestError] = useState('');
  const [detailStudent, setDetailStudent] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [editForm, setEditForm] = useState(emptyEditForm);
  const [editErrors, setEditErrors] = useState({});
  const [editError, setEditError] = useState('');
  const [saving, setSaving] = useState(false);
  const [editLoadingId, setEditLoadingId] = useState('');
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [downloadingId, setDownloadingId] = useState('');
  const [pdfError, setPdfError] = useState('');

  useEffect(() => {
    const timeout = window.setTimeout(() => setDebouncedSearch(search.trim()), 250);
    return () => window.clearTimeout(timeout);
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, applyingClass]);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setRequestError('');

    Promise.all([
      getStudents({ page, limit: pageSize, search: debouncedSearch || undefined, applyingClass: applyingClass || undefined }, controller.signal),
      getStudents({ page: 1, limit: 1 }, controller.signal),
    ]).then(([result, totalResult]) => {
      const lastPage = Math.max(1, result.pagination.totalPages);
      if (page > lastPage) {
        setPage(lastPage);
        return;
      }
      setStudents(result.data);
      setFilteredTotal(result.pagination.total);
      setTotalApplications(totalResult.pagination.total);
    }).catch((error) => {
      if (controller.signal.aborted) return;
      const result = getStudentApiError(error);
      setRequestError(result.message);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });

    return () => controller.abort();
  }, [applyingClass, debouncedSearch, page, refreshKey]);

  async function viewStudent(student) {
    setDetailStudent(null);
    setDetailLoading(true);
    try {
      const data = await getStudent(student._id);
      setDetailStudent(data);
    } catch (error) {
      setRequestError(getStudentApiError(error).message);
    } finally {
      setDetailLoading(false);
    }
  }

  async function openEdit(student) {
    setEditLoadingId(student._id);
    try {
      const data = await getStudent(student._id);
      setEditStudent(data);
      setEditForm({
        studentName: data.studentName || '',
        dateOfBirth: dateInputValue(data.dateOfBirth),
        gender: data.gender || '',
        applyingClass: data.applyingClass || '',
        fatherName: data.fatherName || '',
        motherName: data.motherName || '',
        guardianPhone: data.guardianPhone || '',
        email: data.email || '',
        presentAddress: data.presentAddress || '',
        previousSchool: data.previousSchool || '',
      });
      setEditErrors({});
      setEditError('');
    } catch (error) {
      setRequestError(getStudentApiError(error).message);
    } finally {
      setEditLoadingId('');
    }
  }

  function updateEditField(event) {
    const { name, value } = event.target;
    setEditForm((current) => ({ ...current, [name]: name === 'guardianPhone' ? englishDigits(value) : value }));
    setEditErrors((current) => {
      const next = { ...current };
      delete next[name];
      return next;
    });
    setEditError('');
  }

  async function saveEdit(event) {
    event.preventDefault();
    if (saving || !editStudent) return;
    setSaving(true);
    setEditErrors({});
    setEditError('');
    try {
      await updateStudent(editStudent._id, editForm);
      setEditStudent(null);
      setRefreshKey((current) => current + 1);
    } catch (error) {
      const result = getStudentApiError(error);
      setEditErrors(Object.fromEntries(Object.entries(result.fieldErrors).filter(([, value]) => typeof value === 'string')));
      setEditError(result.message);
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (deleting || !deleteCandidate) return;
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteStudent(deleteCandidate._id);
      setDeleteCandidate(null);
      setDetailStudent(null);
      setRefreshKey((current) => current + 1);
    } catch (error) {
      setDeleteError(getStudentApiError(error).message);
    } finally {
      setDeleting(false);
    }
  }

  async function downloadPdf(student) {
    if (downloadingId) return;
    setDownloadingId(student._id);
    setPdfError('');
    try {
      const currentStudent = await getStudent(student._id);
      let photoDataUrl;
      try {
        const photoBlob = await getStudentPhotoBlob(student._id);
        photoDataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result);
          reader.onerror = () => reject(new Error('Could not read শিক্ষার্থীর ছবি.'));
          reader.readAsDataURL(photoBlob);
        });
      } catch {
        // The application remains downloadable when a photo was not supplied or cannot be read.
      }
      await downloadStudentApplicationPdf(currentStudent, photoDataUrl);
    } catch (error) {
      setPdfError(getStudentApiError(error).message || 'Could not create the application PDF. Please try again.');
    } finally {
      setDownloadingId('');
    }
  }

  const pageCount = Math.max(1, Math.ceil(filteredTotal / pageSize));
  const rangeLabel = useMemo(() => {
    if (filteredTotal === 0) return 'দেখানোর মতো আবেদন নেই';
    const start = (page - 1) * pageSize + 1;
    return `মোট ${banglaNumber(filteredTotal)}টির মধ্যে ${banglaNumber(start)}–${banglaNumber(Math.min(page * pageSize, filteredTotal))} দেখানো হচ্ছে`;
  }, [filteredTotal, page]);

  return (
    <div className="min-h-screen bg-[#fffefa] text-navy-900">
      <Navbar />
      <main className="relative min-h-[70vh] overflow-hidden py-9 sm:py-14">
        <div className="pointer-events-none absolute -right-52 -top-56 h-[35rem] w-[35rem] rounded-full bg-emerald-100/65 blur-3xl" />
        <Container className="relative">
          <>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div><p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700"><GraduationCap size={15} aria-hidden="true" /> সৃজন স্কুল · রাজশাহী</p><h1 className="mt-2 font-display text-3xl font-semibold tracking-[-0.035em] text-navy-900 sm:text-4xl">শিক্ষার্থীদের আবেদন</h1><p className="mt-2 text-sm text-slate-600">ভর্তির আবেদন খুঁজুন, দেখুন ও পরিচালনা করুন।</p></div>
              <div className="flex flex-wrap items-center gap-2"><Button type="button" variant="outline" size="sm" onClick={() => setRefreshKey((current) => current + 1)} disabled={loading}><RefreshCw size={15} className={loading ? 'animate-spin' : ''} aria-hidden="true" /> হালনাগাদ</Button></div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><ClipboardList size={20} aria-hidden="true" /></span><div><p className="text-xs font-medium text-slate-500">মোট আবেদন</p><p className="mt-1 font-display text-2xl font-semibold text-navy-900">{loading ? '—' : banglaNumber(totalApplications)}</p></div></div>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:col-span-1 xl:col-span-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-sun-100 text-emerald-800"><GraduationCap size={20} aria-hidden="true" /></span><div><p className="text-sm font-semibold text-navy-900">ভর্তির আবেদনসমূহ</p><p className="mt-1 text-xs text-slate-500">আবেদন খুঁজুন, দেখুন ও তথ্য হালনাগাদ করুন।</p></div></div>
            </div>

            <section className="mt-7 overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft" aria-labelledby="records-heading">
              {pdfError && <div className="mx-4 mt-4 flex items-start justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 sm:mx-5"><p role="alert">{pdfError}</p><button type="button" onClick={() => setPdfError('')} aria-label="পিডিএফের বার্তা বন্ধ করুন" className="rounded p-1 hover:bg-rose-100"><X size={15} aria-hidden="true" /></button></div>}
              <div className="flex flex-col gap-4 border-b border-slate-100 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
                <div><h2 id="records-heading" className="font-display text-xl font-semibold text-navy-900">আবেদনসমূহ</h2><p className="mt-1 text-xs text-slate-500">{rangeLabel}{search || applyingClass ? ` · মোট আবেদন ${banglaNumber(totalApplications)}টি` : ''}</p></div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label className="relative block sm:min-w-64"><span className="sr-only">শিক্ষার্থীর নাম বা আবেদন নম্বর দিয়ে খুঁজুন</span><Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" /><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="নাম বা আবেদন নম্বর লিখুন" className="min-h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-3 text-sm text-navy-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10" /></label>
                  <label className="relative block sm:min-w-44"><span className="sr-only">শ্রেণি অনুযায়ী বাছাই</span><select value={applyingClass} onChange={(event) => setApplyingClass(event.target.value)} className="min-h-11 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm text-navy-900 outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10"><option value="">সব শ্রেণি</option>{classOptions.map((className) => <option key={className} value={className}>{classLabel(className)}</option>)}</select><ChevronRight size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rotate-90 text-slate-400" aria-hidden="true" /></label>
                </div>
              </div>

              {requestError && <div className="m-4 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 sm:flex-row sm:items-center sm:justify-between"><p className="flex items-start gap-2 text-sm leading-6 text-rose-800"><CircleAlert size={17} className="mt-0.5 shrink-0" aria-hidden="true" />{requestError}</p><Button type="button" variant="outline" size="sm" onClick={() => setRefreshKey((current) => current + 1)}>আবার চেষ্টা করুন</Button></div>}

              {loading && students.length === 0 ? <Loading label="আবেদন লোড হচ্ছে…" className="py-16" /> : !requestError && students.length === 0 ? <div className="px-5 py-14 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-50 text-slate-400"><FilterX size={22} aria-hidden="true" /></span><h3 className="mt-4 font-display text-lg font-semibold text-navy-900">{search || applyingClass ? 'মিলযুক্ত আবেদন নেই' : 'এখনও কোনো আবেদন নেই'}</h3><p className="mt-2 text-sm text-slate-500">{search || applyingClass ? 'অন্য নাম দিয়ে খুঁজুন অথবা শ্রেণি ফিল্টার সরান।' : 'আবেদন জমা হলে এখানে দেখা যাবে।'}</p>{(search || applyingClass) && <Button type="button" variant="outline" size="sm" className="mt-5" onClick={() => { setSearch(''); setApplyingClass(''); }}>ফিল্টার সরান</Button>}</div> : !requestError && <>
                <div className="hidden overflow-x-auto md:block"><table className="w-full min-w-[900px] text-left"><thead><tr className="bg-slate-50/80 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500"><th scope="col" className="px-5 py-3.5">শিক্ষার্থী</th><th scope="col" className="px-4 py-3.5">আবেদন নম্বর</th><th scope="col" className="px-4 py-3.5">আবেদনকৃত শ্রেণি</th><th scope="col" className="px-4 py-3.5">অভিভাবকের ফোন</th><th scope="col" className="px-4 py-3.5">জমার তারিখ</th><th scope="col" className="px-4 py-3.5 text-right">করণীয়</th></tr></thead><tbody className="divide-y divide-slate-100">{students.map((student) => <tr key={student._id} className="transition-colors hover:bg-emerald-50/30"><td className="px-5 py-4"><div className="flex min-w-48 items-center gap-3"><StudentAvatar student={student} /><div className="min-w-0"><p className="truncate text-sm font-semibold text-navy-900">{student.studentName}</p><p className="mt-0.5 truncate text-xs text-slate-500">{student.email || 'ইমেইল দেওয়া হয়নি'}</p></div></div></td><td className="px-4 py-4"><span className="font-mono text-xs font-semibold text-slate-600">{student.applicationId}</span></td><td className="px-4 py-4"><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">{classLabel(student.applyingClass)}</span></td><td className="px-4 py-4 text-sm text-slate-600">{student.guardianPhone}</td><td className="px-4 py-4 text-xs text-slate-500">{formatDate(student.createdAt)}</td><td className="px-4 py-4"><StudentActions student={student} onView={viewStudent} onEdit={openEdit} onDelete={(candidate) => { setDeleteCandidate(candidate); setDeleteError(''); }} onDownload={downloadPdf} downloading={downloadingId === student._id} busy={editLoadingId === student._id} /></td></tr>)}</tbody></table></div>
                <div className="divide-y divide-slate-100 md:hidden">{students.map((student) => <article key={student._id} className="p-4"><div className="flex items-start gap-3"><StudentAvatar student={student} /><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><h3 className="truncate text-sm font-semibold text-navy-900">{student.studentName}</h3><p className="mt-1 truncate font-mono text-[10px] text-slate-500">{student.applicationId}</p></div><span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-800">{classLabel(student.applyingClass)}</span></div><p className="mt-2 text-xs text-slate-600">অভিভাবক: {student.guardianPhone}</p><p className="mt-1 text-[10px] text-slate-400">জমার তারিখ {formatDate(student.createdAt)}</p><div className="mt-2 flex justify-end"><StudentActions student={student} onView={viewStudent} onEdit={openEdit} onDelete={(candidate) => { setDeleteCandidate(candidate); setDeleteError(''); }} onDownload={downloadPdf} downloading={downloadingId === student._id} busy={editLoadingId === student._id} /></div></div></div></article>)}</div>
              </>}

              {!requestError && filteredTotal > 0 && <div className="flex flex-col gap-3 border-t border-slate-100 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5"><p className="text-xs text-slate-500">{rangeLabel}</p><div className="flex items-center justify-between gap-2 sm:justify-end"><Button type="button" variant="outline" size="sm" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page <= 1 || loading}><ChevronLeft size={15} aria-hidden="true" /> আগেরটি</Button><span className="px-2 text-xs font-semibold text-slate-600">পৃষ্ঠা {banglaNumber(page)} / {banglaNumber(pageCount)}</span><Button type="button" variant="outline" size="sm" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page >= pageCount || loading}>পরেরটি <ChevronRight size={15} aria-hidden="true" /></Button></div></div>}
            </section>

            {detailLoading && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/35 p-5"><div className="rounded-2xl bg-white px-6 py-5 shadow-xl"><Loading label="শিক্ষার্থীর তথ্য লোড হচ্ছে…" className="py-1" /></div></div>}
            {detailStudent && <DetailsDialog student={detailStudent} onClose={() => setDetailStudent(null)} onEdit={(student) => { setDetailStudent(null); openEdit(student); }} onDelete={(student) => { setDetailStudent(null); setDeleteCandidate(student); setDeleteError(''); }} />}
            {editStudent && <EditDialog student={editStudent} form={editForm} errors={editErrors} saving={saving} errorMessage={editError} onChange={updateEditField} onClose={() => { if (!saving) setEditStudent(null); }} onSave={saveEdit} />}
            {deleteCandidate && <DeleteDialog student={deleteCandidate} deleting={deleting} errorMessage={deleteError} onCancel={() => { if (!deleting) setDeleteCandidate(null); }} onConfirm={confirmDelete} />}
          </>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
