import mongoose from 'mongoose';

const qualificationSchema = new mongoose.Schema(
  {
    degree: { type: String, trim: true, required: true },
    institution: { type: String, trim: true, default: '' },
    year: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, trim: true, required: true },
    organization: { type: String, trim: true, default: '' },
    period: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const imageRefSchema = new mongoose.Schema(
  {
    url: { type: String, trim: true, default: '' },
    publicId: { type: String, trim: true, default: '' },
    alt: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const siteContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: 'site_settings',
    },
    artistName: { type: String, trim: true, default: 'Harpreet Kaur' },
    tagline: {
      type: String,
      trim: true,
      default: 'Visual Artist | Fine Artist | Art Educator',
    },
    location: { type: String, trim: true, default: 'Yamunanagar, Haryana, India' },
    shortIntro: { type: String, trim: true, default: '' },
    bio: { type: String, trim: true, default: '' },
    qualifications: { type: [qualificationSchema], default: [] },
    experience: { type: [experienceSchema], default: [] },
    artistPhoto: { type: imageRefSchema, default: () => ({}) },
    artistStatement: { type: String, trim: true, default: '' },
    heroSettings: {
      headline: { type: String, trim: true, default: 'Harpreet Kaur' },
      subheadline: {
        type: String,
        trim: true,
        default: 'Contemporary Figurative & Symbolic Fine Art',
      },
      featuredArtwork: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Artwork',
        default: null,
      },
      backgroundImage: { type: imageRefSchema, default: () => ({}) },
    },
    contactInfo: {
      email: { type: String, trim: true, default: '' },
      whatsapp: { type: String, trim: true, default: '' },
      instagram: { type: String, trim: true, default: '' },
      phone: { type: String, trim: true, default: '' },
    },
    privacyPolicy: { type: String, default: '' },
    termsOfUse: { type: String, default: '' },
    defaultSeo: {
      metaTitle: {
        type: String,
        trim: true,
        default: 'Harpreet Kaur — Visual Artist & Fine Art Gallery',
      },
      metaDescription: {
        type: String,
        trim: true,
        default:
          'Official portfolio and online art gallery of Harpreet Kaur — exploring spirituality, inner consciousness, and contemplation through acrylic and watercolour paintings.',
      },
    },
  },
  { timestamps: true }
);

export default mongoose.model('SiteContent', siteContentSchema);
