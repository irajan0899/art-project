import mongoose from 'mongoose';

const exhibitionImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true, default: '' },
    caption: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const exhibitionSchema = new mongoose.Schema(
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
    type: {
      type: String,
      enum: ['solo', 'group', 'juried', 'award'],
      default: 'group',
    },
    venue: {
      type: String,
      trim: true,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
    year: {
      type: Number,
      default: null,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    images: {
      type: [exhibitionImageSchema],
      default: [],
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

exhibitionSchema.index({ isPublished: 1, year: -1, startDate: -1 });

export default mongoose.model('Exhibition', exhibitionSchema);
