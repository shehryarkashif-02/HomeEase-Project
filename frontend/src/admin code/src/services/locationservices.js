import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5001/api';

class LocationService {
  constructor() {
    this.token = localStorage.getItem('authToken');
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem('authToken', token);
  }

  getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token}`
    };
  }

  // User location tracking
  async startTracking(userId, options = {}) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/tracking/start`,
        { userId, ...options },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error starting tracking:', error);
      throw error;
    }
  }

  async stopTracking(userId) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/tracking/stop`,
        { userId },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error stopping tracking:', error);
      throw error;
    }
  }

  async getLiveLocations(filter = {}) {
    try {
      const query = new URLSearchParams(filter).toString();
      const response = await axios.get(
        `${API_BASE_URL}/location/live${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching live locations:', error);
      throw error;
    }
  }

  async getUserLocation(userId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/location/users/${userId}/current`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching user location:', error);
      throw error;
    }
  }

  async getUserLocationHistory(userId, params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/location/users/${userId}/history${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching location history:', error);
      throw error;
    }
  }

  // SOS and emergency features
  async sendSOS(userId, location, message = '') {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/sos`,
        { userId, location, message, timestamp: new Date().toISOString() },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error sending SOS:', error);
      throw error;
    }
  }

  async getSOSAlerts(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/location/sos/alerts${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching SOS alerts:', error);
      throw error;
    }
  }

  async acknowledgeSOS(alertId) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/sos/${alertId}/acknowledge`,
        {},
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error acknowledging SOS:', error);
      throw error;
    }
  }

  async triggerEmergencyCheck(userId) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/users/${userId}/emergency-check`,
        {},
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error triggering emergency check:', error);
      throw error;
    }
  }

  // Geofencing
  async setGeofence(userId, geofence) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/users/${userId}/geofence`,
        geofence,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error setting geofence:', error);
      throw error;
    }
  }

  async getGeofenceViolations(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/location/geofence/violations${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching geofence violations:', error);
      throw error;
    }
  }

  // Communication
  async sendMessageToUser(userId, message) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/users/${userId}/message`,
        { message, timestamp: new Date().toISOString() },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  async broadcastMessage(message, filters = {}) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/broadcast`,
        { message, filters, timestamp: new Date().toISOString() },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error broadcasting message:', error);
      throw error;
    }
  }

  // Analytics and reports
  async getLocationAnalytics(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/location/analytics${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching location analytics:', error);
      throw error;
    }
  }

  async generateHeatmapData(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/location/heatmap${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error generating heatmap:', error);
      throw error;
    }
  }

  async exportLocationData(format = 'csv', params = {}) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/location/export`,
        { format, ...params },
        { 
          headers: this.getHeaders(),
          responseType: 'blob'
        }
      );
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `location-data-${new Date().toISOString().split('T')[0]}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      return { success: true };
    } catch (error) {
      console.error('Error exporting location data:', error);
      throw error;
    }
  }

  // Mock data for development
  getMockLocations(count = 10) {
    const locations = [];
    const baseLat = 20.5937; // India center
    const baseLng = 78.9629;
    
    for (let i = 0; i < count; i++) {
      locations.push({
        id: `user_${i + 1}`,
        name: `User ${i + 1}`,
        location: {
          latitude: baseLat + (Math.random() - 0.5) * 2,
          longitude: baseLng + (Math.random() - 0.5) * 2,
          accuracy: 10 + Math.random() * 50,
          timestamp: new Date().toISOString()
        },
        isActive: Math.random() > 0.3,
        speed: Math.random() * 60,
        battery: 20 + Math.random() * 80,
        lastUpdate: new Date().toISOString()
      });
    }
    
    return locations;
  }

  // WebSocket connection for real-time updates
  connectWebSocket(onMessage) {
    const wsUrl = process.env.NODE_ENV === 'development' 
      ? 'ws://localhost:8080/location'
      : `wss://${window.location.host}/location`;
    
    const ws = new WebSocket(wsUrl);
    
    ws.onopen = () => {
      console.log('Location WebSocket connected');
      // Authenticate
      ws.send(JSON.stringify({
        type: 'AUTH',
        token: this.token
      }));
    };
    
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };
    
    ws.onerror = (error) => {
      console.error('Location WebSocket error:', error);
    };
    
    ws.onclose = () => {
      console.log('Location WebSocket disconnected');
    };
    
    return ws;
  }
}

export default new LocationService();