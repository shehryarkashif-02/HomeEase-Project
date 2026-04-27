import { useState, useEffect, useCallback, useRef } from 'react';

const useLocationTracking = () => {
  const [trackedUsers, setTrackedUsers] = useState([]);
  const [activeSessions, setActiveSessions] = useState([]);
  const [heatmapData, setHeatmapData] = useState([]);
  const [isTracking, setIsTracking] = useState(false);
  const [sosAlerts, setSosAlerts] = useState([]);
  const wsRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = useCallback((lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distance in kilometers
  }, []);

  // Calculate speed from two locations
  const calculateSpeed = useCallback((location1, location2) => {
    const distance = calculateDistance(
      location1.latitude,
      location1.longitude,
      location2.latitude,
      location2.longitude
    );
    const timeDiff = (new Date(location2.timestamp) - new Date(location1.timestamp)) / 3600000; // hours
    return timeDiff > 0 ? distance / timeDiff : 0; // km/h
  }, [calculateDistance]);

  // Initialize WebSocket connection
  const connectWebSocket = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    const ws = new WebSocket('ws://localhost:8080/location-tracking');
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('📍 Location tracking WebSocket connected');
      setIsTracking(true);
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        handleLocationUpdate(data);
      } catch (error) {
        console.error('Error parsing location data:', error);
      }
    };

    ws.onerror = (error) => {
      console.error('📍 WebSocket error:', error);
    };

    ws.onclose = () => {
      console.log('📍 WebSocket disconnected, reconnecting in 5 seconds...');
      setIsTracking(false);
      reconnectTimeoutRef.current = setTimeout(connectWebSocket, 5000);
    };

    return ws;
  }, []);

  const handleLocationUpdate = useCallback((data) => {
    switch(data.type) {
      case 'LOCATION_UPDATE':
        updateUserLocation(data.user);
        break;
      case 'SOS_ALERT':
        handleSOSAlert(data.alert);
        break;
      case 'GEOFENCE_VIOLATION':
        handleGeofenceViolation(data.violation);
        break;
      case 'USER_STATUS':
        updateUserStatus(data.user);
        break;
    }
  }, []);

  const updateUserLocation = useCallback((userUpdate) => {
    setTrackedUsers(prev => {
      const existingUser = prev.find(u => u.id === userUpdate.id);
      
      if (existingUser) {
        // Calculate speed if we have previous location
        let speed = 0;
        if (existingUser.location) {
          speed = calculateSpeed(
            { ...existingUser.location, timestamp: existingUser.lastUpdate },
            { ...userUpdate.location, timestamp: userUpdate.timestamp }
          );
        }

        const updatedUser = {
          ...existingUser,
          ...userUpdate,
          speed,
          locationHistory: [...(existingUser.locationHistory || []).slice(-50), {
            ...userUpdate.location,
            timestamp: userUpdate.timestamp
          }]
        };

        // Update heatmap data
        updateHeatmapData(updatedUser);

        return prev.map(u => u.id === userUpdate.id ? updatedUser : u);
      } else {
        // New user
        return [...prev, {
          ...userUpdate,
          locationHistory: [{
            ...userUpdate.location,
            timestamp: userUpdate.timestamp
          }],
          speed: 0,
          joinedAt: new Date().toISOString()
        }];
      }
    });
  }, [calculateSpeed]);

  const updateHeatmapData = useCallback((user) => {
    if (!user.location) return;

    setHeatmapData(prev => {
      const existingPoint = prev.find(point => 
        Math.abs(point.lat - user.location.latitude) < 0.001 &&
        Math.abs(point.lng - user.location.longitude) < 0.001
      );

      if (existingPoint) {
        return prev.map(point => 
          point === existingPoint 
            ? { ...point, intensity: point.intensity + 1 }
            : point
        );
      } else {
        return [...prev, {
          lat: user.location.latitude,
          lng: user.location.longitude,
          intensity: 1,
          timestamp: new Date().toISOString()
        }].slice(-1000); // Keep last 1000 points
      }
    });
  }, []);

  const handleSOSAlert = useCallback((alert) => {
    const newAlert = {
      ...alert,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      acknowledged: false
    };

    setSosAlerts(prev => [newAlert, ...prev.slice(0, 50)]);

    // Send browser notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('🆘 SOS Alert!', {
        body: `${alert.userName} needs help! Location: ${alert.location}`,
        icon: '/sos-icon.png',
        requireInteraction: true
      });
    }

    // Update user status
    setTrackedUsers(prev => prev.map(user => 
      user.id === alert.userId 
        ? { ...user, sosActive: true, lastSos: new Date().toISOString() }
        : user
    ));

    return newAlert.id;
  }, []);

  const handleGeofenceViolation = useCallback((violation) => {
    console.log('Geofence violation:', violation);
    // Handle geofence violation logic
  }, []);

  const updateUserStatus = useCallback((userStatus) => {
    setTrackedUsers(prev => prev.map(user => 
      user.id === userStatus.id 
        ? { ...user, isActive: userStatus.isActive, lastStatusUpdate: new Date().toISOString() }
        : user
    ));
  }, []);

  const sendMessageToUser = useCallback(async (userId, message) => {
    try {
      const response = await fetch('/api/admin/location/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, message })
      });
      return await response.json();
    } catch (error) {
      console.error('Error sending message:', error);
      return { success: false, error: 'Failed to send message' };
    }
  }, []);

  const triggerEmergencyCheck = useCallback(async (userId) => {
    try {
      const response = await fetch(`/api/admin/location/users/${userId}/emergency-check`, {
        method: 'POST'
      });
      return await response.json();
    } catch (error) {
      console.error('Error triggering emergency check:', error);
      return { success: false, error: 'Emergency check failed' };
    }
  }, []);

  const setGeofence = useCallback(async (userId, center, radius) => {
    try {
      const response = await fetch(`/api/admin/location/users/${userId}/geofence`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ center, radius })
      });
      return await response.json();
    } catch (error) {
      console.error('Error setting geofence:', error);
      return { success: false, error: 'Failed to set geofence' };
    }
  }, []);

  const getUserLocationHistory = useCallback(async (userId, hours = 24) => {
    try {
      const response = await fetch(`/api/admin/location/users/${userId}/history?hours=${hours}`);
      return await response.json();
    } catch (error) {
      console.error('Error fetching location history:', error);
      return { success: false, error: 'Failed to fetch history' };
    }
  }, []);

  const acknowledgeSOS = useCallback((alertId) => {
    setSosAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  }, []);

  // Start/stop tracking
  const startTracking = useCallback(() => {
    connectWebSocket();
  }, [connectWebSocket]);

  const stopTracking = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      setIsTracking(false);
    }
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
  }, []);

  // Initialize
  useEffect(() => {
    startTracking();
    
    return () => {
      stopTracking();
    };
  }, [startTracking, stopTracking]);

  return {
    trackedUsers,
    activeSessions,
    heatmapData,
    isTracking,
    sosAlerts,
    calculateDistance,
    calculateSpeed,
    startTracking,
    stopTracking,
    sendMessageToUser,
    triggerEmergencyCheck,
    setGeofence,
    getUserLocationHistory,
    acknowledgeSOS,
    updateUserLocation: handleLocationUpdate // For testing
  };
};

export default useLocationTracking;