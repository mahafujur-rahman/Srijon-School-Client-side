import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { translateFieldErrors, translateMessage } from '../config/banglaMessages';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { Accept: 'application/json' },
});

export async function createApplication(application) {
  const body = new FormData();
  const apiApplication = {
    studentName: application.studentFullName,
    dateOfBirth: application.dateOfBirth,
    gender: application.gender,
    applyingClass: application.applyingClass,
    fatherName: application.fatherName,
    motherName: application.motherName,
    guardianPhone: application.parentPhone,
    email: application.email,
    presentAddress: application.presentAddress,
    previousSchool: application.previousSchool,
    studentPhoto: application.studentPhoto,
  };

  Object.entries(apiApplication).forEach(([key, value]) => {
    if (value !== null && value !== undefined && value !== '') body.append(key, value);
  });

  const response = await api.post('/students', body);
  return response.data.data;
}

export function getApplicationError(error) {
  if (!axios.isAxiosError(error)) {
    return { message: 'কিছু সমস্যা হয়েছে। আবার চেষ্টা করুন।', fieldErrors: {} };
  }

  const responseData = error.response?.data;
  if (!error.response) {
    return {
      message: error.code === 'ECONNABORTED'
        ? 'সাড়া পেতে বেশি সময় লাগছে। আবার চেষ্টা করুন।'
        : 'ভর্তি সার্ভারে সংযোগ করা যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
      fieldErrors: {},
    };
  }

  return {
    message: translateMessage(responseData?.message),
    fieldErrors: translateFieldErrors(responseData?.details),
  };
}
