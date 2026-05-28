/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Store, Wallet, Radio, Plus, CheckCircle, Smartphone, 
  ArrowRight, ShieldCheck, QrCode, RefreshCw, LogOut,
  Sliders, Wifi, User, CreditCard, Search, MapPin, Camera, Image, Check,
  Sun, Moon
} from 'lucide-react';
import { SIMActivation, TelecomPlan, Retailer, Tower, ActivityLog, UserPreferences } from '../types';
import SettingsPanel from './SettingsPanel';
import { Settings } from 'lucide-react';

interface RetailDashboardProps {
  retailerId: string;
  retailers: Retailer[];
  activations: SIMActivation[];
  onActivateSIM: (activation: SIMActivation) => void;
  onRecharge: (retailerId: string, amount: number, logMessage: string) => void;
  onTopupWallet: (retailerId: string, amount: number) => void;
  onLogout: () => void;
  plans: TelecomPlan[];
  towers: Tower[];
  logs: ActivityLog[];
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onResetPreferences: () => void;
  onUpdateRetailer: (updatedRetailer: Retailer) => void;
}

export default function RetailDashboard({
  retailerId,
  retailers,
  activations,
  onActivateSIM,
  onRecharge,
  onTopupWallet,
  onLogout,
  plans,
  towers,
  logs,
  preferences,
  onUpdatePreferences,
  onResetPreferences,
  onUpdateRetailer
}: RetailDashboardProps) {
  const currentRetailer = retailers.find(r => r.id === retailerId) || retailers[0];

  // Tab control inside dashboard workspace
  const [activeTab, setActiveTab] = useState<'profile'>('profile');

  const [topupOpen, setTopupOpen] = useState(false);
  const [topupAmount, setTopupAmount] = useState('1000');

  // Profile update form state
  const [profilePhone, setProfilePhone] = useState(currentRetailer.phone);
  const [profileName, setProfileName] = useState(currentRetailer.name);
  const [profileOwner, setProfileOwner] = useState(currentRetailer.owner);
  const [profilePhoto, setProfilePhoto] = useState(currentRetailer.shopPhoto || '');
  const [profileLocationText, setProfileLocationText] = useState(currentRetailer.shopLocationText || '');
  const [profileGoogleMapLocation, setProfileGoogleMapLocation] = useState(currentRetailer.googleMapLocation || '');
  const [profileX, setProfileX] = useState(currentRetailer.x);
  const [profileY, setProfileY] = useState(currentRetailer.y);
  const [profileUpdateMsg, setProfileUpdateMsg] = useState<string | null>(null);

  // Synchronize when currentRetailer changes
  useEffect(() => {
    setProfilePhone(currentRetailer.phone);
    setProfileName(currentRetailer.name);
    setProfileOwner(currentRetailer.owner);
    setProfilePhoto(currentRetailer.shopPhoto || '');
    setProfileLocationText(currentRetailer.shopLocationText || '');
    setProfileGoogleMapLocation(currentRetailer.googleMapLocation || '');
    setProfileX(currentRetailer.x);
    setProfileY(currentRetailer.y);
  }, [currentRetailer]);

  // SIM form state
  const [custName, setCustName] = useState('');
  const [idType, setIdType] = useState('Aadhaar / National ID');
  const [idNumber, setIdNumber] = useState('');
  const [simType, setSimType] = useState<'Standard 5G' | 'eSIM'>('Standard 5G');
  const [selectedPlanId, setSelectedPlanId] = useState(plans[0]?.id || '');
  const [generatedPhone, setGeneratedPhone] = useState('9833' + Math.floor(100000 + Math.random() * 900000));
  const [agentPIN, setAgentPIN] = useState('');
  const [activationSuccess, setActivationSuccess] = useState<SIMActivation | null>(null);

  // Recharge State
  const [targetPhone, setTargetPhone] = useState('');
  const [rechargePlanId, setRechargePlanId] = useState(plans[0]?.id || '');
  const [rechargeSearch, setRechargeSearch] = useState('');
  const [rechargeSuccessMsg, setRechargeSuccessMsg] = useState<string | null>(null);
  const [selectedPlanCategory, setSelectedPlanCategory] = useState<string>('All');
  
  // Interactive Tower state
  const [selectedTower, setSelectedTower] = useState<Tower | null>(null);
  const [diagnosing, setDiagnosing] = useState(false);
  const [diagOutput, setDiagOutput] = useState<string | null>(null);

  // Filter activations for this retailer
  const shopActivations = activations.filter(act => act.retailerId === currentRetailer.id);

  const spinPhone = () => {
    const prefixes = ['9833', '9102', '9723', '9055', '9912'];
    const chosenPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const body = Math.floor(100000 + Math.random() * 900000);
    setGeneratedPhone(chosenPrefix + body);
  };

  const handleWalletTopupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amountNum = parseFloat(topupAmount);
    if (isNaN(amountNum) || amountNum <= 0) return;
    onTopupWallet(currentRetailer.id, amountNum);
    setTopupOpen(false);
  };

  const handleSIMActivationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!custName.trim() || !idNumber.trim()) {
      alert("Verification Failed: Customer Name and ID Document Number are strictly required.");
      return;
    }

    if (agentPIN !== '1234' && agentPIN !== '') {
      alert("Security Failure: Invalid Agent Security PIN. (Leave blank or enter '1234' for developer mode)");
      return;
    }

    const plan = plans.find(p => p.id === selectedPlanId);
    if (!plan) return;

    if (currentRetailer.balance < plan.price) {
      alert(`Terminal Overdraft: Wallet has ₹${currentRetailer.balance.toFixed(2)}, but selected SIM costs ₹${plan.price}. Please top-up terminal balance.`);
      return;
    }

    // Process
    const newActivation: SIMActivation = {
      id: 'act-' + Date.now().toString().slice(-6),
      retailerId: currentRetailer.id,
      customerName: custName,
      idType,
      idNumber,
      phoneNumber: generatedPhone,
      simType,
      activationDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: (simType === 'eSIM' || preferences.autoApproveKYC) ? 'Active' : 'Pending KYC',
      planAmount: plan.price
    };

    onActivateSIM(newActivation);
    setActivationSuccess(newActivation);
    
    // Clear fields
    setCustName('');
    setIdNumber('');
    setAgentPIN('');
    spinPhone();
  };

  const handleRechargeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!(/^\d{10}$/.test(targetPhone))) {
      alert('Validation Error: Target subscriber phone number must be exactly 10 digits.');
      return;
    }

    const plan = plans.find(p => p.id === rechargePlanId);
    if (!plan) return;

    if (currentRetailer.balance < plan.price) {
      alert('Insufficient terminal wallet float balance. Please top up.');
      return;
    }

    const message = `Subscriber Recharge: ₹${plan.price} pack credited to +91 ${targetPhone}`;
    onRecharge(currentRetailer.id, plan.price, message);
    
    setRechargeSuccessMsg(`Recharge successful! Posted ₹${plan.price} directly to +91 ${targetPhone}. Plan info: ${plan.data} for ${plan.validity}.`);
    setTargetPhone('');
    
    setTimeout(() => {
      setRechargeSuccessMsg(null);
    }, 5000);
  };

  const runTowerDiagnosis = (tower: Tower) => {
    setDiagnosing(true);
    setDiagOutput(null);
    setTimeout(() => {
      setDiagnosing(false);
      const congestion = Math.floor(Math.random() * 45) + 15;
      const decibels = Math.floor(Math.random() * 30) - 95;
      setDiagOutput(`Diagnostics for ${tower.name} Complete:
- Signal Integrity: EXCELLENT (${decibels} dBm RSRP)
- Active Subscriber Load: ${congestion}%
- Operational Band: ${tower.band}
- Latency Overhead: 12ms (Local Node Gateway)`);
    }, 1200);
  };

  const filteredPlans = plans.filter(p => {
    if (selectedPlanCategory !== 'All' && p.category !== selectedPlanCategory) return false;
    if (rechargeSearch) {
      return (
        p.name.toLowerCase().includes(rechargeSearch.toLowerCase()) || 
        p.data.toLowerCase().includes(rechargeSearch.toLowerCase()) ||
        p.price.toString().includes(rechargeSearch)
      );
    }
    return true;
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          setProfilePhoto(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const PRESET_PHOTOS = [
    { name: 'Modern Red', url: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=150&q=80&auto=format&fit=crop' },
    { name: 'Neo Tech Hub', url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=150&q=80&auto=format&fit=crop' },
    { name: 'City Plaza Stand', url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=150&q=80&auto=format&fit=crop' },
    { name: 'Boutique Store', url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=150&q=80&auto=format&fit=crop' }
  ];

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName.trim() || !profileOwner.trim()) {
      alert("Error: Shop Name and Shop Owner Name are strictly required.");
      return;
    }
    if (!/^\d{10}$/.test(profilePhone)) {
      alert("Error: Mobile Number must be exactly 10 digits.");
      return;
    }

    const updated: Retailer = {
      ...currentRetailer,
      phone: profilePhone,
      name: profileName,
      owner: profileOwner,
      shopPhoto: profilePhoto,
      shopLocationText: profileLocationText,
      googleMapLocation: profileGoogleMapLocation,
      x: profileX,
      y: profileY
    };

    onUpdateRetailer(updated);
    
    setProfileUpdateMsg('Success: Node connection parameters and retailer profile synchronized successfully!');
    setTimeout(() => {
      setProfileUpdateMsg(null);
    }, 5000);
  };

  const isDark = preferences.theme === 'dark';

  return (
    <div id="retail_dashboard" className={`min-h-screen font-sans pb-16 transition-colors duration-300 ${
      isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-800'
    }`}>
      
      {/* Top Banner Navigation bar */}
      <header className={`sticky top-0 z-40 px-4 md:px-8 py-3 border-b border-dashed transition-colors duration-300 ${
        isDark ? 'bg-slate-950 border-slate-800/80 text-white' : 'bg-white border-slate-300 shadow-sm text-slate-900'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            {currentRetailer.shopPhoto ? (
              <img 
                src={currentRetailer.shopPhoto} 
                alt="Shop Thumbnail" 
                className="w-10 h-10 object-cover rounded-xl border border-[#e61e38]/30 shadow-md"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-10 h-10 bg-[#e61e38] rounded-xl flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                R
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold uppercase text-[#e61e38] tracking-widest bg-red-500/10 px-2 py-0.5 rounded-lg border border-red-500/20">
                  RETAIL NODE
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">ONLINE</span>
              </div>
              <h1 className={`text-base font-bold transition-colors ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                {currentRetailer.name}
              </h1>
            </div>
          </div>

          {/* User profile actions */}
          <div className="flex items-center gap-4 self-end md:self-auto">
            <div className="text-right hidden sm:block">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">Agent Owner</span>
              <span className={`text-xs font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>{currentRetailer.owner}</span>
            </div>

            <button
              onClick={onLogout}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                isDark 
                  ? 'bg-slate-800 hover:bg-[#e61e38] text-slate-300 hover:text-white' 
                  : 'bg-slate-200 hover:bg-[#e61e38] text-slate-700 hover:text-white'
              }`}
            >
              <LogOut size={14} />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 gap-4 mb-6">
          
          {/* ACTIVATION COUNT CARD */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ACTIVETION COUNT</p>
                <p className="text-3xl font-extrabold text-emerald-400 mt-1">
                  {shopActivations.filter(a => a.status === 'Pending KYC').length} <span className="text-xs font-medium text-slate-500">Awaiting Auth</span>
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
                <ShieldCheck size={18} />
              </div>
            </div>
            
            <p className="text-[10px] text-slate-400 mt-3 font-semibold">
              Pending client compliance is dispatched automatically for local team validation.
            </p>
          </div>

        </div>

        {/* Workspace Panels Segment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT OPERATIONAL HUB PANEL */}
          <div className="lg:col-span-7 bg-slate-950/40 rounded-3xl border border-slate-850 p-4 md:p-6">
            
            {activeTab === 'profile' && (
              <div className="space-y-6 animate-fade-in text-left">
                <div className="border-b border-slate-500/10 dark:border-slate-800 pb-3">
                  <h3 className="text-sm font-bold text-[#e61e38] uppercase tracking-wider flex items-center gap-2">
                    <User size={16} />
                    Retailer Profile
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Configure your shop parameters, photo, address and Google map location details.
                  </p>
                </div>

                {profileUpdateMsg && (
                  <div className="bg-emerald-950/40 border border-emerald-500/30 text-emerald-500 dark:text-emerald-400 font-bold text-xs p-4 rounded-xl animate-fade-in flex items-center gap-2">
                    <CheckCircle size={16} />
                    <span>{profileUpdateMsg}</span>
                  </div>
                )}

                <form onSubmit={handleProfileSubmit} className="space-y-5">
                  
                  {/* Shop Photo Section */}
                  <div className="bg-slate-900/30 border border-slate-300 dark:border-slate-800 rounded-2xl p-4 space-y-4">
                    <label className="block text-[11px] uppercase font-bold text-slate-500 dark:text-slate-400">
                      Shop Photo
                    </label>
                    
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                      {/* Image Preview Frame */}
                      <div className="w-24 h-24 rounded-2xl bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 overflow-hidden flex items-center justify-center relative group shrink-0 shadow-inner">
                        {profilePhoto ? (
                          <img 
                            src={profilePhoto} 
                            alt="Current Shop" 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div className="text-center p-3 text-slate-500 flex flex-col items-center">
                            <Store size={24} className="mb-1" />
                            <span className="text-[8px] font-bold uppercase tracking-wider">No Photo</span>
                          </div>
                        )}
                        {profilePhoto && (
                          <button
                            type="button"
                            onClick={() => setProfilePhoto('')}
                            className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-red-500 font-extrabold text-[10px]"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      {/* File Uploader and Presets */}
                      <div className="flex-1 space-y-2">
                        {/* File selector input */}
                        <div className="relative">
                          <label className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold cursor-pointer transition w-fit border border-slate-700">
                            <Camera size={14} />
                            Upload Live Shop Photo
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handlePhotoUpload}
                              className="hidden"
                            />
                          </label>
                          <p className="text-[10px] text-slate-500 mt-1">
                            Drag & drop or load an image file (under 2MB, saved locally).
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Pre-designed Shop presets option */}
                    <div>
                      <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-2 uppercase">Or Select Premium Presets:</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {PRESET_PHOTOS.map((prest) => (
                          <button
                            key={prest.name}
                            type="button"
                            onClick={() => setProfilePhoto(prest.url)}
                            className={`group relative overflow-hidden rounded-xl border h-14 text-left transition-all ${
                              profilePhoto === prest.url 
                                ? 'border-[#e61e38] ring-1 ring-[#e61e38]' 
                                : 'border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
                            }`}
                          >
                            <img 
                              src={prest.url} 
                              alt={prest.name} 
                              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-slate-950/40" />
                            <div className="absolute bottom-1 left-2 right-1 flex justify-between items-center">
                              <span className="text-[8px] font-extrabold uppercase text-white truncate drop-shadow">
                                {prest.name}
                              </span>
                              {profilePhoto === prest.url && (
                                <Check size={8} className="text-[#e61e38] fill-white" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Core Information Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                        Shop Name
                      </label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        placeholder="e.g. South Circle Central Shoppe"
                        className="w-full bg-slate-55 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white font-bold focus:outline-none focus:border-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                        Shop Owner Name
                      </label>
                      <input
                        type="text"
                        required
                        value={profileOwner}
                        onChange={(e) => setProfileOwner(e.target.value)}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full bg-slate-55 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white font-bold focus:outline-none focus:border-red-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {/* Mobile Number */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="\d{10}"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        placeholder="e.g. 9876543210"
                        className="w-full bg-slate-55 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2.5 text-xs text-slate-900 dark:text-white font-mono font-bold focus:outline-none focus:border-red-500"
                      />
                      <p className="text-[9px] text-slate-500 mt-1">This will be your primary billing & account mobile number.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {/* Shop Adress */}
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                        Shop Adress
                      </label>
                      <div className="relative">
                        <MapPin size={12} className="absolute left-3 top-3.5 text-red-500" />
                        <input
                          type="text"
                          value={profileLocationText}
                          onChange={(e) => setProfileLocationText(e.target.value)}
                          placeholder="e.g. 123 High Street, Bengaluru"
                          className="w-full bg-slate-55 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl pl-8 pr-3 py-2.5 text-xs text-slate-900 dark:text-white placeholder-slate-500 font-bold focus:outline-none focus:border-red-500"
                        />
                      </div>
                      <p className="text-[9px] text-slate-500 mt-1">Specify physical storefront address details.</p>
                    </div>
                  </div>

                  {/* Shop Map Location Interactive Compass Display */}
                  <div className="bg-slate-900/30 border border-slate-300 dark:border-slate-800 rounded-2xl p-4 space-y-3">
                    <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                      <label className="block text-[11px] uppercase font-extrabold text-slate-500 dark:text-slate-400">
                        Shop Map Location
                      </label>
                      <span className="text-[10px] font-mono bg-slate-900/80 border border-slate-800 text-teal-400 font-bold px-2.5 py-0.5 rounded-lg">
                        LAT: 12.9716° N | LNG: 77.5946° E
                      </span>
                    </div>
                    
                    <div className="relative h-44 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-950 overflow-hidden shadow-inner flex items-center justify-center">
                      {/* Grid background lines */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-25" />
                      
                      {/* Radar circular sweeps animate circles */}
                      <div className="absolute w-36 h-36 rounded-full border border-teal-500/10 animate-ping" />
                      <div className="absolute w-20 h-20 rounded-full border border-[#e61e38]/25 animate-pulse" />
                      
                      {/* Compass Layout lines svg */}
                      <svg className="absolute w-full h-full stroke-slate-800" strokeWidth="0.5">
                        <line x1="0" y1="50%" x2="100%" y2="50%" />
                        <line x1="50%" y1="0" x2="50%" y2="100%" />
                      </svg>

                      {/* Map Location pinpoint */}
                      <div className="relative z-10 flex flex-col items-center">
                        <div className="p-2.5 bg-[#e61e38] text-white rounded-full shadow-lg shadow-[#e61e38]/40 border border-white animate-bounce">
                          <MapPin size={20} />
                        </div>
                        <span className="mt-1 px-2.5 py-1 text-[9px] font-mono font-bold bg-slate-900 border border-slate-800 text-white rounded-md shadow uppercase tracking-wider">
                          {profileName || 'Your Storefront'}
                        </span>
                      </div>
                      
                      {/* Grid overlay description info */}
                      <p className="absolute bottom-2 left-2 right-2 text-center text-[9px] font-bold text-slate-400 font-mono tracking-wider">
                        SOUTHEAST SECTOR GRID - PREPARED SIMULATION COMPATIBLE
                      </p>
                    </div>
                  </div>



                  {/* Submit dispatch button */}
                  <button
                    type="submit"
                    className="w-full bg-[#e61e38] hover:bg-[#c90f26] text-white font-extrabold text-xs py-3.5 rounded-xl transition shadow-md flex items-center justify-center gap-2"
                  >
                    <Check size={14} />
                    SYNCHRONIZE PROFILE CHANGES
                  </button>

                </form>
              </div>
            )}

          </div>

          {/* RIGHT HISTORICAL LOGS & TRANSACTION LEDGER PANEL */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* TERMINAL STATUS LEDGER COMPONENT */}
            <div className="bg-slate-950/40 rounded-3xl border border-slate-850 p-5 flex flex-col gap-4">
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <div>
                  <h2 className="text-xs font-bold text-white uppercase tracking-wider">Activation History</h2>
                  <p className="text-[10px] text-slate-500">Activation History</p>
                </div>
                
                <span className="text-[10px] font-mono bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300">
                  SOUTH CIRCLE
                </span>
              </div>

              {/* Activation instances mapped */}
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                {shopActivations.length === 0 ? (
                  <div className="text-center py-8 text-xs text-slate-500">
                    No active SIM activations registered during this workstation session.
                  </div>
                ) : (
                  [...shopActivations].reverse().map((act) => (
                    <div key={act.id} className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex items-center justify-between gap-3 text-xs leading-tight">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          act.simType === 'eSIM' 
                            ? 'bg-purple-500/10 text-purple-400' 
                            : 'bg-indigo-500/10 text-indigo-400'
                        }`}>
                          <Smartphone size={16} />
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 font-bold text-white">
                            <span>{act.customerName}</span>
                            <span className="text-[9px] font-mono text-slate-500 font-normal">({act.simType})</span>
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono mt-0.5">+91 {act.phoneNumber}</div>
                          <div className="text-[9px] text-slate-500 mt-1">{act.activationDate}</div>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="block text-[10px] font-bold text-white">₹{act.planAmount}</span>
                        <span className={`inline-block text-[9px] font-extrabold px-1.5 py-0.5 rounded-full mt-1 ${
                          act.status === 'Active' 
                            ? 'bg-emerald-500/10 text-emerald-400' 
                            : act.status === 'Pending KYC'
                            ? 'bg-amber-500/10 text-amber-400'
                            : 'bg-red-500/10 text-red-400'
                        }`}>
                          {act.status}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* OPERATIONAL LOGS AUDIT TRAIL */}
            <div className="bg-slate-950/40 rounded-3xl border border-slate-850 p-5 flex flex-col gap-4 flex-1">
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <div>
                  <h2 className="text-xs font-bold text-white uppercase tracking-wider">Login History</h2>
                  <p className="text-[10px] text-slate-500">Login History</p>
                </div>
              </div>

              <div className="space-y-3 font-mono text-[10px] max-h-64 overflow-y-auto pr-1">
                {logs
                  .filter(l => l.user === 'SYSTEM' || l.user === 'TL_MANAGER' || l.user === currentRetailer.id)
                  .map((log) => (
                    <div key={log.id} className="border-l-2 border-slate-800 pl-3 py-1 text-slate-400">
                      <div className="flex gap-2 items-center text-[9px] text-slate-500">
                        <span>{log.timestamp}</span>
                        <span className="uppercase text-[8px] px-1 bg-slate-900 border border-slate-850 text-slate-400 rounded">
                          {log.type}
                        </span>
                      </div>
                      <p className="text-slate-300 mt-0.5">{log.message}</p>
                    </div>
                  ))}
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* QUICK FLOATING DIALOG FOR WALLET TOPUP UPI SIMULATION */}
      {topupOpen && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-slate-200 rounded-3xl p-6 w-full max-w-sm shadow-2xl animate-scale-up">
            <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
              <Wallet className="text-[#e61e38]" size={18} />
              Prepaid Float Top-up
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Simulate a unified payments interface (UPI) bank transaction to topup your partner floating wallet float.
            </p>

            <form onSubmit={handleWalletTopupSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Enter Top-up Amount (INR)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center font-black text-slate-400 text-xs">₹</span>
                  <input
                    type="number"
                    min="100"
                    max="50000"
                    required
                    value={topupAmount}
                    onChange={(e) => setTopupAmount(e.target.value)}
                    placeholder="e.g. 2000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-6 pr-3 py-2.5 font-bold font-mono text-sm text-white focus:outline-none focus:border-red-500"
                  />
                </div>
              </div>

              {/* Sample Quick selection amounts */}
              <div className="grid grid-cols-3 gap-2">
                {['500', '1000', '2500'].map((val) => (
                  <button
                    key={'quick-top-' + val}
                    type="button"
                    onClick={() => setTopupAmount(val)}
                    className="py-1 px-2.5 bg-slate-950 hover:bg-slate-800 rounded-lg text-xs font-mono font-bold border border-slate-850 hover:border-slate-700 text-slate-300"
                  >
                    + ₹{val}
                  </button>
                ))}
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-850 text-slate-400 text-[10px] font-semibold flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-400 shrink-0" />
                <span>Secured Sandbox Transfer: Immediate credits apply upon confirmation.</span>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setTopupOpen(false)}
                  className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-bold text-xs py-2 px-4 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-[#e61e38] text-white font-extrabold text-xs py-2 px-5 rounded-xl transition"
                >
                  Confirm Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
