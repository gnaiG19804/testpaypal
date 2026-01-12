import React from 'react';
import { Button } from '../Button/Button';

interface Address {
  id: string;
  street: string;
  city: string;
  state?: string;
  country: string;
  postalCode: string;
  isPrimary?: boolean;
}

interface AddressListProps {
  addresses: Address[];
  onAdd?: () => void;
  onEdit?: (id: string) => void;
}

export const AddressList: React.FC<AddressListProps> = ({
  addresses,
  onAdd,
  onEdit
}) => {
  return (
    <section className="address-list">
      <h3 className="section-title">Các địa chỉ</h3>

      {addresses.map((addr) => (
        <div key={addr.id} className="address-item">
          {addr.isPrimary && <span className="badge primary">Chính</span>}
          <div className="address-details">
            <p>{addr.street}</p>
            <p>{addr.city}{addr.state ? `, ${addr.state}` : ''}</p>
            <p>{addr.country} {addr.postalCode}</p>
          </div>
          <Button variant="text" onClick={() => onEdit?.(addr.id)}>
            Chỉnh sửa
          </Button>
        </div>
      ))}

      <Button variant="text" onClick={onAdd}>
        + Thêm
      </Button>
    </section>
  );
};
