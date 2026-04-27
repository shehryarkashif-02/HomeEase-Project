import { useState, useEffect, useCallback } from 'react';

const useWebSocket = (url, onMessage) => {
  const [ws, setWs] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);
  const maxReconnectAttempts = 5;

  const connect = useCallback(() => {
    const socket = new WebSocket(url);
    
    socket.onopen = () => {
      console.log('WebSocket connected');
      setIsConnected(true);
      setReconnectAttempts(0);
    };
    
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };
    
    socket.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
    
    socket.onclose = () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
      
      // Attempt reconnection
      if (reconnectAttempts < maxReconnectAttempts) {
        setTimeout(() => {
          setReconnectAttempts(prev => prev + 1);
          connect();
        }, 3000 * Math.pow(2, reconnectAttempts)); // Exponential backoff
      }
    };
    
    setWs(socket);
    
    return socket;
  }, [url, onMessage, reconnectAttempts]);

  useEffect(() => {
    const socket = connect();
    
    return () => {
      if (socket) {
        socket.close();
      }
    };
  }, [connect]);

  const send = useCallback((data) => {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(data));
      return true;
    }
    return false;
  }, [ws]);

  const disconnect = useCallback(() => {
    if (ws) {
      ws.close();
    }
  }, [ws]);

  return {
    ws,
    isConnected,
    send,
    disconnect,
    reconnectAttempts
  };
};

export default useWebSocket;