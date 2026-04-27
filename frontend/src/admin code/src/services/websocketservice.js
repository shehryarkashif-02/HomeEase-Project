class WebSocketService {
  constructor() {
    this.socket = null;
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.listeners = new Map();
    this.reconnectTimeout = null;
  }

  connect(url) {
    return new Promise((resolve, reject) => {
      try {
        this.socket = new WebSocket(url);
        
        this.socket.onopen = () => {
          console.log('WebSocket connected');
          this.reconnectAttempts = 0;
          resolve();
        };
        
        this.socket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            this.notifyListeners(data);
          } catch (error) {
            console.error('Error parsing WebSocket message:', error);
          }
        };
        
        this.socket.onerror = (error) => {
          console.error('WebSocket error:', error);
          reject(error);
        };
        
        this.socket.onclose = (event) => {
          console.log('WebSocket disconnected:', event.code, event.reason);
          
          if (this.reconnectAttempts < this.maxReconnectAttempts) {
            const delay = Math.min(3000 * Math.pow(2, this.reconnectAttempts), 30000);
            this.reconnectTimeout = setTimeout(() => {
              this.reconnectAttempts++;
              this.connect(url);
            }, delay);
          }
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  disconnect() {
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
    }
    
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
    
    this.listeners.clear();
  }

  send(data) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
      return true;
    }
    return false;
  }

  addListener(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event).add(callback);
    
    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(event);
      if (callbacks) {
        callbacks.delete(callback);
        if (callbacks.size === 0) {
          this.listeners.delete(event);
        }
      }
    };
  }

  notifyListeners(data) {
    const callbacks = this.listeners.get(data.type);
    if (callbacks) {
      callbacks.forEach(callback => callback(data));
    }
  }

  // Specific notification handlers
  onNewUser(callback) {
    return this.addListener('NEW_USER_SIGNUP', callback);
  }

  onNewContract(callback) {
    return this.addListener('NEW_CONTRACT_SUBMITTED', callback);
  }

  onInterviewStart(callback) {
    return this.addListener('INTERVIEW_STARTED', callback);
  }

  onFraudAlert(callback) {
    return this.addListener('FRAUD_ALERT', callback);
  }

  onSystemAlert(callback) {
    return this.addListener('SYSTEM_ALERT', callback);
  }

  onLocationUpdate(callback) {
    return this.addListener('LOCATION_UPDATE', callback);
  }

  onSOSAlert(callback) {
    return this.addListener('SOS_ALERT', callback);
  }
}

export default new WebSocketService();