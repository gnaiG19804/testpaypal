import React from 'react';

interface SelectOption {
  value: string;
  label: string;
}

interface Settings {
  language: string;
  timezone: string;
  country: string;
}

interface SettingsFormProps {
  settings: Settings;
  onUpdate: (key: keyof Settings, value: string) => void;
  languageOptions?: SelectOption[];
  timezoneOptions?: SelectOption[];
  countryOptions?: SelectOption[];
}

export const SettingsForm: React.FC<SettingsFormProps> = ({
  settings,
  onUpdate,
  languageOptions = [{ value: 'vi', label: 'Tiếng Việt' }, { value: 'en', label: 'English' }],
  timezoneOptions = [{ value: 'GMT+7', label: '(GMT+07:00) Ho Chi Minh' }],
  countryOptions = [{ value: 'VN', label: 'Việt Nam' }]
}) => {
  return (
    <form className="settings-form">
      <h3 className="form-title">Tùy chọn tài khoản</h3>

      <div className="form-group">
        <label>Ngôn ngữ</label>
        <select
          value={settings.language}
          onChange={(e) => onUpdate('language', e.target.value)}
        >
          {languageOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Múi giờ</label>
        <select
          value={settings.timezone}
          onChange={(e) => onUpdate('timezone', e.target.value)}
        >
          {timezoneOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label>Quốc tịch</label>
        <select
          value={settings.country}
          onChange={(e) => onUpdate('country', e.target.value)}
        >
          {countryOptions.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
    </form>
  );
};
