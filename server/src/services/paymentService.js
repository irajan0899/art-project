/**
 * Payment service placeholder (Phase 4).
 * Supports future Razorpay (INR + international) or Stripe integration
 * without coupling checkout logic to the initial enquiry-based launch.
 */
export async function createPaymentOrder() {
  throw new Error('Direct online payment is not enabled yet.');
}

export async function verifyPaymentSignature() {
  throw new Error('Payment verification is not enabled yet.');
}
