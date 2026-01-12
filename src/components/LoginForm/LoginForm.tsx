import React, { useState } from 'react';
import { Logo } from '../Logo/Logo';
import { Input } from '../Input/Input';
import { Button } from '../Button/Button';

interface LoginFormProps {
  onSubmit?: (email: string) => void;
  onForgotEmail?: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  onForgotEmail
}) => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(email);
  };

  return (
    <div className="login-card">
      <Logo size="large" />

      <form onSubmit={handleSubmit}>
        <Input
          type="email"
          placeholder="Email hoặc số điện thoại di động"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <a href="#" className="forgot-link" onClick={onForgotEmail}>
          Bạn quên email?
        </a>

        <Button type="submit" variant="primary" fullWidth>
          Tiếp theo
        </Button>
      </form>
    </div>
  );
};

export default LoginForm;
