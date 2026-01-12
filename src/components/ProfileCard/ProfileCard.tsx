import React from 'react';
import { Button } from '../Button/Button';

interface User {
  name: string;
  avatar?: string;
  paypalMeLink?: string;
}

interface ProfileCardProps {
  user: User;
  onEdit?: () => void;
  onManage?: () => void;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  user,
  onEdit,
  onManage
}) => {
  return (
    <div className="profile-card">
      <div className="avatar">
        {user.avatar ? (
          <img src={user.avatar} alt={user.name} />
        ) : (
          <span className="avatar-placeholder">👤</span>
        )}
      </div>

      <h2 className="profile-name">{user.name}</h2>

      {user.paypalMeLink && (
        <a href={user.paypalMeLink} className="paypal-me-link">
          {user.paypalMeLink}
        </a>
      )}

      <div className="profile-actions">
        <Button variant="text" onClick={onEdit}>Chỉnh sửa</Button>
        <Button variant="text" onClick={onManage}>Quản lý</Button>
      </div>
    </div>
  );
};
