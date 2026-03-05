# Personal Task Manager

React Native + Node.js/Express + Firebase (Auth + Firestore)

## Project Structure

```
task-manager/
  backend/src/
    firebaseAdmin.js       Firebase Admin SDK init
    app.js                 Express app
    routes/tasks.js        Route definitions
    controllers/taskController.js
    middleware/authMiddleware.js   Token verification
    middleware/errorHandler.js    Centralized error handling
    services/firestoreService.js  All Firestore operations
  mobile/src/
    context/AuthContext.js   Firebase auth state
    screens/LoginScreen.js
    screens/SignupScreen.js
    screens/TaskListScreen.js
    screens/CreateTaskScreen.js
    components/InputField.js  Reusable input component
    components/TaskCard.js
    services/api.js           API layer (no calls in UI components)
```

## Auth Flow

User logs in via Firebase Email+Password. The app calls `user.getIdToken()` and sends it as `Authorization: Bearer <token>` on every API request. The backend `verifyToken` middleware validates it with Firebase Admin SDK and injects `req.user.uid` into all handlers. Firestore queries are always scoped to that uid.

## Setup - Backend

1. Create Firebase project, enable Email/Password auth and Firestore
2. Download service account key JSON from Project Settings > Service Accounts
3. Add Firestore security rules (see comments in firestoreService.js)

```bash
cd backend
npm install
cp /path/to/serviceAccountKey.json .
echo "FIREBASE_SERVICE_ACCOUNT_PATH=./serviceAccountKey.json" > .env
echo "PORT=3000" >> .env
npm run dev
```

## Setup - Mobile

```bash
cd mobile
npm install
# Place google-services.json in android/app/
# Follow rnfirebase.io for native module linking
npx react-native run-android
```

The Android emulator reaches your host machine at 10.0.2.2:3000.
Update BASE_URL in src/services/api.js for a physical device.

## API Endpoints

All require: Authorization: Bearer token

POST   /tasks      --   Create task (body: title, description?)

GET    /tasks       --  Get all tasks for current user

PATCH  /tasks/:id   --  Update task (body: status?, title?, description?)

DELETE /tasks/:id   --  Delete task

## Trade-offs

Token passing: getIdToken is passed explicitly to service calls rather than using an axios interceptor. This keeps the service layer stateless and independently testable.

Optimistic updates: Toggle and delete update local state before the API responds, reverting on failure. This improves perceived speed at the cost of brief inconsistency on error.

No pagination: All tasks load in one Firestore query. Production apps should add cursor-based pagination with Firestore startAfter.

Composite index: The userId + createdAt orderBy query requires a Firestore composite index. On first run, Firestore logs a URL to create it automatically.

## Extra Credit Implemented

- Pull-to-refresh on TaskListScreen
- Reusable InputField component
- UI polish: status badges, stats bar, loading/error states, optimistic updates
