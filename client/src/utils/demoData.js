/**
 * Curated preview data matching server/scripts/seed.js.
 * Uses local high-resolution fine-art images in client/public/images/.
 * Used automatically when the backend database is unreachable or empty.
 */

export const DEMO_COLLECTIONS = [
  {
    _id: 'col-1',
    name: 'Within the Unstruck Sound',
    slug: 'within-the-unstruck-sound',
    concept:
      'Explorations of inner resonance, stillness, and spiritual harmony inspired by Sikh philosophy and Gurbani.',
    isFeatured: true,
    artworkCount: 2,
    coverImage: {
      url: '/images/anhad-echo.jpg',
      alt: 'Within the Unstruck Sound',
    },
  },
  {
    _id: 'col-2',
    name: 'Contemplation',
    slug: 'contemplation',
    concept:
      'Meditative figurative and symbolic works inviting quiet reflection on body, soul, and inner consciousness.',
    isFeatured: true,
    artworkCount: 2,
    coverImage: {
      url: '/images/silent-horizon.jpg',
      alt: 'Contemplation',
    },
  },
  {
    _id: 'col-3',
    name: 'Sacred Guardians',
    slug: 'sacred-guardians',
    concept:
      'Layered symbolic compositions honouring spiritual strength, protection, and quiet presence.',
    isFeatured: true,
    artworkCount: 2,
    coverImage: {
      url: '/images/keeper-of-stillness.jpg',
      alt: 'Sacred Guardians',
    },
  },
  {
    _id: 'col-4',
    name: 'Between Maya and Naam',
    slug: 'between-maya-and-naam',
    concept:
      'Reflections on the interplay between the material world and higher awareness through muted textures and form.',
    isFeatured: true,
    artworkCount: 2,
    coverImage: {
      url: '/images/veil-of-maya.jpg',
      alt: 'Between Maya and Naam',
    },
  },
];

export const DEMO_ARTWORKS = [
  {
    _id: 'art-1',
    title: 'Anhad Echo I',
    slug: 'anhad-echo-i',
    collection: { _id: 'col-1', name: 'Within the Unstruck Sound', slug: 'within-the-unstruck-sound' },
    category: 'original',
    medium: 'Acrylic on Canvas',
    dimensions: { width: 36, height: 48, unit: 'in', label: '36 × 48 in' },
    year: 2025,
    price: 68000,
    currency: 'INR',
    showPrice: true,
    status: 'available',
    isFeatured: true,
    description:
      'Layered washes of warm ochre, ivory, and raw umber evoke the quiet vibration of inner stillness. Built slowly through translucent glazes, the canvas invites lingering contemplation.',
    images: [
      { url: '/images/anhad-echo.jpg', caption: 'Anhad Echo I — Full Canvas', isPrimary: true },
      { url: '/images/resonance-gold.jpg', caption: 'Surface light and layered texture detail', isPrimary: false },
    ],
  },
  {
    _id: 'art-2',
    title: 'Silent Horizon',
    slug: 'silent-horizon',
    collection: { _id: 'col-2', name: 'Contemplation', slug: 'contemplation' },
    category: 'original',
    medium: 'Watercolour on Archival Paper',
    dimensions: { width: 22, height: 30, unit: 'in', label: '22 × 30 in' },
    year: 2025,
    price: 38000,
    currency: 'INR',
    showPrice: true,
    status: 'available',
    isFeatured: true,
    description:
      'A meditative watercolour study where delicate translucent layers dissolve the boundary between form and breath.',
    images: [
      { url: '/images/silent-horizon.jpg', caption: 'Silent Horizon — Watercolour on Paper', isPrimary: true },
    ],
  },
  {
    _id: 'art-3',
    title: 'Threshold of Grace',
    slug: 'threshold-of-grace',
    collection: { _id: 'col-3', name: 'Sacred Guardians', slug: 'sacred-guardians' },
    category: 'original',
    medium: 'Acrylic & Texture Medium on Canvas',
    dimensions: { width: 30, height: 40, unit: 'in', label: '30 × 40 in' },
    year: 2024,
    price: 54000,
    currency: 'INR',
    showPrice: true,
    status: 'sold',
    isFeatured: true,
    description:
      'Symbolic forms emerge softly from textured plaster and earth pigments, speaking to spiritual protection and quiet grace.',
    images: [
      { url: '/images/resonance-gold.jpg', caption: 'Threshold of Grace — Full Canvas', isPrimary: true },
    ],
  },
  {
    _id: 'art-4',
    title: 'Veil of Maya',
    slug: 'veil-of-maya',
    collection: { _id: 'col-4', name: 'Between Maya and Naam', slug: 'between-maya-and-naam' },
    category: 'original',
    medium: 'Acrylic on Linen',
    dimensions: { width: 36, height: 36, unit: 'in', label: '36 × 36 in' },
    year: 2025,
    price: 62000,
    currency: 'INR',
    showPrice: true,
    status: 'available',
    isFeatured: true,
    description:
      'An exploration of illusion and clarity through quiet tonal shifts and restrained charcoal linework.',
    images: [
      { url: '/images/veil-of-maya.jpg', caption: 'Veil of Maya — Acrylic on Linen', isPrimary: true },
    ],
  },
  {
    _id: 'art-5',
    title: 'Dawn in Naam',
    slug: 'dawn-in-naam',
    collection: { _id: 'col-4', name: 'Between Maya and Naam', slug: 'between-maya-and-naam' },
    category: 'original',
    medium: 'Watercolour & Gouache on Paper',
    dimensions: { width: 18, height: 24, unit: 'in', label: '18 × 24 in' },
    year: 2024,
    price: 29000,
    currency: 'INR',
    showPrice: true,
    status: 'sold',
    isFeatured: false,
    description: 'Soft morning luminescence representing the quiet awakening of inner awareness.',
    images: [
      { url: '/images/silent-horizon.jpg', caption: 'Dawn in Naam — Watercolour & Gouache', isPrimary: true },
    ],
  },
  {
    _id: 'art-6',
    title: 'Keeper of Stillness',
    slug: 'keeper-of-stillness',
    collection: { _id: 'col-3', name: 'Sacred Guardians', slug: 'sacred-guardians' },
    category: 'custom',
    medium: 'Acrylic on Canvas',
    dimensions: { width: 24, height: 36, unit: 'in', label: '24 × 36 in' },
    year: 2025,
    price: 46000,
    currency: 'INR',
    showPrice: true,
    status: 'available',
    isFeatured: true,
    description: 'A serene figurative silhouette poised between shadow and warm ambient light.',
    images: [
      { url: '/images/keeper-of-stillness.jpg', caption: 'Keeper of Stillness — Acrylic on Canvas', isPrimary: true },
    ],
  },
  {
    _id: 'art-7',
    title: 'Inward Passage',
    slug: 'inward-passage',
    collection: { _id: 'col-2', name: 'Contemplation', slug: 'contemplation' },
    category: 'original',
    medium: 'Acrylic on Canvas',
    dimensions: { width: 30, height: 42, unit: 'in', label: '30 × 42 in' },
    year: 2026,
    price: 58000,
    currency: 'INR',
    showPrice: true,
    status: 'upcoming',
    isFeatured: false,
    description: 'Currently completing final surface glazes in the studio. Register interest for early collector viewing.',
    images: [
      { url: '/images/veil-of-maya.jpg', caption: 'Inward Passage — Studio Preview', isPrimary: true },
    ],
  },
  {
    _id: 'art-8',
    title: 'Resonance II',
    slug: 'resonance-ii',
    collection: { _id: 'col-1', name: 'Within the Unstruck Sound', slug: 'within-the-unstruck-sound' },
    category: 'commission',
    medium: 'Acrylic & Gold Leaf Accent on Canvas',
    dimensions: { width: 40, height: 50, unit: 'in', label: '40 × 50 in' },
    year: 2024,
    price: 85000,
    currency: 'INR',
    showPrice: true,
    status: 'sold',
    isFeatured: true,
    description: 'Private commission celebrating harmonic silence and subtle metallic warmth.',
    images: [
      { url: '/images/resonance-gold.jpg', caption: 'Resonance II — Gold Leaf Detail', isPrimary: true },
      { url: '/images/anhad-echo.jpg', caption: 'Companion study', isPrimary: false },
    ],
  },
];

export const DEMO_EXHIBITIONS = [
  {
    _id: 'ex-1',
    title: 'Stillness & Light — Annual Contemporary Showcase',
    type: 'group',
    venue: 'Punjab Kala Bhawan',
    location: 'Chandigarh, India',
    year: 2025,
    description: 'Group exhibition presenting recent layered acrylic works exploring contemplative presence.',
    isFeatured: true,
  },
  {
    _id: 'ex-2',
    title: 'Inner Resonance — Juried Fine Art Selection',
    type: 'juried',
    venue: 'All India Fine Arts & Crafts Society',
    location: 'New Delhi, India',
    year: 2024,
    description: 'Selected work from the Within the Unstruck Sound series celebrating spiritual abstraction.',
    isFeatured: true,
  },
  {
    _id: 'ex-3',
    title: 'Meditative Forms — Solo Presentation',
    type: 'solo',
    venue: 'Yamunanagar Art Studio & Gallery',
    location: 'Yamunanagar, Haryana, India',
    year: 2023,
    description: 'Intimate solo viewing of watercolours and mixed-media paintings on paper and canvas.',
    isFeatured: true,
  },
  {
    _id: 'ex-4',
    title: 'Recognition for Excellence in Visual Arts',
    type: 'award',
    venue: 'State Art & Culture Forum',
    location: 'Haryana, India',
    year: 2023,
    description: 'Awarded for distinctive figurative symbolism and contribution to art education.',
    isFeatured: true,
  },
];

export const DEMO_SITE_CONTENT = {
  artistName: 'Harpreet Kaur',
  tagline: 'Visual Artist | Fine Artist | Art Educator',
  location: 'Yamunanagar, Haryana, India',
  shortIntro:
    'My artistic practice is rooted in figurative and symbolic art, exploring themes of spirituality, inner consciousness, contemplation, and the quiet relationship between body and soul.',
  bio:
    'Harpreet Kaur is an independent visual artist, fine artist, and art educator based in Yamunanagar, Haryana, India. Working primarily in acrylics and watercolours, she builds layered textures and muted, meditative palettes that invite stillness and introspection.\n\nHer practice draws deeply from Sikh philosophy, Gurbani, meditation, and personal reflection — translating unseen inner states into calm, contemporary gallery compositions.',
  qualifications: [
    { degree: 'Master of Fine Arts (MFA)', institution: 'Update in Admin CMS', year: '—' },
    { degree: 'Bachelor of Fine Arts (BFA)', institution: 'Update in Admin CMS', year: '—' },
  ],
  experience: [
    {
      role: 'Independent Fine Artist',
      organization: 'Harpreet Kaur Studio',
      period: 'Ongoing',
      description: 'Creating original acrylic and watercolour series, collector works, and selective commissions.',
    },
    {
      role: 'Art Educator',
      organization: 'Workshops & Mentorship',
      period: 'Ongoing',
      description: 'Guiding students in observational drawing, layered painting techniques, and expressive practice.',
    },
  ],
  artistPhoto: {
    url: '/images/artist-portrait.jpg',
    alt: 'Harpreet Kaur in her studio',
  },
  artistStatement:
    'My work is a quiet inquiry into inner consciousness and spiritual stillness. Through figurative silhouettes, symbolic motifs, and layered acrylic and watercolour surfaces, I seek to create spaces where the viewer can pause and reflect.\n\nGuided by Sikh philosophy, Gurbani, and personal meditation, each painting attempts to honour the subtle relationship between the material world and higher awareness — communicating depth without visual excess.',
  heroSettings: {
    headline: 'Harpreet Kaur',
    subheadline: 'Visual Artist | Fine Artist | Art Educator',
  },
  contactInfo: {
    email: 'studio@harpreetart.com',
    whatsapp: '919876543210',
    instagram: 'https://instagram.com/',
    phone: '+91 98765 43210',
  },
  privacyPolicy:
    'We respect your privacy. Contact details submitted through enquiry or commission forms are used strictly to respond to your request and are never sold or shared with third parties.',
  termsOfUse:
    'All artwork photographs, texts, and visual designs displayed on this website remain the intellectual property of Harpreet Kaur. Reproduction without written permission is prohibited.',
};
