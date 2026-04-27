import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5001/api';

class FraudDetectionService {
  constructor() {
    this.token = localStorage.getItem('authToken');
  }

  getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token}`
    };
  }

  // Suspicious activities
  async getSuspiciousActivities(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/fraud/activities${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching suspicious activities:', error);
      return this.getMockActivities();
    }
  }

  async markAsFalsePositive(activityId, reason = '') {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fraud/activities/${activityId}/false-positive`,
        { reason },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error marking as false positive:', error);
      throw error;
    }
  }

  async escalateActivity(activityId, priority = 'high') {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fraud/activities/${activityId}/escalate`,
        { priority },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error escalating activity:', error);
      throw error;
    }
  }

  // Duplicate accounts
  async getDuplicateAccounts(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/fraud/duplicates${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching duplicate accounts:', error);
      return this.getMockDuplicates();
    }
  }

  async mergeAccounts(accountIds, primaryAccountId) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fradu/accounts/merge`,
        { accountIds, primaryAccountId },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error merging accounts:', error);
      throw error;
    }
  }

  // Anomaly detection
  async getAnomalies(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/fraud/anomalies${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching anomalies:', error);
      return this.getMockAnomalies();
    }
  }

  async runAnomalyDetection(dataType = 'all') {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fraud/anomalies/detect`,
        { dataType },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error running anomaly detection:', error);
      throw error;
    }
  }

  // AI Models
  async getAIModels() {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/fraud/models`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching AI models:', error);
      return this.getMockModels();
    }
  }

  async retrainModel(modelId, data) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fraud/models/${modelId}/retrain`,
        data,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error retraining model:', error);
      throw error;
    }
  }

  async toggleModel(modelId, enabled) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fraud/models/${modelId}/toggle`,
        { enabled },
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error toggling model:', error);
      throw error;
    }
  }

  // Fraud patterns
  async getFraudPatterns(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/fraud/patterns${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching fraud patterns:', error);
      return this.getMockPatterns();
    }
  }

  async addFraudPattern(pattern) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fraud/patterns`,
        pattern,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error adding fraud pattern:', error);
      throw error;
    }
  }

  // Reports and analytics
  async getFraudAnalytics(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await axios.get(
        `${API_BASE_URL}/fraud/analytics${query ? `?${query}` : ''}`,
        { headers: this.getHeaders() }
      );
      return response.data;
    } catch (error) {
      console.error('Error fetching fraud analytics:', error);
      return this.getMockAnalytics();
    }
  }

  async generateFraudReport(params = {}) {
    try {
      const response = await axios.post(
        `${API_BASE_URL}/fraud/report`,
        params,
        { 
          headers: this.getHeaders(),
          responseType: 'blob'
        }
      );
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `fraud-report-${new Date().toISOString().split('T')[0]}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      return { success: true };
    } catch (error) {
      console.error('Error generating fraud report:', error);
      throw error;
    }
  }

  // Real-time alerts
  async subscribeToAlerts(onAlert) {
    const wsUrl = process.env.NODE_ENV === 'development' 
      ? 'ws://localhost:8080/fraud-alerts'
      : `wss://${window.location.host}/fraud-alerts`;
    
    const ws = new WebSocket(wsUrl);
    
    ws.onopen = () => {
      console.log('Fraud alerts WebSocket connected');
      ws.send(JSON.stringify({
        type: 'AUTH',
        token: this.token
      }));
    };
    
    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onAlert(data);
      } catch (error) {
        console.error('Error parsing alert:', error);
      }
    };
    
    ws.onerror = (error) => {
      console.error('Fraud alerts WebSocket error:', error);
    };
    
    return ws;
  }

  // Mock data for development
  getMockActivities() {
    const activities = [];
    const types = ['MULTIPLE_ACCOUNTS', 'SUSPICIOUS_PAYMENT', 'LOCATION_JUMPING', 'FAKE_DOCUMENTS'];
    const severities = ['low', 'medium', 'high'];
    
    for (let i = 0; i < 15; i++) {
      activities.push({
        id: `act_${i + 1}`,
        userId: `user_${Math.floor(Math.random() * 100) + 1}`,
        userName: `User ${i + 1}`,
        type: types[Math.floor(Math.random() * types.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        description: `Suspicious activity detected for user ${i + 1}`,
        timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
        confidence: 70 + Math.random() * 30,
        location: `Location ${i + 1}`,
        status: Math.random() > 0.7 ? 'investigated' : 'pending'
      });
    }
    
    return { activities };
  }

  getMockDuplicates() {
    const duplicates = [
      {
        id: 'dup_1',
        accounts: [
          { id: 'user_1', name: 'John Doe', email: 'john1@example.com', phone: '+1234567890' },
          { id: 'user_2', name: 'John D.', email: 'john2@example.com', phone: '+1234567891' }
        ],
        similarity: 92,
        reason: 'Same name, similar contact details'
      },
      {
        id: 'dup_2',
        accounts: [
          { id: 'user_3', name: 'Sarah Smith', email: 'sarah@example.com', phone: '+1987654321' },
          { id: 'user_4', name: 'S. Smith', email: 's.smith@example.com', phone: '+1987654322' }
        ],
        similarity: 87,
        reason: 'Similar profiles, overlapping IP addresses'
      }
    ];
    
    return { duplicates };
  }

  getMockAnomalies() {
    const anomalies = [
      { id: 1, type: 'UNUSUAL_LOGIN_TIME', value: '3:00 AM', deviation: 3.2, timestamp: new Date().toISOString() },
      { id: 2, type: 'HIGH_PAYMENT_AMOUNT', value: '$2500', deviation: 4.1, timestamp: new Date().toISOString() },
      { id: 3, type: 'RAPID_LOCATION_CHANGE', value: '100km in 10min', deviation: 5.8, timestamp: new Date().toISOString() }
    ];
    
    return { anomalies };
  }

  getMockModels() {
    return {
      models: [
        { id: 'behavioral', name: 'Behavioral Analysis', accuracy: 94, active: true, lastTrained: '2024-01-15' },
        { id: 'financial', name: 'Financial Pattern', accuracy: 89, active: true, lastTrained: '2024-01-14' },
        { id: 'identity', name: 'Identity Verification', accuracy: 96, active: true, lastTrained: '2024-01-13' },
        { id: 'network', name: 'Network Analysis', accuracy: 82, active: false, lastTrained: '2024-01-12' }
      ]
    };
  }

  getMockPatterns() {
    return {
      patterns: [
        { id: 1, name: 'Multiple account creation', frequency: 12, confidence: 95 },
        { id: 2, name: 'Payment fraud pattern', frequency: 8, confidence: 88 },
        { id: 3, name: 'Location spoofing', frequency: 5, confidence: 92 }
      ]
    };
  }

  getMockAnalytics() {
    return {
      totalDetected: 156,
      falsePositives: 23,
      truePositives: 133,
      detectionRate: 94.8,
      averageResponseTime: '2.5 hours',
      monthlyTrend: [45, 52, 48, 56, 61, 59],
      topPatterns: [
        { name: 'Duplicate accounts', count: 45 },
        { name: 'Suspicious payments', count: 38 },
        { name: 'Fake documents', count: 29 }
      ]
    };
  }
}

export default new FraudDetectionService();