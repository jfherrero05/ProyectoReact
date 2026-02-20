const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');
const authMiddleware = require('../middleware/authMiddleware');

// Public routes
router.get('/trips', tripController.getTrips);
router.get('/seats/:tripId', tripController.getSeats);

// Protected routes (booking usually requires auth, but for now we kept it open in the original code. 
// However, the prompt asked to "hacer un login", implying we should probably use it.
// I'll keep it public for now to match original behavior, or maybe add auth if requested later.
// But wait, the user asked for login, so I should probably protect the booking endpoint ideally?
// The user didn't explicitly say "protect booking", just "make a login". 
// I will keep booking open for now to avoid breaking existing frontend flow if it doesn't send token yet, 
// unless I also update frontend. 
// Plan says "Implement Auth Middleware (JWT verification)" and "Protect routes if necessary".
// I'll add the middleware but maybe not enforce it on booking YET unless I update frontend.
// Actually, standard MVC refactor shouldn't change behavior too much.
// I'll leave booking public for this step to ensure backward compatibility first, 
// then I can ask user or update frontend in a separate task.
router.post('/book', tripController.bookSeats);

module.exports = router;
