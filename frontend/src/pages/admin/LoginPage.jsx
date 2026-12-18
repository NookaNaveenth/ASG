import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Lock, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { extractErrorMessage } from '../../api/client';

export default function LoginPage() {
  const { isAuthenticated, login, signup } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }
    if (isSignUp && password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      if (isSignUp) {
        await signup(username.trim(), password);
      } else {
        await login(username.trim(), password);
      }
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(extractErrorMessage(err, 'Invalid username or password'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="asg-login-page flex min-h-screen w-full items-center justify-center bg-[#F3F4F6] px-4 py-8 text-gray-900"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at top, rgba(197, 160, 40, 0.14), transparent 55%)',
      }}
    >
      <div className="relative z-10 w-full max-w-[420px] py-8">
        <header className="mb-10 text-center">
          <h1 className="font-display text-3xl font-bold tracking-[0.12em] text-gray-900">
            ARNOLD STRONG GYM
          </h1>
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#D4AF37]">
            4 Years of Excellence
          </p>
        </header>

        <section>
          <h2 className="mb-6 text-center text-lg font-semibold text-gray-100">
            {isSignUp ? 'Create Admin Account' : 'Admin Sign In'}
          </h2>
          {error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-gray-300 bg-gray-100 px-4 py-3 text-sm text-gray-800">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7B16]" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  autoComplete="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter admin username"
                  className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#C5A028] focus:ring-2 focus:ring-[#D4AF37]/20 focus:outline-none transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-600 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-gray-300 bg-white pl-10 pr-11 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#C5A028] focus:ring-2 focus:ring-[#D4AF37]/20 focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-[#9E7B16] transition"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {isSignUp && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-600">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-400 transition focus:border-[#C5A028] focus:outline-none focus:ring-2 focus:ring-[#D4AF37]/20"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#B58F22] py-3 text-sm font-bold uppercase tracking-wider text-white shadow-sm transition hover:brightness-105 disabled:opacity-50"
            >
              {loading
                ? (isSignUp ? 'Creating Account...' : 'Signing In...')
                : (isSignUp ? 'Sign Up' : 'Sign In')}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            {isSignUp ? 'Already have an account?' : 'Need an admin account?'}{' '}
            <button
              type="button"
              onClick={() => {
                setIsSignUp((current) => !current);
                setError('');
              }}
              className="font-semibold text-[#D4AF37] transition hover:text-[#F0D77E]"
            >
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </section>
      </div>
    </div>
  );
}
