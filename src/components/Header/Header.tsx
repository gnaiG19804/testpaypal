import React from 'react';
import { Logo } from '../Logo/Logo';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu';
import { Button } from '../Button/Button';

interface NavItem {
  label: string;
  items: { label: string; href: string }[];
}

interface HeaderProps {
  navItems?: NavItem[];
  onLogin?: () => void;
  onRegister?: () => void;
}

const defaultNavItems: NavItem[] = [
  { label: 'Cá nhân', items: [{ label: 'Gửi tiền', href: '/send' }] },
  { label: 'Doanh nghiệp nhỏ', items: [{ label: 'Thanh toán', href: '/payments' }] },
  { label: 'Doanh nghiệp lớn', items: [{ label: 'Enterprise', href: '/enterprise' }] },
  { label: 'Đối tác', items: [{ label: 'Partner', href: '/partner' }] },
];

export const Header: React.FC<HeaderProps> = ({
  navItems = defaultNavItems,
  onLogin,
  onRegister
}) => {
  return (
    <header className="header">
      <div className="header-left">
        <Logo />
      </div>

      <nav className="header-nav">
        {navItems.map((item, index) => (
          <DropdownMenu key={index} label={item.label} items={item.items} />
        ))}
      </nav>

      <div className="header-right">
        <a href="/help" className="help-link">Trợ giúp</a>
        <Button variant="outlined" onClick={onLogin}>
          Đăng nhập
        </Button>
        <Button variant="filled" onClick={onRegister}>
          Đăng ký
        </Button>
      </div>
    </header>
  );
};

export default Header;
