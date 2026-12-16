import { unlink } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { uploadDirectory } from '../middleware/uploadMiddleware.js';

export function uploadedFileUrl(file) {
  return `/uploads/${basename(file.filename)}`;
}

export async function deleteUploadedFile(url) {
  const imagePath = String(url || '').split('?')[0];
  if (!imagePath.startsWith('/uploads/')) return;
  const filename = basename(imagePath);
  if (!filename || filename === '.' || filename === '..') return;

  try {
    await unlink(join(uploadDirectory, filename));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
