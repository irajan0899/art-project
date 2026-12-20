import mongoose from 'mongoose';

const artworkImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true, default: '' },
    caption: { type: String, trim: true, default: '' },
    isPrimary: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { _id: true }
);

const dimensionsSchema = new mongoose.Schema(
  {
    width: { type: Number, default: null },
    height: { type: Number, default: null },
    unit: { type: String, enum: ['in', 'cm'], default: 'in' },
    label: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const seoSchema = new mongoose.Schema(
  {
    metaTitle: { type: String, trim: true, default: '' },
    metaDescription: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const artworkSchema = new mongoose.Schema(
  {
    title: {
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
    description: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      enum: ['original', 'custom', 'commission'],
      default: 'original',
    },
    collection: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Collection',
      default: null,
    },
    medium: {
      type: String,
      trim: true,
      default: '',
    },
    dimensions: {
      type: dimensionsSchema,
      default: () => ({}),
    },
    year: {
      type: Number,
      default: null,
    },
    price: {
      type: Number,
      min: 0,
      default: null,
    },
    currency: {
      type: String,
      trim: true,
      uppercase: true,
      default: 'INR',
    },
    showPrice: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ['upcoming', 'available', 'sold'],
      default: 'available',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
    images: {
      type: [artworkImageSchema],
      default: [],
    },
    seo: {
      type: seoSchema,
      default: () => ({}),
    },
    soldAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

artworkSchema.pre('save', function syncSoldTimestamp(next) {
  if (this.isModified('status')) {
    if (this.status === 'sold' && !this.soldAt) {
      this.soldAt = new Date();
    } else if (this.status !== 'sold') {
      this.soldAt = null;
    }
  }
  next();
});

artworkSchema.index({ isPublished: 1, status: 1, category: 1 });
artworkSchema.index({ collection: 1, isPublished: 1 });
artworkSchema.index({ isFeatured: 1, isPublished: 1 });

export default mongoose.model('Artwork', artworkSchema);
