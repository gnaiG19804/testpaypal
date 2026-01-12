import React from 'react';

interface FooterHelpLinkProps {
  questionText?: string;
  linkText?: string;
  linkHref?: string;
}

export const FooterHelpLink: React.FC<FooterHelpLinkProps> = ({
  questionText = 'Bạn có câu hỏi?',
  linkText = 'Nhấp vào đây để truy cập Trung tâm trợ giúp',
  linkHref = '/help'
}) => {
  return (
    <div className="footer-help-link">
      <span>{questionText}</span>
      <a href={linkHref}>{linkText}</a>
    </div>
  );
};
