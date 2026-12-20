import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    artwork: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Artwork',
      required: true,
    },
    buyerName: { type: String, required: true, trim: true },
    buyerEmail: { type: String, required: true, lowercase: true, trim: true },
    buyerPhone: { type: String, trim: true, default: '' },
    shippingAddress: {
      line1: { type: String, trim: true, default: '' },
      line2: { type: String, trim: true, default: '' },
      city: { type: String, trim: true, default: '' },
      state: { type: String, trim: true, default: '' },
      postalCode: { type: String, trim: true, default: '' },
      country: { type: String, trim: true, default: 'India' },
    },
    amount: { type: Number, required: true, min: 0 },
    currency: { type: String, trim: true, uppercase: true, default: 'INR' },
    paymentProvider: {
      type: String,
      enum: ['razorpay', 'stripe', 'manual'],
      default: 'manual',
    },
    paymentOrderId: { type: String, trim: true, default: '' },
    paymentId: { type: String, trim: true, default: '' },
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed', 'refunded', 'shipped'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Order', orderSchema);
