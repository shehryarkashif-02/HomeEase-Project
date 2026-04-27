export const detectSuspiciousActivity = (activities) => {
  const suspicious = [];
  
  activities.forEach(activity => {
    // Check for multiple rapid actions
    if (activity.count > 10 && activity.timeframe === 'minute') {
      suspicious.push({
        type: 'RATE_LIMIT_EXCEEDED',
        userId: activity.userId,
        count: activity.count,
        timeframe: activity.timeframe
      });
    }
    
    // Check for location jumping
    if (activity.locations && activity.locations.length > 3) {
      const distances = calculateDistances(activity.locations);
      if (distances.some(distance => distance > 100)) { // Over 100km in short time
        suspicious.push({
          type: 'LOCATION_JUMPING',
          userId: activity.userId,
          locations: activity.locations
        });
      }
    }
    
    // Check for unusual payment patterns
    if (activity.payments) {
      const avgAmount = activity.payments.reduce((a, b) => a + b.amount, 0) / activity.payments.length;
      const unusualPayments = activity.payments.filter(p => 
        p.amount > avgAmount * 5 || p.amount < avgAmount * 0.2
      );
      
      if (unusualPayments.length > 0) {
        suspicious.push({
          type: 'UNUSUAL_PAYMENTS',
          userId: activity.userId,
          payments: unusualPayments
        });
      }
    }
  });
  
  return suspicious;
};

const calculateDistances = (locations) => {
  const distances = [];
  
  for (let i = 1; i < locations.length; i++) {
    const distance = calculateDistance(
      locations[i-1].lat,
      locations[i-1].lng,
      locations[i].lat,
      locations[i].lng
    );
    distances.push(distance);
  }
  
  return distances;
};

const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

export const detectDuplicateAccounts = (users) => {
  const duplicates = [];
  const seen = new Map(); // email/phone -> user
  
  users.forEach(user => {
    const key = `${user.email}-${user.phone}`;
    
    if (seen.has(key)) {
      const existingUser = seen.get(key);
      duplicates.push({
        type: 'EXACT_MATCH',
        users: [existingUser, user],
        confidence: 100
      });
    } else {
      // Check for similar names
      users.forEach(otherUser => {
        if (user.id !== otherUser.id) {
          const similarity = calculateNameSimilarity(user.name, otherUser.name);
          if (similarity > 80) {
            duplicates.push({
              type: 'NAME_SIMILARITY',
              users: [user, otherUser],
              confidence: similarity,
              reason: `Names are ${similarity}% similar`
            });
          }
        }
      });
      
      seen.set(key, user);
    }
  });
  
  return duplicates;
};

const calculateNameSimilarity = (name1, name2) => {
  // Simple Levenshtein distance-based similarity
  const distance = levenshteinDistance(name1.toLowerCase(), name2.toLowerCase());
  const maxLength = Math.max(name1.length, name2.length);
  return ((maxLength - distance) / maxLength) * 100;
};

const levenshteinDistance = (a, b) => {
  const matrix = [];
  
  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }
  
  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }
  
  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  
  return matrix[b.length][a.length];
};

export const detectAnomalies = (data, threshold = 3) => {
  const anomalies = [];
  
  // Calculate mean and standard deviation
  const mean = data.reduce((a, b) => a + b, 0) / data.length;
  const variance = data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / data.length;
  const stdDev = Math.sqrt(variance);
  
  // Detect outliers
  data.forEach((value, index) => {
    const zScore = Math.abs((value - mean) / stdDev);
    
    if (zScore > threshold) {
      anomalies.push({
        index,
        value,
        zScore,
        mean,
        stdDev,
        threshold
      });
    }
  });
  
  return anomalies;
};