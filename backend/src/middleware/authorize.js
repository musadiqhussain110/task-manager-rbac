// backend/src/middleware/authorize.js
exports.authorize = (...roles) => {
  return (req, res, next) => {
    // req.user is added by your protect middleware
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden: Insufficient role" });
    }
    next();
  };
};
