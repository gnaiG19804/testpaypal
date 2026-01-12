import React from 'react';

interface DividerProps {
  text?: string;
}

export const Divider: React.FC<DividerProps> = ({ text = 'hoặc' }) => {
  return (
    <div className="divider">
      <hr />
      <span>{text}</span>
      <hr />
    </div>
  );
};
