import { ApiError } from '../utils/apiResponse.js';

export function validateRequest(schemas = {}) {
  return (req, _res, next) => {
    try {
      for (const target of ['params', 'query', 'body']) {
        if (!schemas[target]) continue;
        const result = schemas[target].safeParse(req[target]);
        if (!result.success) {
          const details = result.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            message: issue.message,
          }));
          return next(new ApiError(400, 'Validation failed.', details));
        }
        req[target] = result.data;
      }
      return next();
    } catch (err) {
      return next(err);
    }
  };
}
