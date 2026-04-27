// backend/middleware/auth.js
const { getUserByEmail } = require('../models/users');  // Import functions from the users model

const authMiddleware = async (req, res, next) => {
  try {
    const { email, password } = req.body;  // Get email and password from the request body

    // Fetch user by email
    const user = await getUserByEmail(email);

    if (!user || user.password !== password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Attach the user object to the request for the next middleware or route
    req.user = user;
    next();  // Proceed to the next middleware or route handler
  } catch (error) {
    console.error('Auth error:', error.message);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = authMiddleware;
