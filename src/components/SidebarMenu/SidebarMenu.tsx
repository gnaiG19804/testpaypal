import React from 'react';

interface MenuItem {
  id: string;
  label: string;
  href?: string;
}

interface SidebarMenuProps {
  items?: MenuItem[];
  activeItem?: string;
  onItemClick?: (id: string) => void;
}

const defaultItems: MenuItem[] = [
  { id: 'home', label: 'Home', href: '/help' },
  { id: 'payments', label: 'Payments and Transfers', href: '/help/payments' },
  { id: 'disputes', label: 'Disputes and Limitations', href: '/help/disputes' },
  { id: 'account', label: 'My Account', href: '/help/account' },
  { id: 'wallet', label: 'My Wallet', href: '/help/wallet' },
  { id: 'security', label: 'Login & Security', href: '/help/security' },
  { id: 'seller', label: 'Seller Tools', href: '/help/seller' },
];

export const SidebarMenu: React.FC<SidebarMenuProps> = ({
  items = defaultItems,
  activeItem = 'home',
  onItemClick
}) => {
  return (
    <nav className="sidebar-menu">
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            className={activeItem === item.id ? 'active' : ''}
            onClick={() => onItemClick?.(item.id)}
          >
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
