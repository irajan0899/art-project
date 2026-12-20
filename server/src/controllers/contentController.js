import SiteContent from '../models/SiteContent.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getSiteContent = asyncHandler(async (_req, res) => {
  let content = await SiteContent.findOne({ key: 'site_settings' })
    .populate('heroSettings.featuredArtwork', 'title slug images medium year status')
    .lean();

  if (!content) {
    content = {
      key: 'site_settings',
      artistName: 'Harpreet Kaur',
      tagline: 'Visual Artist | Fine Artist | Art Educator',
      location: 'Yamunanagar, Haryana, India',
      shortIntro:
        'My artistic practice is rooted in figurative and symbolic art, exploring themes of spirituality, inner consciousness, and contemplation.',
      bio: '',
      qualifications: [],
      experience: [],
      artistStatement: '',
      heroSettings: {
        headline: 'Harpreet Kaur',
        subheadline: 'Visual Artist | Fine Artist | Art Educator',
      },
      contactInfo: { email: '', whatsapp: '', instagram: '', phone: '' },
      privacyPolicy: '',
      termsOfUse: '',
    };
  }

  return sendSuccess(res, { data: content });
});
