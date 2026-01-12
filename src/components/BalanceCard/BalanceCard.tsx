import React from 'react';
import { Button } from '../Button/Button';

interface BalanceCardProps {
  balance: number;
  currency?: string;
  label?: string;
  onTransfer?: () => void;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({
  balance,
  currency = 'US$',
  label = 'Khả dụng',
  onTransfer
}) => {
  return (
    <div className="balance-card">
      <h3 className="balance-title">Số dư PayPal</h3>
      <div className="balance-amount">
        <span className="balance-value">
          {balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>
        <span className="balance-currency">{currency}</span>
      </div>
      <span className="balance-label">{label}</span>
      <Button variant="primary" onClick={onTransfer}>
        Chuyển tiền
      </Button>
    </div>
  );
};
