import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { env } from '../src/config/env.js';
import { connectDB } from '../src/config/db.js';
import User from '../src/models/User.js';
import Collection from '../src/models/Collection.js';
import Artwork from '../src/models/Artwork.js';
import Exhibition from '../src/models/Exhibition.js';
import SiteContent from '../src/models/SiteContent.js';
import { slugify } from '../src/utils/slugify.js';

const INITIAL_COLLECTIONS = [
  {
    name: 'Within the Unstruck Sound',
    concept:
      'Explorations of inner resonance, stillness, and spiritual harmony inspired by Sikh philosophy and Gurbani.',
    displayOrder: 1,
    isFeatured: true,
    isPublished: true,
    coverImage: {
      url: '/images/anhad-echo.jpg',
      alt: 'Within the Unstruck Sound collection',
    },
  },
  {
    name: 'Contemplation',
    concept:
      'Meditative figurative and symbolic works inviting quiet reflection on body, soul, and inner consciousness.',
    displayOrder: 2,
    isFeatured: true,
    isPublished: true,
    coverImage: {
      url: '/images/silent-horizon.jpg',
      alt: 'Contemplation collection',
    },
  },
  {
    name: 'Sacred Guardians',
    concept:
      'Layered symbolic compositions honouring spiritual strength, protection, and quiet presence.',
    displayOrder: 3,
    isFeatured: true,
    isPublished: true,
    coverImage: {
      url: '/images/keeper-of-stillness.jpg',
      alt: 'Sacred Guardians collection',
    },
  },
  {
    name: 'Between Maya and Naam',
    concept:
      'Reflections on the interplay between the material world and higher awareness through muted textures and form.',
    displayOrder: 4,
    isFeatured: true,
    isPublished: true,
    coverImage: {
      url: '/images/veil-of-maya.jpg',
      alt: 'Between Maya and Naam collection',
    },
  },
];

const INITIAL_EXHIBITIONS = [
  {
    title: 'Stillness & Light — Annual Contemporary Showcase',
    type: 'group',
    venue: 'Punjab Kala Bhawan',
    location: 'Chandigarh, India',
    year: 2025,
    description: 'Group exhibition presenting recent layered acrylic works exploring contemplative presence.',
    isFeatured: true,
    isPublished: true,
  },
  {
    title: 'Inner Resonance — Juried Fine Art Selection',
    type: 'juried',
    venue: 'All India Fine Arts & Crafts Society',
    location: 'New Delhi, India',
    year: 2024,
    description: 'Selected work from the Within the Unstruck Sound series celebrating spiritual abstraction.',
    isFeatured: true,
    isPublished: true,
  },
  {
    title: 'Meditative Forms — Solo Presentation',
    type: 'solo',
    venue: 'Yamunanagar Art Studio & Gallery',
    location: 'Yamunanagar, Haryana, India',
    year: 2023,
    description: 'Intimate solo viewing of watercolours and mixed-media paintings on paper and canvas.',
    isFeatured: true,
    isPublished: true,
  },
  {
    title: 'Recognition for Excellence in Visual Arts',
    type: 'award',
    venue: 'State Art & Culture Forum',
    location: 'Haryana, India',
    year: 2023,
    description: 'Awarded for distinctive figurative symbolism and contribution to art education.',
    isFeatured: true,
    isPublished: true,
  },
];

async function seed() {
  await connectDB();

  // 1. Admin account
  const existingAdmin = await User.findOne({ email: env.adminEmail.toLowerCase() });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(env.adminPassword, 12);
    await User.create({
      name: 'Harpreet Kaur',
      email: env.adminEmail.toLowerCase(),
      passwordHash,
      role: 'admin',
      isActive: true,
    });
    console.log(`Admin user created: ${env.adminEmail}`);
  }

  // 2. Collections
  const collectionMap = {};
  for (const col of INITIAL_COLLECTIONS) {
    const slug = slugify(col.name);
    const doc = await Collection.findOneAndUpdate(
      { slug },
      { $setOnInsert: { ...col, slug } },
      { upsert: true, new: true }
    );
    collectionMap[slug] = doc._id;
  }

  // 3. Sample Artworks (replace placeholders later from Admin CMS)
  const sampleArtworks = [
    {
      title: 'Anhad Echo I',
      collectionSlug: 'within-the-unstruck-sound',
      category: 'original',
      medium: 'Acrylic on Canvas',
      dimensions: { width: 36, height: 48, unit: 'in', label: '36 × 48 in' },
      year: 2025,
      price: 68000,
      status: 'available',
      isFeatured: true,
      description: 'Layered washes of warm ochre, ivory, and raw umber evoke the quiet vibration of inner stillness.',
      imageUrl: '/images/anhad-echo.jpg',
    },
    {
      title: 'Silent Horizon',
      collectionSlug: 'contemplation',
      category: 'original',
      medium: 'Watercolour on Archival Paper',
      dimensions: { width: 22, height: 30, unit: 'in', label: '22 × 30 in' },
      year: 2025,
      price: 38000,
      status: 'available',
      isFeatured: true,
      description: 'A meditative watercolour study where delicate translucent layers dissolve the boundary between form and breath.',
      imageUrl: '/images/silent-horizon.jpg',
    },
    {
      title: 'Threshold of Grace',
      collectionSlug: 'sacred-guardians',
      category: 'original',
      medium: 'Acrylic & Texture Medium on Canvas',
      dimensions: { width: 30, height: 40, unit: 'in', label: '30 × 40 in' },
      year: 2024,
      price: 54000,
      status: 'sold',
      isFeatured: true,
      description: 'Symbolic forms emerge softly from textured plaster and earth pigments, speaking to spiritual protection.',
      imageUrl: '/images/resonance-gold.jpg',
    },
    {
      title: 'Veil of Maya',
      collectionSlug: 'between-maya-and-naam',
      category: 'original',
      medium: 'Acrylic on Linen',
      dimensions: { width: 36, height: 36, unit: 'in', label: '36 × 36 in' },
      year: 2025,
      price: 62000,
      status: 'available',
      isFeatured: true,
      description: 'An exploration of illusion and clarity through quiet tonal shifts and restrained charcoal linework.',
      imageUrl: '/images/veil-of-maya.jpg',
    },
    {
      title: 'Dawn in Naam',
      collectionSlug: 'between-maya-and-naam',
      category: 'original',
      medium: 'Watercolour & Gouache on Paper',
      dimensions: { width: 18, height: 24, unit: 'in', label: '18 × 24 in' },
      year: 2024,
      price: 29000,
      status: 'sold',
      isFeatured: false,
      description: 'Soft morning luminescence representing the quiet awakening of inner awareness.',
      imageUrl: '/images/silent-horizon.jpg',
    },
    {
      title: 'Keeper of Stillness',
      collectionSlug: 'sacred-guardians',
      category: 'custom',
      medium: 'Acrylic on Canvas',
      dimensions: { width: 24, height: 36, unit: 'in', label: '24 × 36 in' },
      year: 2025,
      price: 46000,
      status: 'available',
      isFeatured: true,
      description: 'A serene figurative silhouette poised between shadow and warm ambient light.',
      imageUrl: '/images/keeper-of-stillness.jpg',
    },
    {
      title: 'Inward Passage',
      collectionSlug: 'contemplation',
      category: 'original',
      medium: 'Acrylic on Canvas',
      dimensions: { width: 30, height: 42, unit: 'in', label: '30 × 42 in' },
      year: 2026,
      price: 58000,
      status: 'upcoming',
      isFeatured: false,
      description: 'Currently completing final surface glazes in the studio. Register interest for early collector viewing.',
      imageUrl: '/images/veil-of-maya.jpg',
    },
    {
      title: 'Resonance II',
      collectionSlug: 'within-the-unstruck-sound',
      category: 'commission',
      medium: 'Acrylic & Gold Leaf Accent on Canvas',
      dimensions: { width: 40, height: 50, unit: 'in', label: '40 × 50 in' },
      year: 2024,
      price: 85000,
      status: 'sold',
      isFeatured: true,
      description: 'Private commission celebrating harmonic silence and subtle metallic warmth.',
      imageUrl: '/images/resonance-gold.jpg',
    },
  ];

  for (const art of sampleArtworks) {
    const slug = slugify(art.title);
    await Artwork.updateOne(
      { slug },
      {
        $setOnInsert: {
          title: art.title,
          slug,
          collection: collectionMap[art.collectionSlug] || null,
          category: art.category,
          medium: art.medium,
          dimensions: art.dimensions,
          year: art.year,
          price: art.price,
          currency: 'INR',
          showPrice: true,
          status: art.status,
          isFeatured: art.isFeatured,
          isPublished: true,
          description: art.description,
          images: [
            {
              url: art.imageUrl,
              caption: `${art.title} — ${art.medium}`,
              isPrimary: true,
              order: 0,
            },
          ],
          soldAt: art.status === 'sold' ? new Date() : null,
        },
      },
      { upsert: true }
    );
  }

  // 4. Exhibitions
  for (const ex of INITIAL_EXHIBITIONS) {
    const slug = slugify(ex.title);
    await Exhibition.updateOne(
      { slug },
      { $setOnInsert: { ...ex, slug } },
      { upsert: true }
    );
  }

  // 5. Site Content
  await SiteContent.updateOne(
    { key: 'site_settings' },
    {
      $setOnInsert: {
        key: 'site_settings',
        artistName: 'Harpreet Kaur',
        tagline: 'Visual Artist | Fine Artist | Art Educator',
        location: 'Yamunanagar, Haryana, India',
        shortIntro:
          'My artistic practice is rooted in figurative and symbolic art, exploring themes of spirituality, inner consciousness, contemplation, and the quiet dialogue between body and soul.',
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
        artistStatement:
          'My work is a quiet inquiry into inner consciousness and spiritual stillness. Through figurative silhouettes, symbolic motifs, and layered acrylic and watercolour surfaces, I seek to create spaces where the viewer can pause and reflect.\n\nGuided by Sikh philosophy, Gurbani, and personal meditation, each painting attempts to honour the subtle relationship between the material world and higher awareness — communicating depth without visual excess.',
        heroSettings: {
          headline: 'Harpreet Kaur',
          subheadline: 'Visual Artist | Fine Artist | Art Educator',
        },
        artistPhoto: {
          url: '/images/artist-portrait.jpg',
          alt: 'Harpreet Kaur in her studio',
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
      },
    },
    { upsert: true }
  );

  await mongoose.disconnect();
  console.log('Seed complete: admin, 4 collections, 8 sample artworks, 4 exhibitions, and site content.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
