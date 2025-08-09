"use client";

import { useState } from 'react';
import { SignInForm } from './sign-in-form';


type AuthMode = 'signin' | 'signup' | 'forgot-password';

export const AuthPage: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('signin');

  const renderForm = () => {
    switch (mode) {
      case 'signin':
        return (
          <SignInForm
            onSwitchToSignUp={() => setMode('signup')}
            onSwitchToForgotPassword={() => setMode('forgot-password')}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="flex-1 lg:flex-none lg:w-[600px] flex items-center justify-center p-8">
        <div className="w-full max-w-md">{renderForm()}</div>
      </div>
    </div>
  );
};