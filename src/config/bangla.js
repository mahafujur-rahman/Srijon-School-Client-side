const classOrdinals = [
  'প্রথম', 'দ্বিতীয়', 'তৃতীয়', 'চতুর্থ', 'পঞ্চম',
  'ষষ্ঠ', 'সপ্তম', 'অষ্টম', 'নবম', 'দশম',
];

export function classLabel(value) {
  if (value === 'Nursery') return 'নার্সারি';
  if (value === 'KG') return 'কেজি';
  const match = /^Class (\d+)$/.exec(value || '');
  if (match) {
    const ordinal = classOrdinals[Number(match[1]) - 1];
    return ordinal ? `${ordinal} শ্রেণি` : `শ্রেণি ${banglaNumber(match[1])}`;
  }
  return value || '—';
}

export function banglaNumber(value) {
  return String(value).replace(/\d/g, (digit) => '০১২৩৪৫৬৭৮৯'[Number(digit)]);
}

const genders = {
  Female: 'মেয়ে',
  Male: 'ছেলে',
  Other: 'অন্যান্য',
  'Prefer not to say': 'উল্লেখ করতে অনিচ্ছুক',
};

export function genderLabel(value) {
  return genders[value] || value || '—';
}

export function englishDigits(value) {
  return String(value).replace(/[০-৯]/g, (digit) => String('০১২৩৪৫৬৭৮৯'.indexOf(digit)));
}
