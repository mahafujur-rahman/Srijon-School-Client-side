import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createStudentApplicationPdf } from './studentApplicationPdf.js';

test('creates an individual A4 application PDF with the student record', () => {
  const pdf = createStudentApplicationPdf({
    applicationId: 'SJR-2026-ABC1234567',
    studentName: 'Sample Student',
    dateOfBirth: '2015-05-12',
    gender: 'Female',
    applyingClass: 'Class 1',
    fatherName: 'Sample Father',
    motherName: 'Sample Mother',
    guardianPhone: '+8801712345678',
    email: '',
    presentAddress: 'Rajshahi, Bangladesh',
    previousSchool: '',
    createdAt: '2026-12-24T00:00:00.000Z',
  });

  assert.ok(Math.abs(pdf.internal.pageSize.getWidth() - 210) < 0.01);
  assert.ok(Math.abs(pdf.internal.pageSize.getHeight() - 297) < 0.01);
  assert.equal(pdf.getNumberOfPages(), 1);
  assert.ok(pdf.output('arraybuffer').byteLength > 1000);
});

test('includes an available student photo in the generated PDF', () => {
  const onePixelPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADUlEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC';
  const pdf = createStudentApplicationPdf({ studentName: 'Photo Student' }, onePixelPng);
  assert.equal(pdf.getNumberOfPages(), 1);
  assert.ok(pdf.output('arraybuffer').byteLength > 1000);
});

test('embeds the school logo in the PDF header', async () => {
  const logo = await readFile(new URL('../../public/srijon-school-logo.jpg', import.meta.url));
  const pdf = createStudentApplicationPdf({ studentName: 'Sample Student' }, undefined, new Uint8Array(logo));
  assert.match(pdf.output(), /\/Subtype \/Image/);
});
