// Location utilities and calculations

// Calculate distance between two coordinates using Haversine formula
export const calculateDistance = (lat1, lon1, lat2, lon2, unit = 'km') => {
  const R = unit === 'km' ? 6371 : 3958.8; // Earth's radius in km or miles
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

// Calculate bearing between two points
export const calculateBearing = (lat1, lon1, lat2, lon2) => {
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const Δλ = (lon2 - lon1) * Math.PI / 180;

  const y = Math.sin(Δλ) * Math.cos(φ2);
  const x = Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(Δλ);
  const θ = Math.atan2(y, x);
  
  return (θ * 180 / Math.PI + 360) % 360;
};

// Calculate midpoint between two coordinates
export const calculateMidpoint = (lat1, lon1, lat2, lon2) => {
  const φ1 = lat1 * Math.PI / 180;
  const φ2 = lat2 * Math.PI / 180;
  const λ1 = lon1 * Math.PI / 180;
  const λ2 = lon2 * Math.PI / 180;

  const Bx = Math.cos(φ2) * Math.cos(λ2 - λ1);
  const By = Math.cos(φ2) * Math.sin(λ2 - λ1);

  const φ3 = Math.atan2(
    Math.sin(φ1) + Math.sin(φ2),
    Math.sqrt((Math.cos(φ1) + Bx) * (Math.cos(φ1) + Bx) + By * By)
  );
  const λ3 = λ1 + Math.atan2(By, Math.cos(φ1) + Bx);

  return {
    lat: φ3 * 180 / Math.PI,
    lng: λ3 * 180 / Math.PI
  };
};

// Check if point is within polygon (for geofencing)
export const isPointInPolygon = (point, polygon) => {
  const x = point.lat, y = point.lng;
  let inside = false;
  
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i].lat, yi = polygon[i].lng;
    const xj = polygon[j].lat, yj = polygon[j].lng;
    
    const intersect = ((yi > y) !== (yj > y)) &&
      (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
    
    if (intersect) inside = !inside;
  }
  
  return inside;
};

// Check if point is within circle (for circular geofence)
export const isPointInCircle = (point, center, radius) => {
  const distance = calculateDistance(point.lat, point.lng, center.lat, center.lng, 'km');
  return distance <= radius;
};

// Calculate area of polygon
export const calculatePolygonArea = (polygon) => {
  let area = 0;
  const n = polygon.length;
  
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    area += polygon[i].lng * polygon[j].lat;
    area -= polygon[j].lng * polygon[i].lat;
  }
  
  area = Math.abs(area) / 2;
  return area * 111.32 * 111.32; // Convert to km² (approx)
};

// Smooth location coordinates (Kalman filter for reducing noise)
export const smoothCoordinates = (coordinates, R = 4, Q = 0.1) => {
  if (coordinates.length === 0) return [];
  
  let x = coordinates[0].lat;
  let y = coordinates[0].lng;
  let p = 1;
  let k;
  
  const smoothed = [{ lat: x, lng: y, timestamp: coordinates[0].timestamp }];
  
  for (let i = 1; i < coordinates.length; i++) {
    // Prediction
    p = p + Q;
    
    // Kalman gain
    k = p / (p + R);
    
    // Update
    x = x + k * (coordinates[i].lat - x);
    y = y + k * (coordinates[i].lng - y);
    p = (1 - k) * p;
    
    smoothed.push({
      lat: x,
      lng: y,
      timestamp: coordinates[i].timestamp,
      accuracy: p
    });
  }
  
  return smoothed;
};

// Calculate speed from coordinate array
export const calculateSpeedFromPath = (path) => {
  if (path.length < 2) return 0;
  
  let totalDistance = 0;
  let totalTime = 0;
  
  for (let i = 1; i < path.length; i++) {
    const distance = calculateDistance(
      path[i-1].lat, path[i-1].lng,
      path[i].lat, path[i].lng,
      'km'
    );
    const time = (new Date(path[i].timestamp) - new Date(path[i-1].timestamp)) / 3600000; // hours
    
    totalDistance += distance;
    totalTime += time;
  }
  
  return totalTime > 0 ? totalDistance / totalTime : 0; // km/h
};

// Generate heatmap data from coordinates
export const generateHeatmapData = (coordinates, gridSize = 0.01) => {
  const grid = new Map();
  
  coordinates.forEach(coord => {
    const gridX = Math.floor(coord.lat / gridSize) * gridSize;
    const gridY = Math.floor(coord.lng / gridSize) * gridSize;
    const key = `${gridX},${gridY}`;
    
    grid.set(key, (grid.get(key) || 0) + 1);
  });
  
  return Array.from(grid.entries()).map(([key, intensity]) => {
    const [lat, lng] = key.split(',').map(Number);
    return {
      lat: lat + gridSize / 2,
      lng: lng + gridSize / 2,
      intensity: Math.min(intensity / 10, 1) // Normalize to 0-1
    };
  });
};

// Calculate bounding box for coordinates
export const calculateBoundingBox = (coordinates) => {
  if (coordinates.length === 0) return null;
  
  let minLat = coordinates[0].lat;
  let maxLat = coordinates[0].lat;
  let minLng = coordinates[0].lng;
  let maxLng = coordinates[0].lng;
  
  coordinates.forEach(coord => {
    minLat = Math.min(minLat, coord.lat);
    maxLat = Math.max(maxLat, coord.lat);
    minLng = Math.min(minLng, coord.lng);
    maxLng = Math.max(maxLng, coord.lng);
  });
  
  return {
    minLat,
    maxLat,
    minLng,
    maxLng,
    center: {
      lat: (minLat + maxLat) / 2,
      lng: (minLng + maxLng) / 2
    }
  };
};

// Format coordinates for display
export const formatCoordinates = (lat, lng, format = 'decimal') => {
  if (format === 'dms') {
    const latDir = lat >= 0 ? 'N' : 'S';
    const lngDir = lng >= 0 ? 'E' : 'W';
    
    const latAbs = Math.abs(lat);
    const lngAbs = Math.abs(lng);
    
    const latDeg = Math.floor(latAbs);
    const latMin = Math.floor((latAbs - latDeg) * 60);
    const latSec = ((latAbs - latDeg - latMin/60) * 3600).toFixed(1);
    
    const lngDeg = Math.floor(lngAbs);
    const lngMin = Math.floor((lngAbs - lngDeg) * 60);
    const lngSec = ((lngAbs - lngDeg - lngMin/60) * 3600).toFixed(1);
    
    return `${latDeg}°${latMin}'${latSec}"${latDir} ${lngDeg}°${lngMin}'${lngSec}"${lngDir}`;
  }
  
  // Decimal format
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
};

// Get address from coordinates (reverse geocoding mock)
export const reverseGeocode = async (lat, lng) => {
  try {
    // This would typically call a geocoding API
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
    );
    
    if (response.ok) {
      const data = await response.json();
      return {
        address: data.display_name,
        road: data.address?.road || '',
        suburb: data.address?.suburb || '',
        city: data.address?.city || data.address?.town || '',
        state: data.address?.state || '',
        country: data.address?.country || '',
        postcode: data.address?.postcode || ''
      };
    }
  } catch (error) {
    console.error('Reverse geocoding failed:', error);
  }
  
  // Fallback mock address
  return {
    address: `Near coordinates ${lat.toFixed(4)}, ${lng.toFixed(4)}`,
    city: 'Unknown',
    country: 'Unknown'
  };
};

// Calculate ETA between two points at given speed
export const calculateETA = (start, end, speedKmh) => {
  const distance = calculateDistance(start.lat, start.lng, end.lat, end.lng, 'km');
  const timeHours = distance / speedKmh;
  
  if (timeHours < 0.0167) { // Less than 1 minute
    return `${Math.round(timeHours * 3600)} seconds`;
  } else if (timeHours < 1) {
    return `${Math.round(timeHours * 60)} minutes`;
  } else {
    const hours = Math.floor(timeHours);
    const minutes = Math.round((timeHours - hours) * 60);
    return `${hours}h ${minutes}m`;
  }
};