import Enquiry from '../models/Enquiry.js';
import Artwork from '../models/Artwork.js';
import { sendEnquiryNotification } from '../services/emailService.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const submitEnquiry = asyncHandler(async (req, res) => {
  const { website, artwork: artworkId, ...payload } = req.body;

  // Honeypot spam trap — pretend success silently
  if (website && website.trim() !== '') {
    return sendSuccess(res, {
      statusCode: 201,
      message: 'Thank you for your enquiry. I will respond shortly.',
    });
  }

  let artworkTitle = '';
  let validArtworkId = null;
  if (artworkId) {
    const artwork = await Artwork.findById(artworkId).select('title');
    if (artwork) {
      validArtworkId = artwork._id;
      artworkTitle = artwork.title;
    }
  }

  const enquiry = await Enquiry.create({
    ...payload,
    artwork: validArtworkId,
  });

  sendEnquiryNotification(enquiry, artworkTitle).catch((err) => {
    console.warn('Email notification failed:', err.message);
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Thank you for your enquiry. I will respond personally soon.',
    data: { id: enquiry._id },
  });
});
