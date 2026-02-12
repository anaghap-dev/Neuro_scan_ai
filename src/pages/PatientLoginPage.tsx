import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Lock, Brain, Activity, Mic, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function PatientLoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login(formData.email, formData.password, 'patient');
      navigate('/patient-dashboard');
    } catch (err) {
      setError('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Panel — Info */}
      <div className="hidden lg:flex lg:w-5/12 bg-gradient-to-b from-cyan-600 to-cyan-800 text-white p-12 flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">NeuroScan</h2>
          <p className="text-cyan-200 text-sm">Patient Health Portal</p>
        </div>
        <div className="space-y-8">
          <div className="flex items-start space-x-4">
            <Brain className="h-6 w-6 text-cyan-300 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Track Cognitive Health</h3>
              <p className="text-cyan-200 text-sm">Monitor memory, attention, and mental processing over time</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <Activity className="h-6 w-6 text-cyan-300 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Motor Screening</h3>
              <p className="text-cyan-200 text-sm">Detect tremors and coordination changes early</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <Mic className="h-6 w-6 text-cyan-300 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Voice Analysis</h3>
              <p className="text-cyan-200 text-sm">AI-powered speech pattern evaluation</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <ShieldCheck className="h-6 w-6 text-cyan-300 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Private & Secure</h3>
              <p className="text-cyan-200 text-sm">End-to-end encryption keeps your data safe</p>
            </div>
          </div>
        </div>
        <p className="text-cyan-300 text-xs">NeuroScan AI Diagnostics</p>
      </div>

      {/* Right Panel — Form */}
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Welcome back</h2>
            <p className="mt-2 text-slate-500">
              Sign in to view your screening results and health trends
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-rose-50 border border-rose-200 text-rose-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-slate-400 hover:text-slate-600" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center py-3 px-4 rounded-lg text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          <div className="mt-5 p-3 bg-slate-100 rounded-lg">
            <p className="text-xs text-slate-400 text-center">
              Preview mode — enter any credentials to explore
            </p>
          </div>

          <div className="mt-6 space-y-2 text-center text-sm text-slate-500">
            <p>
              Are you a clinician?{' '}
              <Link to="/doctor-login" className="font-medium text-indigo-600 hover:text-indigo-700">
                Clinician Sign In
              </Link>
            </p>
            <p>
              New here?{' '}
              <Link to="/register" className="font-medium text-cyan-600 hover:text-cyan-700">
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
