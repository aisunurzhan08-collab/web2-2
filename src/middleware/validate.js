function sendError(res, message, details) {
  res.status(400).json({ error: { status: 400, message, details } });
}

function validate(validator, partial = false) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return sendError(res, 'Body must be a JSON object');
    }
    const errors = validator(body, partial);
    if (errors.length > 0) return sendError(res, 'Validation failed', errors);
    next();
  };
}

module.exports = validate;
