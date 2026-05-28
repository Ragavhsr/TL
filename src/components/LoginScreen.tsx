/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Store, UserCheck, Lock, Eye, EyeOff, Menu, CircleAlert } from 'lucide-react';
import { LoginType } from '../types';

interface LoginScreenProps {
  onLoginSuccess: (type: LoginType, id: string) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [activeTab, setActiveTab] = useState<LoginType>(LoginType.RETAIL);
  const [username, setUsername] = useState('9876543210');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleTabChange = (tab: LoginType) => {
    setActiveTab(tab);
    setError(null);
    if (tab === LoginType.RETAIL) {
      setUsername('9876543210');
    } else {
      setUsername('9999999999');
    }
    setPassword('password');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Both credentials are required to sync this terminal.');
      return;
    }

    if (activeTab === LoginType.RETAIL) {
      // Allow Ramesh Kumar's preseeded account, or any other numeric agent id
      onLoginSuccess(LoginType.RETAIL, username);
    } else {
      // TL Leader login
      onLoginSuccess(LoginType.TL, username);
    }
  };

  const handleForgotPassword = () => {
    alert("Branding Access Recovery: In offline sandbox mode, please use standard prefilled credentials (Username: '9994253240' / Password: 'password') to access the portal.");
  };

  return (
    <div id="login_container" className="min-h-screen font-sans flex items-center justify-center p-4 bg-gradient-to-br from-[#1e0508] via-[#850a17] to-[#121622] relative overflow-hidden">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#e61e38]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-slate-900/40 blur-[100px] pointer-events-none" />

      {/* Main Login Card */}
      <div id="login_card" className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-6 md:p-8 w-full max-w-md border border-white/20 transition-all duration-300">
        
        {/* Header Section */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-3">
            {/* Red R Icon Box */}
            <div className="w-12 h-12 bg-[#e61e38] rounded-2xl flex items-center justify-center text-white font-extrabold text-2xl shadow-lg shadow-red-500/20">
              R
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">
                  TL ID Portal
                </h1>
                <span className="bg-rose-100 text-[#e61e38] font-bold text-[9px] px-2 py-0.5 rounded-full tracking-wider">
                  PARTNER CORE
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                Retailer Hub
              </p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-50 transition">
            <Menu size={20} />
          </button>
        </div>

        {/* Tab Switcher */}
        <div id="tab_switcher" className="grid grid-cols-2 bg-slate-100/80 p-1 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => handleTabChange(LoginType.RETAIL)}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 ${
              activeTab === LoginType.RETAIL
                ? 'bg-white text-[#e61e38] shadow-sm font-extrabold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Store size={14} className={activeTab === LoginType.RETAIL ? 'text-[#e61e38]' : 'text-slate-400'} />
            Retailer Login
          </button>
          
          <button
            type="button"
            onClick={() => handleTabChange(LoginType.TL)}
            className={`flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 ${
              activeTab === LoginType.TL
                ? 'bg-white text-[#e61e38] shadow-sm font-extrabold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <UserCheck size={14} className={activeTab === LoginType.TL ? 'text-[#e61e38]' : 'text-slate-400'} />
            TL Login
          </button>
        </div>

        {/* Informational Banner */}
        {activeTab === LoginType.RETAIL ? (
          <div id="retail_banner" className="bg-red-50/70 border border-red-100/80 rounded-2xl p-3 flex items-center gap-3 mb-6 transition-all duration-300">
            <div className="w-10 h-10 rounded-xl bg-[#e61e38] flex items-center justify-center shrink-0">
              <Store size={18} className="text-white" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-[#b91c1c]">
                Standard Retail Partner Area
              </h2>
              <p className="text-[10px] text-slate-500 font-medium">
                For authorised shop owners & connection agents
              </p>
            </div>
          </div>
        ) : (
          <div id="tl_banner" className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex items-center gap-3 mb-6 transition-all duration-300 text-white">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shrink-0">
              <UserCheck size={18} className="text-slate-950" />
            </div>
            <div>
              <h2 className="text-xs font-bold text-amber-400">
                Supervisor Command Deck
              </h2>
              <p className="text-[10px] text-slate-400 font-medium">
                For Circle Officers, TLs & Field Managers
              </p>
            </div>
          </div>
        )}

        {/* Error notification */}
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-200 text-xs font-medium p-3 rounded-xl mb-4 flex items-center gap-2">
            <CircleAlert size={14} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Sign In Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* USERNAME INPUT */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[10px] tracking-wider font-extrabold text-slate-700 uppercase">
                Mobile Number
              </label>
            </div>
            
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Store size={16} />
              </span>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={activeTab === LoginType.RETAIL ? 'e.g. 9876543210' : 'e.g. 9999999999'}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 text-slate-900 placeholder-slate-400 font-bold text-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e61e38]/20 focus:border-[#e61e38]"
              />
            </div>
          </div>

          {/* PASSWORD INPUT */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[10px] tracking-wider font-extrabold text-slate-700 uppercase">
                Password
              </label>
            </div>
            
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-slate-400">
                <Lock size={16} />
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 bg-slate-50 text-slate-900 placeholder-slate-400 text-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e61e38]/20 focus:border-[#e61e38]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 focus:outline-none"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {/* Remembers and forgot password */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 cursor-pointer font-semibold text-slate-600 select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-[#e61e38] focus:ring-[#e61e38] accent-[#e61e38]"
              />
              Remember account
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-[#e61e38] font-bold hover:underline"
            >
              Forgot Password?
            </button>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#e61e38] hover:bg-[#c90f26] text-white py-3.5 rounded-2xl text-xs font-extrabold tracking-wider transition-all shadow-md active:scale-[98%] mt-2"
          >
            Login
          </button>
        </form>

        {/* Footer info inside the card matching screenshot */}
        <div className="border-t border-slate-100 mt-6 pt-4 flex justify-between items-center text-[10px] uppercase font-bold text-slate-400">
          <span>© 2026 TL ID PORTAL</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
          <span>REGION: SOUTH CIRCLE</span>
        </div>

      </div>
    </div>
  );
}
