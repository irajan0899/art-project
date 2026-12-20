import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { listArtworks, getArtworkBySlug } from '../controllers/artworkController.js';
import { listCollections, getCollectionBySlug } from '../controllers/collectionController.js';
import { listExhibitions } from '../controllers/exhibitionController.js';
import { getSiteContent } from '../controllers/contentController.js';
import { submitEnquiry } from '../controllers/enquiryController.js';
import { getSitemapXml } from '../controllers/seoController.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { createEnquirySchema } from '../validators/enquiryValidator.js';

const router = Router();

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many enquiries submitted. Please try again in a few minutes.',
  },
});

router.get('/artworks', listArtworks);
router.get('/artworks/:slug', getArtworkBySlug);
router.get('/collections', listCollections);
router.get('/collections/:slug', getCollectionBySlug);
router.get('/exhibitions', listExhibitions);
router.get('/content', getSiteContent);
router.post('/enquiries', enquiryLimiter, validateRequest(createEnquirySchema), submitEnquiry);
router.get('/sitemap.xml', getSitemapXml);

export default router;
