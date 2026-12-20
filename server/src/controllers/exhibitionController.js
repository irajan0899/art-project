import Exhibition from '../models/Exhibition.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listExhibitions = asyncHandler(async (req, res) => {
  const filter = { isPublished: true };
  if (req.query.featured === 'true') filter.isFeatured = true;
  if (req.query.type && ['solo', 'group', 'juried', 'award'].includes(req.query.type)) {
    filter.type = req.query.type;
  }

  const exhibitions = await Exhibition.find(filter)
    .sort({ year: -1, startDate: -1, createdAt: -1 })
    .lean();

  return sendSuccess(res, { data: exhibitions });
});
