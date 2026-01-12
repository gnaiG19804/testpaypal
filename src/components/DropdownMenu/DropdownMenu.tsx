import React, { useState } from 'react';

interface DropdownItem {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface DropdownMenuProps {
  label: string;
  items: DropdownItem[];
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({ label, items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="dropdown-menu"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className="dropdown-trigger">
        {label}
        <span className="dropdown-arrow">▼</span>
      </button>

      {isOpen && (
        <ul className="dropdown-content">
          {items.map((item, index) => (
            <li key={index}>
              <a href={item.href} onClick={item.onClick}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
