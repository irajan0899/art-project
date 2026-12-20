import Artwork from '../models/Artwork.js';
import Collection from '../models/Collection.js';
import { ApiError, sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listArtworks = asyncHandler(async (req, res) => {
  const { medium, collection, status, category, featured, search, sort = 'newest' } = req.query;

  const filter = { isPublished: true };
  if (status && ['upcoming', 'available', 'sold'].includes(status)) {
    filter.status = status;
  }
  if (category && ['original', 'custom', 'commission'].includes(category)) {
    filter.category = category;
  }
  if (featured === 'true') {
    filter.isFeatured = true;
  }
  if (medium) {
    filter.medium = { $regex: medium, $options: 'i' };
  }
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { medium: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }
  if (collection) {
    const col = await Collection.findOne({ slug: collection }).select('_id');
    if (col) filter.collection = col._id;
    else return sendSuccess(res, { data: [] });
  }

  let sortOption = { createdAt: -1 };
  if (sort === 'year-desc') sortOption = { year: -1, createdAt: -1 };
  if (sort === 'price-asc') sortOption = { price: 1 };
  if (sort === 'price-desc') sortOption = { price: -1 };
  if (sort === 'title') sortOption = { title: 1 };

  const artworks = await Artwork.find(filter)
    .populate('collection', 'name slug')
    .sort(sortOption)
    .lean();

  const mediums = await Artwork.distinct('medium', { isPublished: true, medium: { $ne: '' } });

  return sendSuccess(res, {
    data: artworks,
    meta: { total: artworks.length, mediums },
  });
});

export const getArtworkBySlug = asyncHandler(async (req, res) => {
  const artwork = await Artwork.findOne({
    slug: req.params.slug,
    isPublished: true,
  })
    .populate('collection', 'name slug concept')
    .lean();

  if (!artwork) {
    throw new ApiError(404, 'Artwork not found.');
  }

  let related = [];
  if (artwork.collection?._id) {
    related = await Artwork.find({
      _id: { $ne: artwork._id },
      collection: artwork.collection._id,
      isPublished: true,
    })
      .populate('collection', 'name slug')
      .limit(4)
      .lean();
  }

  if (related.length < 3) {
    const extra = await Artwork.find({
      _id: { $ne: artwork._id, $nin: related.map((r) => r._id) },
      isPublished: true,
    })
      .populate('collection', 'name slug')
      .limit(4 - related.length)
      .lean();
    related = [...related, ...extra];
  }

  return sendSuccess(res, {
    data: { artwork, related },
  });
});
