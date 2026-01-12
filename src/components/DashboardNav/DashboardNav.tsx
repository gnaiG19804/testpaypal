import React from 'react';
import { Logo } from '../Logo/Logo';

interface Tab {
  label: string;
  href: string;
}

interface DashboardNavProps {
  activeTab?: string;
  tabs?: Tab[];
  onTabChange?: (tab: string) => void;
  onLogout?: () => void;
}

const defaultTabs: Tab[] = [
  { label: 'Trang chủ', href: '/dashboard' },
  { label: 'Gửi và Yêu cầu', href: '/send' },
  { label: 'Ví', href: '/wallet' },
  { label: 'Hoạt động', href: '/activity' },
  { label: 'Trợ giúp', href: '/help' },
];

export const DashboardNav: React.FC<DashboardNavProps> = ({
  activeTab = 'Trang chủ',
  tabs = defaultTabs,
  onTabChange,
  onLogout
}) => {
  return (
    <nav className="dashboard-nav">
      <Logo />

      <ul className="nav-tabs">
        {tabs.map((tab) => (
          <li
            key={tab.label}
            className={activeTab === tab.label ? 'active' : ''}
            onClick={() => onTabChange?.(tab.label)}
          >
            <a href={tab.href}>{tab.label}</a>
          </li>
        ))}
      </ul>

      <div className="user-menu">
        <button className="notification-btn">🔔</button>
        <button className="user-btn" onClick={onLogout}>
          Đăng xuất
        </button>
      </div>
    </nav>
  );
};
