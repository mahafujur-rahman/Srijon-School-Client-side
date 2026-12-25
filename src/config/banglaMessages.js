const fieldNames = {
  studentName: 'শিক্ষার্থীর নাম',
  dateOfBirth: 'জন্মতারিখ',
  gender: 'লিঙ্গ',
  applyingClass: 'আবেদনকৃত শ্রেণি',
  fatherName: 'পিতার নাম',
  motherName: 'মাতার নাম',
  guardianPhone: 'অভিভাবকের ফোন',
  email: 'ইমেইল',
  presentAddress: 'বর্তমান ঠিকানা',
  previousSchool: 'পূর্ববর্তী বিদ্যালয়',
  studentPhoto: 'শিক্ষার্থীর ছবি',
};

const messages = {
  'Please correct the invalid student information.': 'চিহ্নিত তথ্যগুলো সংশোধন করুন।',
  'Must be text.': 'লেখা আকারে তথ্য দিন।',
  'Must contain between 2 and 120 characters.': '২ থেকে ১২০ অক্ষরের মধ্যে লিখুন।',
  'Enter a valid date of birth.': 'সঠিক জন্মতারিখ লিখুন।',
  'Date of birth cannot be in the future.': 'জন্মতারিখ ভবিষ্যতের হতে পারে না।',
  'Choose a supported gender option.': 'তালিকা থেকে লিঙ্গ নির্বাচন করুন।',
  'Choose one of the listed class options.': 'তালিকা থেকে শ্রেণি নির্বাচন করুন।',
  'Enter a valid Bangladesh mobile number in local 01… or international +880… format.': '০১ বা +880 দিয়ে সঠিক বাংলাদেশি মোবাইল নম্বর লিখুন।',
  'Enter a valid email address or leave this field blank.': 'সঠিক ইমেইল লিখুন অথবা ঘরটি খালি রাখুন।',
  'Must contain between 5 and 500 characters.': '৫ থেকে ৫০০ অক্ষরের মধ্যে লিখুন।',
  'Must be 180 characters or fewer.': 'সর্বোচ্চ ১৮০ অক্ষর লিখুন।',
  'Student application not found.': 'শিক্ষার্থীর আবেদন পাওয়া যায়নি।',
  'Student photo not found.': 'শিক্ষার্থীর ছবি পাওয়া যায়নি।',
  'Student photo must be 5 MB or smaller.': 'ছবির আকার সর্বোচ্চ ৫ মেগাবাইট হতে হবে।',
  'Student photo upload is invalid.': 'ছবিটি আপলোড করা যায়নি।',
  'A record with this unique value already exists.': 'এই তথ্য দিয়ে একটি আবেদন আগে থেকেই আছে।',
};

export function translateMessage(message, field) {
  if (messages[message]) return messages[message];
  if (typeof message === 'string' && message.endsWith(' is required.')) {
    return `${fieldNames[field] || 'এই তথ্যটি'} পূরণ করুন।`;
  }
  if (typeof message === 'string' && /[\u0980-\u09ff]/.test(message)) return message;
  return 'অনুরোধটি সম্পন্ন করা যায়নি। তথ্য যাচাই করে আবার চেষ্টা করুন।';
}

export function translateFieldErrors(details) {
  if (!details || typeof details !== 'object') return {};
  return Object.fromEntries(Object.entries(details)
    .filter(([, message]) => typeof message === 'string')
    .map(([field, message]) => [field, translateMessage(message, field)]));
}
