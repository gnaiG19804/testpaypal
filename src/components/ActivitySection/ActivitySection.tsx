import React from 'react';

interface Activity {
  id: string;
  type: 'sent' | 'received';
  amount: number;
  description: string;
  date: string;
}

interface ActivitySectionProps {
  activities?: Activity[];
  title?: string;
  emptyMessage?: string;
}

export const ActivitySection: React.FC<ActivitySectionProps> = ({
  activities = [],
  title = 'Hoạt động gần đây',
  emptyMessage = 'Xem thời điểm nhận tiền và gửi tiền. Bạn sẽ thấy hoạt động gần đây của mình trên PayPal ở đây.'
}) => {
  return (
    <section className="activity-section">
      <h3 className="activity-title">{title}</h3>

      {activities.length === 0 ? (
        <p className="activity-empty">{emptyMessage}</p>
      ) : (
        <ul className="activity-list">
          {activities.map((activity) => (
            <li key={activity.id} className={`activity-item ${activity.type}`}>
              <span className="activity-description">{activity.description}</span>
              <span className="activity-amount">
                {activity.type === 'sent' ? '-' : '+'}
                ${activity.amount.toFixed(2)}
              </span>
              <span className="activity-date">{activity.date}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
