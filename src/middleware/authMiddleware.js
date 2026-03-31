import jwt from 'jsonwebtoken';
import User from '../models/User.js';

async function authMiddleware(request, response, next) {
  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return response.status(401).json({ message: 'Access denied. Token missing.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return response.status(401).json({ message: 'Account not found.' });
    }

    request.user = user;
    return next();
  } catch (error) {
    return response.status(401).json({ message: 'Invalid or expired token.' });
  }
}

export default authMiddleware;
