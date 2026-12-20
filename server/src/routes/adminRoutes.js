import { Router } from 'express';
import { requireAuth, requireAdmin } from '../middleware/authMiddleware.js';
import { uploadMultipleImages } from '../middleware/uploadMiddleware.js';
import {
  getDashboardStats,
  uploadImages,
  adminListArtworks,
  adminGetArtwork,
  adminCreateArtwork,
  adminUpdateArtwork,
  adminDeleteArtwork,
  adminListCollections,
  adminCreateCollection,
  adminUpdateCollection,
  adminDeleteCollection,
  adminListExhibitions,
  adminCreateExhibition,
  adminUpdateExhibition,
  adminDeleteExhibition,
  adminUpdateContent,
  adminListEnquiries,
  adminUpdateEnquiry,
  adminDeleteEnquiry,
} from '../controllers/adminController.js';

const router = Router();

router.use(requireAuth, requireAdmin);

router.get('/stats', getDashboardStats);
router.post('/uploads', uploadMultipleImages, uploadImages);

router.get('/artworks', adminListArtworks);
router.get('/artworks/:id', adminGetArtwork);
router.post('/artworks', adminCreateArtwork);
router.patch('/artworks/:id', adminUpdateArtwork);
router.delete('/artworks/:id', adminDeleteArtwork);

router.get('/collections', adminListCollections);
router.post('/collections', adminCreateCollection);
router.patch('/collections/:id', adminUpdateCollection);
router.delete('/collections/:id', adminDeleteCollection);

router.get('/exhibitions', adminListExhibitions);
router.post('/exhibitions', adminCreateExhibition);
router.patch('/exhibitions/:id', adminUpdateExhibition);
router.delete('/exhibitions/:id', adminDeleteExhibition);

router.patch('/content', adminUpdateContent);

router.get('/enquiries', adminListEnquiries);
router.patch('/enquiries/:id', adminUpdateEnquiry);
router.delete('/enquiries/:id', adminDeleteEnquiry);

export default router;
