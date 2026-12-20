import mongoose from 'mongoose';

const seoSchema = new mongoose.Schema(
  {
    metaTitle: { type: String, trim: true, default: '' },
    metaDescription: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true, default: '' },
    alt: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const collectionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    concept: {
      type: String,
      trim: true,
      default: '',
    },
    coverImage: {
      type: imageSchema,
      default: null,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
    seo: {
      type: seoSchema,
      default: () => ({}),
    },
  },
  { timestamps: true }
);

collectionSchema.index({ isPublished: 1, displayOrder: 1 });

export default mongoose.model('Collection', collectionSchema);
