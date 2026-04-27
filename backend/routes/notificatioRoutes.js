const express = require('express');
const { getUnreadNotifications, markNotificationAsRead } = require('../controllers/notificationcontroller');
const authMiddleware = require('../middleware/auth');
const router = express.Router();

// Get unread notifications (User)
router.get('/', authMiddleware, getUnreadNotifications);

// Mark notification as read (User)
router.put('/:id', authMiddleware, markNotificationAsRead);

module.exports = router;
