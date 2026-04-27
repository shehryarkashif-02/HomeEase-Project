import React from 'react';
import { useNavigate } from 'react-router-dom';

const StatsCard = ({ icon, title, value, trend, trendValue, color, link }) => {
  const navigate = useNavigate();

  return (
    <div 
      className={`stat-card ${color}`} 
      onClick={() => navigate(link)}
      style={{ cursor: 'pointer' }}
    >
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p className="stat-number">{value}</p>
        <span className={`stat-trend ${trend}`}>
          {trend === 'positive' ? '↑' : trend === 'negative' ? '↓' : '→'} {trendValue}%
        </span>
      </div>
    </div>
  );
};

export default StatsCard;