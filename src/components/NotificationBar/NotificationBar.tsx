import React from 'react';

interface NotificationBarProps {
  message: string;
  switchText?: string;
  onSwitch?: () => void;
  onDismiss?: () => void;
}

export const NotificationBar: React.FC<NotificationBarProps> = ({
  message,
  switchText = 'Switch',
  onSwitch,
  onDismiss
}) => {
  return (
    <div className="notification-bar">
      <span className="notification-message">{message}</span>
      <button className="switch-btn" onClick={onSwitch}>
        {switchText} →
      </button>
      <button className="dismiss-btn" onClick={onDismiss}>
        ×
      </button>
    </div>
  );
};
