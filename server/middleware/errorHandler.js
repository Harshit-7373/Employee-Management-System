// Global error handler middleware
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let error = { ...err };
  error.message = err.message;

  // PostgreSQL unique constraint error
  if (err.code === '23505') {
    const message = 'Duplicate field value entered';
    error = { statusCode: 400, message };
  }

  // PostgreSQL foreign key constraint error
  if (err.code === '23503') {
    const message = 'Referenced resource not found';
    error = { statusCode: 404, message };
  }

  // PostgreSQL not-null constraint error
  if (err.code === '23502') {
    const message = 'Required field missing';
    error = { statusCode: 400, message };
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

module.exports = errorHandler;
