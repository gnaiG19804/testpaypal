import React from 'react';

interface Card {
  id: string;
  name: string;
  type: string;
  lastFour: string;
  logo?: string;
}

interface LinkedAccountsProps {
  cards?: Card[];
  onLinkAccount?: () => void;
}

export const LinkedAccounts: React.FC<LinkedAccountsProps> = ({
  cards = [],
  onLinkAccount
}) => {
  return (
    <section className="linked-accounts">
      <h3 className="section-title">Ngân hàng và thẻ</h3>

      <div className="cards-list">
        {cards.map((card) => (
          <div key={card.id} className="card-item">
            {card.logo && <img src={card.logo} alt={card.name} className="card-logo" />}
            <div className="card-info">
              <strong className="card-name">{card.name}</strong>
              <span className="card-number">
                {card.type} ****{card.lastFour}
              </span>
            </div>
            <button className="card-menu">⋮</button>
          </div>
        ))}
      </div>

      <a href="#" className="link-account" onClick={onLinkAccount}>
        Liên kết thẻ hoặc ngân hàng
      </a>
    </section>
  );
};
