export function formatPrice(price, currency = 'INR', showPrice = true) {
  if (!showPrice || price === null || price === undefined || price === '') {
    return 'Price on Enquiry';
  }
  const num = Number(price);
  if (Number.isNaN(num)) return 'Price on Enquiry';
  try {
    return new Intl.NumberFormat(currency === 'INR' ? 'en-IN' : 'en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(num);
  } catch {
    return `${currency} ${num.toLocaleString()}`;
  }
}

export function formatDimensions(dimensions) {
  if (!dimensions) return '';
  if (typeof dimensions === 'string') return dimensions;
  if (dimensions.label) return dimensions.label;
  if (dimensions.width && dimensions.height) {
    return `${dimensions.width} × ${dimensions.height} ${dimensions.unit || 'in'}`;
  }
  return '';
}

export function getPrimaryImage(artwork) {
  if (!artwork?.images?.length) return null;
  return artwork.images.find((img) => img.isPrimary) || artwork.images[0];
}

export function buildWhatsAppUrl(phoneNumber, message) {
  const digits = String(phoneNumber || '').replace(/[^\d]/g, '');
  if (!digits) return null;
  const text = encodeURIComponent(message || 'Hello Harpreet, I would like to enquire about your artwork.');
  return `https://wa.me/${digits}?text=${text}`;
}

export function resolveImageUrl(url) {
  if (!url) return '';
  if (
    url.startsWith('http://') ||
    url.startsWith('https://') ||
    url.startsWith('data:') ||
    url.startsWith('/images/')
  ) {
    return url;
  }
  const apiBase = import.meta.env.VITE_API_URL || '';
  if (apiBase && apiBase.startsWith('http')) {
    return `${apiBase.replace(/\/api\/v1\/?$/, '')}${url}`;
  }
  return `http://localhost:5000${url}`;
}
