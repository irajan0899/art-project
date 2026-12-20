import Collection from '../models/Collection.js';
import Artwork from '../models/Artwork.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listCollections = asyncHandler(async (req, res) => {
  const filter = { isPublished: true };
  if (req.query.featured === 'true') filter.isFeatured = true;

  const collections = await Collection.find(filter)
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  const counts = await Artwork.aggregate([
    { $match: { isPublished: true, collection: { $ne: null } } },
    { $group: { _id: '$collection', count: { $sum: 1 } } },
  ]);
  const countMap = new Map(counts.map((c) => [c._id.toString(), c.count]));

  const data = collections.map((col) => ({
    ...col,
    artworkCount: countMap.get(col._id.toString()) || 0,
  }));

  return sendSuccess(res, { data });
});

export const getCollectionBySlug = asyncHandler(async (req, res) => {
  const collection = await Collection.findOne({
    slug: req.params.slug,
    isPublished: true,
  }).lean();

  if (!collection) {
    throw new ApiError(404, 'Collection not found.');
  }

  const artworks = await Artwork.find({
    collection: collection._id,
    isPublished: true,
  })
    .populate('collection', 'name slug')
    .sort({ year: -1, createdAt: -1 })
    .lean();

  return sendSuccess(res, {
    data: { collection, artworks },
  });
});
