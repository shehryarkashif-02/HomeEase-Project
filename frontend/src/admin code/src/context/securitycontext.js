import React, { createContext, useState, useContext } from 'react';

const SecurityContext = createContext();

export const useSecurity = () => useContext(SecurityContext);

export const SecurityProvider = ({ children }) => {
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorEnabled: true,
    ipWhitelist: [],
    sessionTimeout: 30
  });

  const [threats, setThreats] = useState([]);

  const updateSecuritySetting = (key, value) => {
    setSecuritySettings(prev => ({ ...prev, [key]: value }));
  };

  const addThreat = (threat) => {
    setThreats(prev => [threat, ...prev]);
  };

  return (
    <SecurityContext.Provider value={{
      securitySettings,
      threats,
      updateSecuritySetting,
      addThreat
    }}>
      {children}
    </SecurityContext.Provider>
  );
};