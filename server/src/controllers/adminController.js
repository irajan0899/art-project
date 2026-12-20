import Artwork from '../models/Artwork.js';
import Collection from '../models/Collection.js';
import Exhibition from '../models/Exhibition.js';
import Enquiry from '../models/Enquiry.js';
import SiteContent from '../models/SiteContent.js';
import Order from '../models/Order.js';
import { uploadImageBuffer, deleteImageAsset } from '../services/imageService.js';
import { generateUniqueSlug } from '../utils/slugify.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalArtworks,
    availableCount,
    soldCount,
    upcomingCount,
    draftCount,
    collectionsCount,
    exhibitionsCount,
    newEnquiriesCount,
    ordersCount,
    recentEnquiries,
  ] = await Promise.all([
    Artwork.countDocuments(),
    Artwork.countDocuments({ status: 'available' }),
    Artwork.countDocuments({ status: 'sold' }),
    Artwork.countDocuments({ status: 'upcoming' }),
    Artwork.countDocuments({ isPublished: false }),
    Collection.countDocuments(),
    Exhibition.countDocuments(),
    Enquiry.countDocuments({ status: 'new' }),
    Order.countDocuments(),
    Enquiry.find().populate('artwork', 'title slug').sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  return sendSuccess(res, {
    data: {
      totalArtworks,
      availableCount,
      soldCount,
      upcomingCount,
      draftCount,
      collectionsCount,
      exhibitionsCount,
      newEnquiriesCount,
      ordersCount,
      recentEnquiries,
    },
  });
});

// ---- Image Uploads ----
export const uploadImages = asyncHandler(async (req, res) => {
  const files = req.files || (req.file ? [req.file] : []);
  if (!files.length) {
    throw new ApiError(400, 'Please select at least one image file.');
  }

  const uploaded = await Promise.all(
    files.map((file) => uploadImageBuffer(file, 'harpreet-art/artworks'))
  );

  return sendSuccess(res, {
    statusCode: 201,
    message: 'Image(s) uploaded successfully.',
    data: uploaded,
  });
});

// ---- Artworks CRUD ----
export const adminListArtworks = asyncHandler(async (_req, res) => {
  const artworks = await Artwork.find()
    .populate('collection', 'name slug')
    .sort({ updatedAt: -1 })
    .lean();
  return sendSuccess(res, { data: artworks });
});

export const adminGetArtwork = asyncHandler(async (req, res) => {
  const artwork = await Artwork.findById(req.params.id).populate('collection', 'name slug').lean();
  if (!artwork) throw new ApiError(404, 'Artwork not found.');
  return sendSuccess(res, { data: artwork });
});

export const adminCreateArtwork = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = await generateUniqueSlug(Artwork, payload.slug || payload.title);

  if (payload.collection === '') payload.collection = null;
  if (Array.isArray(payload.images) && payload.images.length > 0) {
    const hasPrimary = payload.images.some((img) => img.isPrimary);
    if (!hasPrimary) payload.images[0].isPrimary = true;
  }

  const artwork = await Artwork.create(payload);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Artwork created successfully.',
    data: artwork,
  });
});

export const adminUpdateArtwork = asyncHandler(async (req, res) => {
  const artwork = await Artwork.findById(req.params.id);
  if (!artwork) throw new ApiError(404, 'Artwork not found.');

  const updates = { ...req.body };
  if (updates.title && updates.title !== artwork.title && !updates.slug) {
    updates.slug = await generateUniqueSlug(Artwork, updates.title, artwork._id);
  } else if (updates.slug && updates.slug !== artwork.slug) {
    updates.slug = await generateUniqueSlug(Artwork, updates.slug, artwork._id);
  }
  if (updates.collection === '') updates.collection = null;

  Object.assign(artwork, updates);
  await artwork.save(); // triggers pre-save soldAt hook

  return sendSuccess(res, {
    message: 'Artwork updated successfully.',
    data: artwork,
  });
});

export const adminDeleteArtwork = asyncHandler(async (req, res) => {
  const artwork = await Artwork.findByIdAndDelete(req.params.id);
  if (!artwork) throw new ApiError(404, 'Artwork not found.');

  if (Array.isArray(artwork.images)) {
    await Promise.all(artwork.images.map((img) => deleteImageAsset(img.publicId)));
  }

  return sendSuccess(res, { message: 'Artwork deleted.' });
});

// ---- Collections CRUD ----
export const adminListCollections = asyncHandler(async (_req, res) => {
  const collections = await Collection.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
  return sendSuccess(res, { data: collections });
});

export const adminCreateCollection = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = await generateUniqueSlug(Collection, payload.slug || payload.name);
  const collection = await Collection.create(payload);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Collection created successfully.',
    data: collection,
  });
});

export const adminUpdateCollection = asyncHandler(async (req, res) => {
  const collection = await Collection.findById(req.params.id);
  if (!collection) throw new ApiError(404, 'Collection not found.');

  const updates = { ...req.body };
  if (updates.name && updates.name !== collection.name && !updates.slug) {
    updates.slug = await generateUniqueSlug(Collection, updates.name, collection._id);
  }
  Object.assign(collection, updates);
  await collection.save();

  return sendSuccess(res, {
    message: 'Collection updated successfully.',
    data: collection,
  });
});

export const adminDeleteCollection = asyncHandler(async (req, res) => {
  const collection = await Collection.findByIdAndDelete(req.params.id);
  if (!collection) throw new ApiError(404, 'Collection not found.');
  await Artwork.updateMany({ collection: collection._id }, { $set: { collection: null } });
  return sendSuccess(res, { message: 'Collection deleted.' });
});

// ---- Exhibitions CRUD ----
export const adminListExhibitions = asyncHandler(async (_req, res) => {
  const exhibitions = await Exhibition.find().sort({ year: -1, createdAt: -1 }).lean();
  return sendSuccess(res, { data: exhibitions });
});

export const adminCreateExhibition = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  payload.slug = await generateUniqueSlug(Exhibition, payload.slug || payload.title);
  const exhibition = await Exhibition.create(payload);
  return sendSuccess(res, {
    statusCode: 201,
    message: 'Exhibition added successfully.',
    data: exhibition,
  });
});

export const adminUpdateExhibition = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findById(req.params.id);
  if (!exhibition) throw new ApiError(404, 'Exhibition not found.');

  Object.assign(exhibition, req.body);
  await exhibition.save();
  return sendSuccess(res, {
    message: 'Exhibition updated successfully.',
    data: exhibition,
  });
});

export const adminDeleteExhibition = asyncHandler(async (req, res) => {
  const exhibition = await Exhibition.findByIdAndDelete(req.params.id);
  if (!exhibition) throw new ApiError(404, 'Exhibition not found.');
  return sendSuccess(res, { message: 'Exhibition deleted.' });
});

// ---- Site Content ----
export const adminUpdateContent = asyncHandler(async (req, res) => {
  const updated = await SiteContent.findOneAndUpdate(
    { key: 'site_settings' },
    { $set: req.body },
    { new: true, upsert: true, runValidators: true }
  );
  return sendSuccess(res, {
    message: 'Site content saved.',
    data: updated,
  });
});

// ---- Enquiries ----
export const adminListEnquiries = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.type) filter.type = req.query.type;

  const enquiries = await Enquiry.find(filter)
    .populate('artwork', 'title slug status images')
    .sort({ createdAt: -1 })
    .lean();

  return sendSuccess(res, { data: enquiries });
});

export const adminUpdateEnquiry = asyncHandler(async (req, res) => {
  const { status, adminNotes } = req.body;
  const enquiry = await Enquiry.findByIdAndUpdate(
    req.params.id,
    { $set: { ...(status && { status }), ...(adminNotes !== undefined && { adminNotes }) } },
    { new: true, runValidators: true }
  ).populate('artwork', 'title slug');

  if (!enquiry) throw new ApiError(404, 'Enquiry not found.');
  return sendSuccess(res, {
    message: 'Enquiry updated.',
    data: enquiry,
  });
});

export const adminDeleteEnquiry = asyncHandler(async (req, res) => {
  const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
  if (!enquiry) throw new ApiError(404, 'Enquiry not found.');
  return sendSuccess(res, { message: 'Enquiry deleted.' });
});
