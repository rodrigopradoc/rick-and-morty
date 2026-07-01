function errorHandler(err, req, res, _next) {
  const statusCode = err.statusCode || 500;

  console.error(`[${new Date().toISOString()}] ${req.method} ${req.url} — ${statusCode}`);
  console.error(err.stack || err.message);

  const message =
    statusCode === 500
      ? 'Internal server error. Please try again later.'
      : err.message;

  return res.status(statusCode).json({ error: message });
}

module.exports = errorHandler;
