import React from 'react';

interface Question {
  id: string;
  question: string;
  link: string;
}

interface FAQListProps {
  title: string;
  questions: Question[];
}

export const FAQList: React.FC<FAQListProps> = ({ title, questions }) => {
  return (
    <section className="faq-section">
      <h2 className="faq-title">{title}</h2>
      <ul className="faq-list">
        {questions.map((q) => (
          <li key={q.id} className="faq-item">
            <a href={q.link}>{q.question}</a>
          </li>
        ))}
      </ul>
    </section>
  );
};
