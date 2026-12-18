
const jwt = require("jsonwebtoken");

// Middleware to protect backend routes.
function authMiddleware(req, res, next) {

  // Read the token from the Authorization header.
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Access denied. Please login."
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify the token using our secret key.
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Make the authenticated user's ID available to the route.
    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token"
    });
  }
}

module.exports = authMiddleware;
