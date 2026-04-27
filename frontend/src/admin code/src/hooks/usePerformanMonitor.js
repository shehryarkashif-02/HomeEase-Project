import { useState, useEffect } from 'react';

const usePerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({});
  const [services, setServices] = useState([]);

  useEffect(() => {
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchMetrics = async () => {
    // Fetch performance metrics
  };

  const restartService = async (serviceName) => {
    // API call
  };

  return {
    metrics,
    services,
    restartService
  };
};
export default usePerformanceMonitor;