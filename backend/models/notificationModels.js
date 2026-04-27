const pool = require("../config/db");
const Notification = sequelize.define('Notification', {
  userId: { 
    type: DataTypes.INTEGER, 
    allowNull: false, 
    references: { model: 'Users', key: 'id' }  // Refers to the Users table
  },
  message: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  status: { 
    type: DataTypes.STRING, 
    defaultValue: 'unread'  // Status can be 'unread' or 'read'
  },
  createdAt: { 
    type: DataTypes.DATE, 
    defaultValue: DataTypes.NOW 
  },
});

module.exports = Notification;
