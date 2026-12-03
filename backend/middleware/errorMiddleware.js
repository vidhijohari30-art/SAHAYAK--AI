export const notFound = (req, res, next) => {
  res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`
  });
};

export const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || (res.statusCode >= 400 ? res.statusCode : 500);

  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => e.message);
    return res.status(400).json({
      message: details[0] || 'Validation failed',
      errors: details
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      message: 'A record with that unique value already exists.'
    });
  }

  if (process.env.NODE_ENV !== 'test') {
    console.error(`[Error ${statusCode}]`, err.message);
  }

  return res.status(statusCode).json({
    message: err.message || 'Internal server error'
  });
};
