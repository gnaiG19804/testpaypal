import React from 'react';

interface QuickAction {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

interface QuickActionsProps {
  actions?: QuickAction[];
}

const defaultActions: QuickAction[] = [
  { icon: '↩️', label: 'Gửi lại' },
  { icon: '🔍', label: 'Tìm kiếm' },
];

export const QuickActions: React.FC<QuickActionsProps> = ({
  actions = defaultActions
}) => {
  return (
    <aside className="sidebar-widget quick-actions">
      {actions.map((action, index) => (
        <div key={index} className="widget-item" onClick={action.onClick}>
          <span className="widget-icon">{action.icon}</span>
          <span className="widget-label">{action.label}</span>
          <button className="widget-more">⋮</button>
        </div>
      ))}
    </aside>
  );
};
