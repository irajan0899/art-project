import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js';

const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');

function getExtension(mimetype) {
  switch (mimetype) {
    case 'image/png':
      return '.png';
    case 'image/webp':
      return '.webp';
    case 'image/avif':
      return '.avif';
    default:
      return '.jpg';
  }
}

export async function uploadImageBuffer(file, folder = 'harpreet-art') {
  if (isCloudinaryConfigured) {
    return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'image',
          quality: 'auto:good',
          fetch_format: 'auto',
        },
        (error, result) => {
          if (error) return reject(error);
          return resolve({
            url: result.secure_url,
            publicId: result.public_id,
          });
        }
      );
      stream.end(file.buffer);
    });
  }

  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${getExtension(file.mimetype)}`;
  const filePath = path.join(UPLOADS_DIR, filename);
  await fs.writeFile(filePath, file.buffer);
  return {
    url: `/uploads/${filename}`,
    publicId: `local:${filename}`,
  };
}

export async function deleteImageAsset(publicId) {
  if (!publicId) return;
  if (publicId.startsWith('local:')) {
    const filename = publicId.replace('local:', '');
    const filePath = path.join(UPLOADS_DIR, filename);
    await fs.unlink(filePath).catch(() => {});
    return;
  }
  if (isCloudinaryConfigured) {
    await cloudinary.uploader.destroy(publicId).catch(() => {});
  }
}
