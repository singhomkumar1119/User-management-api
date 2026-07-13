// Authentication middleware
// For a project of this size, a simple API key check is enough to demonstrate
// an authentication layer without needing a full login/session system.
//
// Clients must send a header:  x-api-key: supersecretkey123
//
// Set a real value via the API_KEY environment variable in production.

const API_KEY = process.env.API_KEY || "supersecretkey123";

function auth(req, res, next) {
  const providedKey = req.header("x-api-key");

  if (!providedKey || providedKey !== API_KEY) {
    return res.status(401).json({
      error: "Unauthorized. A valid 'x-api-key' header is required.",
    });
  }

  next();
}

module.exports = auth;
