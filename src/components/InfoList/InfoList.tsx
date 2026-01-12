import React from 'react';
import { Button } from '../Button/Button';

interface InfoItem {
  id: string;
  value: string;
  isPrimary?: boolean;
  isVerified?: boolean;
}

interface InfoListProps {
  title: string;
  items: InfoItem[];
  onAdd?: () => void;
  onEdit?: (id: string) => void;
}

export const InfoList: React.FC<InfoListProps> = ({
  title,
  items,
  onAdd,
  onEdit
}) => {
  return (
    <section className="info-list">
      <h3 className="section-title">{title}</h3>

      {items.map((item) => (
        <div key={item.id} className="info-item">
          {item.isPrimary && <span className="badge primary">Chính</span>}
          <span className="info-value">{item.value}</span>
          <Button variant="text" onClick={() => onEdit?.(item.id)}>
            Sửa
          </Button>
        </div>
      ))}

      <Button variant="text" onClick={onAdd}>
        + Thêm
      </Button>
    </section>
  );
};
