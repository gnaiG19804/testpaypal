import React from 'react';

interface AlertBannerProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  variant?: 'info' | 'warning' | 'success' | 'error';
  onAction?: () => void;
  actionText?: string;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  icon = 'ℹ️',
  title,
  description,
  variant = 'info',
  onAction,
  actionText
}) => {
  return (
    <div className={`alert-banner ${variant}`}>
      <span className="alert-icon">{icon}</span>
      <div className="alert-content">
        <strong className="alert-title">{title}</strong>
        <p className="alert-description">{description}</p>
      </div>
      {actionText && (
        <button className="alert-action" onClick={onAction}>
          {actionText}
        </button>
      )}
    </div>
  );
};
