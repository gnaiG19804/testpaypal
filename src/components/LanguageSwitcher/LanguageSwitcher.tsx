import React from 'react';

interface LanguageSwitcherProps {
  currentLang?: 'vi' | 'en';
  onSwitch?: (lang: 'vi' | 'en') => void;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLang = 'vi',
  onSwitch
}) => {
  return (
    <div className="language-switcher">
      <button
        className={currentLang === 'vi' ? 'active' : ''}
        onClick={() => onSwitch?.('vi')}
      >
        Tiếng Việt
      </button>
      <button
        className={currentLang === 'en' ? 'active' : ''}
        onClick={() => onSwitch?.('en')}
      >
        English
      </button>
    </div>
  );
};
