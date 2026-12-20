import { getTransporter } from '../config/mailer.js';
import { env } from '../config/env.js';

export async function sendEnquiryNotification(enquiry, artworkTitle = '') {
  const transporter = getTransporter();
  if (!transporter || !env.smtp.artistEmail) return false;

  const subject = `[Harpreet Art] New ${enquiry.type} enquiry from ${enquiry.name}`;
  const text = [
    `Type: ${enquiry.type}`,
    artworkTitle ? `Artwork: ${artworkTitle}` : null,
    `From: ${enquiry.name} <${enquiry.email}>`,
    enquiry.phone ? `Phone: ${enquiry.phone}` : null,
    enquiry.budget ? `Budget: ${enquiry.budget}` : null,
    enquiry.dimensionsRequest ? `Requested Dimensions: ${enquiry.dimensionsRequest}` : null,
    '',
    'Message:',
    enquiry.message,
  ]
    .filter(Boolean)
    .join('\n');

  await transporter.sendMail({
    from: env.smtp.from,
    to: env.smtp.artistEmail,
    replyTo: enquiry.email,
    subject,
    text,
  });

  return true;
}
