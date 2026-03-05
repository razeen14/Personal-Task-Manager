const admin = require('../firebaseAdmin');

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Missing or malformed Authorization header. Expected: Bearer <token>',
    });
  }

  const idToken = authHeader.split('Bearer ')[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    req.user = { uid: decodedToken.uid, email: decodedToken.email };
    next();
  } catch (err) {
    console.error('Token verification failed:', err.code);
    if (err.code === 'auth/id-token-expired') {
      return res.status(401).json({ error: 'Token expired', message: 'Please re-authenticate.' });
    }
    return res.status(401).json({ error: 'Invalid token', message: 'Authentication failed.' });
  }
};

module.exports = { verifyToken };
