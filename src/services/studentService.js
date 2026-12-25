import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { translateFieldErrors, translateMessage } from '../config/banglaMessages';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: { Accept: 'application/json' },
});

export async function getStudents(params = {}, signal) {
  const response = await api.get('/students', {
    params,
    signal,
  });
  return response.data;
}

export async function getStudent(studentId) {
  const response = await api.get(`/students/${encodeURIComponent(studentId)}`, {
  });
  return response.data.data;
}

export async function getStudentPhoto(studentId, signal) {
  const blob = await getStudentPhotoBlob(studentId, signal);
  return URL.createObjectURL(blob);
}

export async function getStudentPhotoBlob(studentId, signal) {
  const response = await api.get(`/students/${encodeURIComponent(studentId)}/photo`, {
    responseType: 'blob',
    signal,
  });
  return response.data;
}

export async function updateStudent(studentId, studentChanges) {
  const response = await api.put(`/students/${encodeURIComponent(studentId)}`, studentChanges, {
  });
  return response.data.data;
}

export async function deleteStudent(studentId) {
  const response = await api.delete(`/students/${encodeURIComponent(studentId)}`, {
  });
  return response.data;
}

export function getStudentApiError(error) {
  if (!axios.isAxiosError(error)) {
    return { message: translateMessage(error?.message), status: undefined, fieldErrors: {} };
  }

  if (!error.response) {
    return {
      message: error.code === 'ECONNABORTED'
        ? 'সাড়া পেতে বেশি সময় লাগছে। আবার চেষ্টা করুন।'
        : 'আবেদন সার্ভারে সংযোগ করা যাচ্ছে না। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।',
      status: undefined,
      fieldErrors: {},
    };
  }

  const responseData = error.response.data;
  return {
    message: translateMessage(responseData?.message),
    status: error.response.status,
    fieldErrors: translateFieldErrors(responseData?.details),
  };
}
