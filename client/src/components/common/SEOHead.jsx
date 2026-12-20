import { useEffect } from 'react';

export default function SEOHead({ title, description }) {
  useEffect(() => {
    const baseTitle = 'Harpreet Kaur — Visual Artist & Fine Art Gallery';
    document.title = title ? `${title} | Harpreet Kaur` : baseTitle;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = 'description';
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);

  return null;
}
