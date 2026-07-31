import { adminAuth } from '../config/firebase.js'

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized — no token provided' })
  }

  const token = authHeader.split('Bearer ')[1]

  try {
    const decoded = await adminAuth.verifyIdToken(token)
    req.user = decoded // { uid, email, ... }
    next()
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized — invalid token' })
  }
}

// Middleware to restrict access by role
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.userProfile || !roles.includes(req.userProfile.role)) {
      return res.status(403).json({ message: 'Forbidden — insufficient permissions' })
    }
    next()
  }
}

export { verifyToken, requireRole }