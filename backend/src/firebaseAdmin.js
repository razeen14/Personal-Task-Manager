const admin = require('firebase-admin');

/**
 * Initialize Firebase Admin SDK.
 *
 * Two supported approaches:
 *   1. Set GOOGLE_APPLICATION_CREDENTIALS to path of service account JSON (ADC).
 *   2. Set FIREBASE_SERVICE_ACCOUNT_PATH to path of downloaded service account JSON.
 *
 * For production, prefer environment-injected credentials or a secrets manager.
 */

if (!admin.apps.length) {
  try {
    let credential;

    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      credential = admin.credential.applicationDefault();
    } else if (process.env.FIREBASE_SERVICE_ACCOUNT_PATH) {
      const serviceAccount = require(process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
      credential = admin.credential.cert(serviceAccount);
    } else {
      throw new Error(
        'Firebase credentials not configured.\n' +
        'Set GOOGLE_APPLICATION_CREDENTIALS or FIREBASE_SERVICE_ACCOUNT_PATH in .env'
      );
    }

    admin.initializeApp({ credential });
    console.log('Firebase Admin SDK initialized');
  } catch (err) {
    console.error('Firebase Admin initialization failed:', err.message);
    process.exit(1);
  }
}

module.exports = admin;
