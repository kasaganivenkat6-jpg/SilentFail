const jwt = require('jsonwebtoken');

// runs before a protected route
module.exports = (req, res, next) => {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  try {
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next(); // token is good, carry on
  } catch {
    res.status(401).json({ message: 'Please log in' });
  }
};