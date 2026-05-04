import React, { useEffect } from 'react';

function Notification({ message, type }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      const notification = document.querySelector('.notification');
      if (notification) {
        notification.style.animation = 'slideOut 0.3s ease-out';
      }
    }, 2700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`notification notification-${type}`}>
      <span className="notification-icon">
        {type === 'success'}
        {type === 'error' }
        {type === 'warning' }
        {type === 'info' }
      </span>
      <span>{message}</span>
    </div>
  );
}

export default Notification;