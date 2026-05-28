/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings, Sun, Moon, Volume2, VolumeX, Bell, BellOff, 
  MessageSquareCode, Radio, FileCheck2, Hourglass, HelpCircle,
  Smartphone, RotateCcw, AlertCircle, ShieldAlert, BadgeInfo
} from 'lucide-react';
import { UserPreferences } from '../types';

interface SettingsPanelProps {
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onResetPreferences: () => void;
}

export default function SettingsPanel({
  preferences,
  onUpdatePreferences,
  onResetPreferences
}: SettingsPanelProps) {
  const [notificationStatus, setNotificationStatus] = useState<string | null>(null);

  const toggleTheme = (theme: 'light' | 'dark') => {
    onUpdatePreferences({ ...preferences, theme });
  };

  const handleToggle = (key: keyof Omit<UserPreferences, 'theme' | 'terminalTimeout'>) => {
    onUpdatePreferences({
      ...preferences,
      [key]: !preferences[key]
    });

    // Play a tiny feedback beep if sound is active or being turned on
    if (key === 'enableSoundAlerts' ? !preferences.enableSoundAlerts : preferences.enableSoundAlerts) {
      playBeep(880, 0.08);
    }
  };

  const handleTimeoutChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onUpdatePreferences({
      ...preferences,
      terminalTimeout: Number(e.target.value)
    });
  };

  // Web Audio API Synthesizer beep
  const playBeep = (frequency: number, duration: number) => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {
      // Audio context might be blocked or unsupported
    }
  };

  const requestBrowserNotificationPermission = async () => {
    if (!('Notification' in window)) {
      setNotificationStatus('System notifications are not supported in this browser environment.');
      return;
    }

    try {
      setNotificationStatus('Requesting authorization...');
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        setNotificationStatus('Operational permission granted successfully.');
        onUpdatePreferences({ ...preferences, enableBrowserNotifications: true });
        new Notification('TL ID Portal', {
          body: 'System notifications are now configured for connection telemetry.',
          icon: '/favicon.ico'
        });
      } else {
        setNotificationStatus('Operational permission was declined.');
        onUpdatePreferences({ ...preferences, enableBrowserNotifications: false });
      }
    } catch (err) {
      setNotificationStatus('Could not establish notification channel permissions.');
    }

    setTimeout(() => setNotificationStatus(null), 4000);
  };

  const testAudioTone = () => {
    playBeep(523.25, 0.15); // C5 Tone
    setTimeout(() => playBeep(659.25, 0.15), 150); // E5 Tone
    setTimeout(() => playBeep(783.99, 0.25), 300); // G5 Tone
  };

  const isDark = preferences.theme === 'dark';

  return (
    <div id="settings_panel_view" className="animate-fade-in space-y-6">
      
      {/* Settings Welcome Header Banner */}
      <div className={`p-6 rounded-3xl border transition-colors duration-300 ${
        isDark 
          ? 'bg-slate-950/40 border-slate-850' 
          : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
              isDark ? 'bg-amber-500/10 text-amber-400' : 'bg-red-50 text-[#e61e38]'
            }`}>
              <Settings size={22} className={isDark ? '' : 'animate-spin-slow'} />
            </div>
            <div>
              <h2 className={`text-base font-extrabold uppercase tracking-wider ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Portal Preference Control deck
              </h2>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Configure custom interface parameters, notification routes, sound feedback, and territorial mapping variables.
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onResetPreferences();
              playBeep(440, 0.2);
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
              isDark 
                ? 'bg-slate-850 hover:bg-[#e61e38] text-slate-300 hover:text-white' 
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <RotateCcw size={14} />
            Reset to Default
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: INTERFACE & VISUAL PREFERENCES */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* THEME SELECTOR CONTAINER */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 ${
            isDark ? 'bg-slate-950/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <h3 className={`text-xs font-extrabold uppercase tracking-widest gap-2 flex items-center mb-3 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              {isDark ? <Moon size={14} className="text-indigo-400" /> : <Sun size={14} className="text-[#e61e38]" />}
              1. Visual Theme Profile
            </h3>
            <p className={`text-xs mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Customize the visual palette for your active Terminal node. Choose between the premium eye-save dark mode or high-contrast crisp light mode.
            </p>

            <div className="grid grid-cols-2 gap-4">
              
              {/* DARK MODE CARD */}
              <div 
                onClick={() => { toggleTheme('dark'); playBeep(220, 0.1); }}
                className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between h-28 relative overflow-hidden group ${
                  isDark 
                    ? 'border-indigo-500 bg-slate-950 text-white ring-1 ring-indigo-500/30' 
                    : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300'
                }`}
              >
                <div className="absolute right-[-10px] bottom-[-10px] w-20 h-20 bg-indigo-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />
                <div className="flex justify-between items-center w-full">
                  <span className="text-xs font-extrabold tracking-wide uppercase">Slate Obsidian</span>
                  <Moon size={16} className={isDark ? 'text-indigo-400' : 'text-slate-400'} />
                </div>
                <div>
                  <span className="text-[10px] font-bold block opacity-70">Dark mode active</span>
                  <span className="text-[9px] block opacity-50 mt-0.5">Optimized for night supervision & outdoor mapping</span>
                </div>
              </div>

              {/* LIGHT MODE CARD */}
              <div 
                onClick={() => { toggleTheme('light'); playBeep(587.33, 0.15); }}
                className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between h-28 relative overflow-hidden group ${
                  !isDark 
                    ? 'border-[#e61e38] bg-white text-slate-900 ring-1 ring-[#e61e38]/30 shadow-md' 
                    : 'border-slate-850 bg-slate-950 text-slate-400 hover:border-slate-800'
                }`}
              >
                <div className="absolute right-[-10px] bottom-[-10px] w-20 h-20 bg-[#e61e38]/5 rounded-full blur-xl pointer-events-none group-hover:bg-[#e61e38]/10 transition-colors" />
                <div className="flex justify-between items-center w-full">
                  <span className="text-xs font-extrabold tracking-wide uppercase">Circle Crimson</span>
                  <Sun size={16} className={!isDark ? 'text-[#e61e38]' : 'text-slate-400'} />
                </div>
                <div>
                  <span className="text-[10px] font-bold block text-slate-800">Light mode active</span>
                  <span className="text-[9px] block text-slate-500 mt-0.5">Perfect for high-glare indoor setups & receipts printing</span>
                </div>
              </div>

            </div>
          </div>

          {/* TELEMETRY & ALERTS SETTINGS */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 ${
            isDark ? 'bg-slate-950/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <h3 className={`text-xs font-extrabold uppercase tracking-widest gap-2 flex items-center mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              <Bell size={14} className="text-[#e61e38]" />
              2. Notification & Signal Feed Controls
            </h3>

            {notificationStatus && (
              <div className={`text-xs font-semibold p-3.5 rounded-xl mb-4 flex items-center gap-2 ${
                isDark ? 'bg-slate-950 text-slate-300 border border-slate-800' : 'bg-slate-100 text-slate-800'
              }`}>
                <BadgeInfo size={15} className="text-[#e61e38]" />
                <span>{notificationStatus}</span>
              </div>
            )}

            <div className="space-y-4">
              
              {/* SOUND ALERTS */}
              <div className="flex justify-between items-center gap-4 py-2 border-b border-dashed border-slate-800/10 dark:border-slate-800/50">
                <div className="flex gap-3 items-start">
                  <div className={`p-2 rounded-xl mt-0.5 ${
                    isDark ? 'bg-slate-900 text-slate-300' : 'bg-slate-55 shadow-inner'
                  }`}>
                    {preferences.enableSoundAlerts ? <Volume2 size={16} className="text-emerald-500 animate-pulse" /> : <VolumeX size={16} className="text-slate-400" />}
                  </div>
                  <div>
                    <label className={`text-xs font-extrabold uppercase block select-none ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Audible Connection Beeps</label>
                    <span className="text-[10px] text-slate-500 block">Play physical acoustic chime triggers on activation, topup, or errors</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {preferences.enableSoundAlerts && (
                    <button
                      onClick={testAudioTone}
                      className={`text-[9px] font-extrabold uppercase underline tracking-wider mr-2 ${
                        isDark ? 'text-amber-400 hover:text-amber-300' : 'text-[#e61e38] hover:text-[#b91c1c]'
                      }`}
                    >
                      Test Beep
                    </button>
                  )}
                  <button
                    onClick={() => handleToggle('enableSoundAlerts')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      preferences.enableSoundAlerts ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        preferences.enableSoundAlerts ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* BROWSER DESKTOP NOTIFICATIONS */}
              <div className="flex justify-between items-center gap-4 py-2 border-b border-dashed border-slate-800/10 dark:border-slate-800/50">
                <div className="flex gap-3 items-start">
                  <div className={`p-2 rounded-xl mt-0.5 ${
                    isDark ? 'bg-slate-900 text-slate-300' : 'bg-slate-55 shadow-inner'
                  }`}>
                    <Bell size={16} className={preferences.enableBrowserNotifications ? 'text-amber-500' : 'text-slate-400'} />
                  </div>
                  <div>
                    <label className={`text-xs font-extrabold uppercase block select-none ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Operational System Alerts</label>
                    <span className="text-[10px] text-slate-500 block">Deliver native alerts when background dispatches are resolved</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {!preferences.enableBrowserNotifications && (
                    <button
                      onClick={requestBrowserNotificationPermission}
                      className={`text-[9px] font-extrabold uppercase underline tracking-wider mr-2 ${
                        isDark ? 'text-amber-400 hover:text-amber-300' : 'text-[#e61e38] hover:text-[#b91c1c]'
                      }`}
                    >
                      Enable Permissions
                    </button>
                  )}
                  <button
                    onClick={() => handleToggle('enableBrowserNotifications')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      preferences.enableBrowserNotifications ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        preferences.enableBrowserNotifications ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* CUSTOMER SMS CONFIRMATION RECEIPTS */}
              <div className="flex justify-between items-center gap-4 py-2">
                <div className="flex gap-3 items-start">
                  <div className={`p-2 rounded-xl mt-0.5 ${
                    isDark ? 'bg-slate-900 text-slate-300' : 'bg-slate-55 shadow-inner'
                  }`}>
                    <MessageSquareCode size={16} className={preferences.smsReceipts ? 'text-sky-400' : 'text-slate-400'} />
                  </div>
                  <div>
                    <label className={`text-xs font-extrabold uppercase block select-none ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Subscriber SMS Dispatch Receipt</label>
                    <span className="text-[10px] text-slate-500 block">Auto-dispatch instant virtual SMS notification logs to client phone lines upon setup completion</span>
                  </div>
                </div>

                <button
                  onClick={() => handleToggle('smsReceipts')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    preferences.smsReceipts ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      preferences.smsReceipts ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: POLICY & SYSTEM PREFERENCES */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* MAPPING & SYSTEM PERFORMANCE PREFERENCES */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 ${
            isDark ? 'bg-slate-950/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <h3 className={`text-xs font-extrabold uppercase tracking-widest gap-2 flex items-center mb-4 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              <Radio size={14} className="text-sky-500 animate-pulse" />
              3. Coverage Map Settings
            </h3>

            <div className="space-y-4">
              
              {/* TOWER VISUALLIZERS */}
              <div className="flex justify-between items-center gap-3">
                <div>
                  <label className={`text-[11px] font-extrabold uppercase block select-none ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Vector Signal Radius</label>
                  <span className="text-[10px] text-slate-500 block leading-tight">Render overlap mast circles on sector coordinates layout canvas</span>
                </div>
                <button
                  onClick={() => handleToggle('showTowerRanges')}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full shrink-0 transition-colors ${
                    preferences.showTowerRanges ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      preferences.showTowerRanges ? 'translate-x-[18px]' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

              <div className="h-px bg-slate-800/10 dark:bg-slate-800/50" />

              {/* AUTO APPROVE KYC */}
              <div className="flex justify-between items-center gap-3">
                <div>
                  <label className={`text-[11px] font-extrabold uppercase block select-none ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Aggressive Auto KYC</label>
                  <span className="text-[10px] text-slate-500 block leading-tight">Directly sign new client physical 5G SIM connections without regional dispatch validation delays</span>
                </div>
                <button
                  onClick={() => handleToggle('autoApproveKYC')}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full shrink-0 transition-colors ${
                    preferences.autoApproveKYC ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
                >
                  <span
                    className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                      preferences.autoApproveKYC ? 'translate-x-[18px]' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>

            </div>
          </div>

          {/* SECURITY TIMEOUT LIMITS OPTIONS */}
          <div className={`p-6 rounded-3xl border transition-all duration-300 ${
            isDark ? 'bg-slate-950/40 border-slate-850' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <h3 className={`text-xs font-extrabold uppercase tracking-widest gap-2 flex items-center mb-3 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              <Hourglass size={14} className="text-amber-500" />
              4. Operational Session Rules
            </h3>
            <p className={`text-[10px] mb-4 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Establish auto termination limits for active session flows. Ideal for retail stores where terminal units remain unsupervised.
            </p>

            <div>
              <label className="block text-[9px] uppercase font-bold text-slate-500 mb-1">Inactivity Timeout Limit</label>
              <select
                value={preferences.terminalTimeout}
                onChange={handleTimeoutChange}
                className={`w-full text-xs font-bold p-2.5 rounded-xl border focus:outline-none focus:ring-1 ${
                  isDark 
                    ? 'bg-slate-950 border-slate-800 text-white focus:ring-amber-500' 
                    : 'bg-white border-slate-200 text-slate-900 focus:ring-[#e61e38]'
                }`}
              >
                <option value={5}>5 Minutes Operational</option>
                <option value={15}>15 Minutes Operational</option>
                <option value={30}>30 Minutes Operational</option>
                <option value={0}>Disabled (Continuous Watch)</option>
              </select>
            </div>
          </div>

          {/* HELPFUL SECURITY NOTICE BOX */}
          <div className="bg-red-500/5 border border-red-500/10 p-5 rounded-3xl text-xs space-y-2">
            <h4 className="font-extrabold text-[#e61e38] uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert size={14} />
              Supervisor Security Compliance
            </h4>
            <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              All user setting modifications and theme preferences are bound securely to your local station node storage, synchronized dynamically for this terminal's operational hardware.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
