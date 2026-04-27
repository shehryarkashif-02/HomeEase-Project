const Notification = require('../models/notificationModel');

// Create a Notification (This will be used when there’s an event like feedback, job posting, etc.)
const createNotification = async (userId, message) => {
  try {
    const notification = await Notification.create({ userId, message });
    console.log('Notification created:', notification);
  } catch (err) {
    console.error('Error creating notification:', err);
  }
};

// Get Unread Notifications (for a specific user)
const getUnreadNotifications = async (req, res) => {
  try {
    const notifications = await Notification.findAll({
      where: { userId: req.user.id, status: 'unread' },
    });
    res.status(200).json(notifications);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching notifications' });
  }
};

// Mark Notification as Read
const markNotificationAsRead = async (req, res) => {
  try {
    const notification = await Notification.findByPk(req.params.id);
    if (!notification) return res.status(404).json({ message: 'Notification not found' });

    notification.status = 'read';
    await notification.save();
    res.status(200).json({ message: 'Notification marked as read' });
  } catch (err) {
    res.status(500).json({ message: 'Error updating notification status' });
  }
};

module.exports = { createNotification, getUnreadNotifications, markNotificationAsRead };
