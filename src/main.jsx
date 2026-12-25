import React, { Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import { Loading } from './components';
import './styles/index.css';

const ApplyPage = lazy(() => import('./pages/ApplyPage'));
const HomePage = lazy(() => import('./pages/HomePage'));
const StudentsPage = lazy(() => import('./pages/StudentsPage'));
const FuturePlansPage = lazy(() => import('./pages/FuturePlansPage'));

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  return <Suspense fallback={<Loading fullScreen label="সৃজন স্কুল লোড হচ্ছে…" />}>
    {path === '/apply' ? <ApplyPage /> : path === '/students' ? <StudentsPage /> : path === '/future-plans' ? <FuturePlansPage /> : <HomePage />}
  </Suspense>;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
