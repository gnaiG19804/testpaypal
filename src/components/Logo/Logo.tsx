import React from 'react';

interface LogoProps {
  size?: 'small' | 'medium' | 'large';
  variant?: 'light' | 'dark';
}

export const Logo: React.FC<LogoProps> = ({
  size = 'medium',
  variant = 'dark'
}) => {
  return (
    <div className={`logo logo-${size} logo-${variant}`}>
      <span className="logo-text">PayPal</span>
    </div>
  );
};
