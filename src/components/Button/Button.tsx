import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outlined' | 'filled' | 'text';
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  type = 'button',
  fullWidth = false,
  href,
  onClick,
  disabled = false
}) => {
  const className = `btn btn-${variant} ${fullWidth ? 'btn-full-width' : ''}`;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
