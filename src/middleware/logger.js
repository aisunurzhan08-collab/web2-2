function logger(req, res, next) {
  const start = Date.now();
  const url = req.originalUrl;
  res.on('finish', () => {
    const time = new Date().toISOString();
    const shortId = req.id.slice(0, 8);
    const duration = Date.now() - start;
    console.log(`[${time}] ${shortId} ${req.method} ${url} ${res.statusCode} - ${duration}ms`);
  });
  next();
}

module.exports = logger;
