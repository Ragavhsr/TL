/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Compass, Map, Award, Sliders, Play, Plus, 
  MapPin, ShieldCheck, TrendingUp, AlertTriangle, 
  Search, Users, Activity, LogOut, Check, ArrowRight, DollarSign
} from 'lucide-react';
import { Retailer, Tower, SIMActivation, ActivityLog, UserPreferences } from '../types';
import SettingsPanel from './SettingsPanel';
import { Settings } from 'lucide-react';

interface TLDashboardProps {
  retailers: Retailer[];
  onUpdateRetailer: (retailer: Retailer) => void;
  onAddRetailer: (retailer: Retailer) => void;
  onLogout: () => void;
  towers: Tower[];
  activations: SIMActivation[];
  logs: ActivityLog[];
  onAddLog: (type: 'activation' | 'recharge' | 'topup' | 'system' | 'alert', message: string, amount?: number, user?: string) => void;
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: UserPreferences) => void;
  onResetPreferences: () => void;
}

export default function TLDashboard({
  retailers,
  onUpdateRetailer,
  onAddRetailer,
  onLogout,
  towers,
  activations,
  logs,
  onAddLog,
  preferences,
  onUpdatePreferences,
  onResetPreferences
}: TLDashboardProps) {
  const [selectedShopId, setSelectedShopId] = useState<string | null>(retailers[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Creation of brand new store node
  const [showAddStore, setShowAddStore] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [newStoreName, setNewStoreName] = useState('');
  const [newStoreOwner, setNewStoreOwner] = useState('');
  const [newStorePhone, setNewStorePhone] = useState('');
  const [newStoreX, setNewStoreX] = useState<number>(200);
  const [newStoreY, setNewStoreY] = useState<number>(200);
  const [newStoreBalance, setNewStoreBalance] = useState<number>(3000);

  // Fund injection state
  const [injectAmount, setInjectAmount] = useState('2000');
  const [injectingShopId, setInjectingShopId] = useState<string | null>(null);

  // Map action modes:
  // "click_to_relocate" -> lets user select a shop, and click on the map to relocate it.
  const [relocateMode, setRelocateMode] = useState(false);

  // Helper method to generate deterministic last 30-day activation trend with live SIM adjustments
  const get30DayActivationTrend = (retailerId: string, currentTotal: number) => {
    const hashString = (str: string) => {
      let hash = 0;
      for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
      }
      return Math.abs(hash);
    };

    const seed = hashString(retailerId);
    const trend: number[] = [];
    const average = Math.max(0.4, currentTotal / 30);

    for (let i = 0; i < 30; i++) {
      // Deterministic cycle waves
      const sinVal = Math.sin((i + seed) * 0.35);
      const cosVal = Math.cos((i * 1.3 + seed) * 0.22);
      let val = average + (sinVal * 0.45 * average) + (cosVal * 0.25 * average);

      // Backwards calculation of match date
      const dateOffset = new Date();
      dateOffset.setDate(dateOffset.getDate() - (29 - i));
      const compareDateStr = dateOffset.toISOString().split('T')[0];

      // Add real live activations if any
      const matchingRealActs = activations.filter(
        act => act.retailerId === retailerId && act.activationDate === compareDateStr
      ).length;
      val += matchingRealActs;

      trend.push(Math.max(0, Math.round(val * 10) / 10));
    }
    return trend;
  };

  const renderSparkline = (retailerId: string, currentTotal: number) => {
    const trend = get30DayActivationTrend(retailerId, currentTotal);
    const min = Math.min(...trend);
    const max = Math.max(...trend);
    const range = max - min || 1;

    // Plot SVG points
    const points = trend.map((val, idx) => {
      const x = (idx / (trend.length - 1)) * 64; // width scale
      const y = 26 - ((val - min) / range) * 20; // height scale (leaves 3px padding top/bottom)
      return { x, y };
    });

    const pathD = points.reduce((acc, p, idx) => {
      return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, "");

    const fillD = `${pathD} L ${points[points.length - 1].x} 28 L ${points[0].x} 28 Z`;

    // Determine color trend direction (last 10 days vs previous 20 days)
    const prevCount = trend.slice(0, 20).reduce((avg, val) => avg + val, 0) / 20;
    const currentCount = trend.slice(20, 30).reduce((avg, val) => avg + val, 0) / 10;

    let strokeColor = "stroke-amber-500";
    let fillColor = "fill-amber-500/10";
    if (currentCount > prevCount * 1.08) {
      strokeColor = "stroke-emerald-500";
      fillColor = "fill-emerald-500/10";
    } else if (currentCount < prevCount * 0.92) {
      strokeColor = "stroke-[#e61e38]";
      fillColor = "fill-[#e61e38]/10";
    }

    return (
      <div className="flex flex-col items-center gap-0.5" title="Last 30-day SIM activation trends">
        <svg className="w-16 h-7 overflow-visible block" viewBox="0 0 64 28">
          <path d={fillD} className={`${fillColor} transition-all duration-300`} stroke="none" />
          <path 
            d={pathD} 
            className={`${strokeColor} transition-all duration-300`} 
            strokeWidth="1.25" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            fill="none" 
          />
          <circle 
            cx={points[points.length - 1].x} 
            cy={points[points.length - 1].y} 
            r="1.75" 
            className={`${strokeColor.replace('stroke-', 'fill-')} animate-pulse`} 
          />
        </svg>
        <span className="text-[7.5px] font-mono text-slate-500 tracking-tight leading-none">30D Trend</span>
      </div>
    );
  };

  const selectedShop = retailers.find(r => r.id === selectedShopId);

  // Handle map click events
  const handleMapClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!relocateMode || !selectedShopId) return;

    // Get SVG coordinate limits
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 500);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 500);

    const foundShop = retailers.find(r => r.id === selectedShopId);
    if (foundShop) {
      const updated = { ...foundShop, x, y };
      onUpdateRetailer(updated);
      onAddLog(
        'system',
        `Territory Relocation: ${foundShop.name} mapped coordinates updated to [X:${x} Y:${y}].`,
        undefined,
        'TL_MANAGER'
      );
      setRelocateMode(false);
    }
  };

  const handleRegisterNewStore = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoreName.trim() || !newStoreOwner.trim() || !newStorePhone.trim()) {
      alert('Validation Error: Outpost registration fields are required.');
      return;
    }

    const newId = newStorePhone.trim();
    if (retailers.some(r => r.id === newId)) {
      alert('Security Lock: A terminal was already registered with that phone number prefix.');
      return;
    }

    const newShop: Retailer = {
      id: newId,
      name: newStoreName,
      owner: newStoreOwner,
      phone: newStorePhone,
      balance: Number(newStoreBalance),
      activations: 0,
      target: 40,
      x: Number(newStoreX),
      y: Number(newStoreY),
      status: 'online',
      lastActive: 'Just registered'
    };

    onAddRetailer(newShop);
    onAddLog(
      'system',
      `Authorized Outpost Added: ${newStoreName} under authority of Ramesh Kumar South Circle.`,
      Number(newStoreBalance),
      'TL_MANAGER'
    );

    // Reset state
    setNewStoreName('');
    setNewStoreOwner('');
    setNewStorePhone('');
    setNewStoreBalance(3000);
    setShowAddStore(false);
    setSelectedShopId(newShop.id);

    // Randomize initial coordinates for the next potential retail creation
    setNewStoreX(Math.floor(50 + Math.random() * 400));
    setNewStoreY(Math.floor(50 + Math.random() * 400));
  };

  const handleInjectFundsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!injectingShopId) return;
    const amountNum = parseFloat(injectAmount);
    if (isNaN(amountNum) || amountNum <= 0) return;

    const shop = retailers.find(r => r.id === injectingShopId);
    if (shop) {
      const updated = { ...shop, balance: shop.balance + amountNum };
      onUpdateRetailer(updated);
      onAddLog(
        'topup',
        `Supervisory Fund Inject: Deposited ₹${amountNum} float allocation directly into ${shop.name} terminal.`,
        amountNum,
        'TL_MANAGER'
      );
      setInjectingShopId(null);
    }
  };

  const generateMockDispatches = () => {
    // Pick a random retailer
    const randomRetailer = retailers[Math.floor(Math.random() * retailers.length)];
    
    // List of names
    const names = ['Kunal Sen', 'Pranav Das', 'Neha Verma', 'Deepak Joshi', 'Sanya Gupta'];
    const selectedName = names[Math.floor(Math.random() * names.length)];
    const prefixes = ['9812', '9934', '9445', '9612'];
    const phoneNumber = prefixes[Math.floor(Math.random() * prefixes.length)] + Math.floor(100000 + Math.random() * 900000);

    const price = [155, 299, 719][Math.floor(Math.random() * 3)];
    
    // Update count
    const updated = {
      ...randomRetailer,
      activations: randomRetailer.activations + 1,
      balance: Math.max(0, randomRetailer.balance - (price * 0.85)) // simulates wholesale margin credit!
    };

    onUpdateRetailer(updated);
    onAddLog(
      'activation',
      `Telemetry Dispatch: ${randomRetailer.name} completed automatic target activation for subscriber ${selectedName}.`,
      price,
      randomRetailer.id
    );
  };

  const filteredRetailers = retailers.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.id.includes(searchQuery) || 
    r.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (r.shopLocationText && r.shopLocationText.toLowerCase().includes(searchQuery.toLowerCase()) || (r.googleMapLocation && r.googleMapLocation.toLowerCase().includes(searchQuery.toLowerCase())))
  );

  // Territory Metrics Calculations
  const aggregateActivations = retailers.reduce((sum, r) => sum + r.activations, 0);
  const aggregateTargets = retailers.reduce((sum, r) => sum + r.target, 0);
  const meanCompliance = Math.round((aggregateActivations / aggregateTargets) * 100) || 0;

  const lowBalanceThreshold = 500;
  const criticalWarnStores = retailers.filter(r => r.balance < lowBalanceThreshold || r.status === 'offline');

  const isDark = preferences.theme === 'dark';

  return (
    <div id="tl_dashboard" className={`min-h-screen font-sans pb-16 transition-colors duration-300 ${
      isDark ? 'bg-slate-900 text-slate-100' : 'bg-slate-100 text-slate-850'
    }`}>
      
      {/* Top Banner Navigation bar */}
      <header className={`sticky top-0 z-40 px-4 md:px-8 py-3 border-b border-dashed transition-colors duration-300 ${
        isDark ? 'bg-slate-950 border-slate-850 text-white' : 'bg-white border-slate-300 shadow-sm text-slate-900'
      }`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 font-black text-xl shadow-md">
              <Compass size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold uppercase text-amber-500 tracking-widest bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20">
                  SOUTH CIRCLE CONTROLLER
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">SECURE SHIELD</span>
              </div>
              <h1 className={`text-base font-bold ${isDark ? 'text-slate-200' : 'text-slate-900'}`}>
                Supervisor Regional Control Board
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4 self-end md:self-auto">
            <div className="text-right">
              <span className="text-[10px] text-slate-400 font-bold block uppercase">AUTHORIZED BY</span>
              <span className={`text-xs font-semibold ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>Territory Manager</span>
            </div>
            
            <div className={`h-8 w-px ${isDark ? 'bg-slate-800' : 'bg-slate-300'}`} />

            <button
              onClick={() => setShowSettings(!showSettings)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                showSettings
                  ? 'bg-[#e61e38] text-white hover:bg-rose-600'
                  : isDark 
                    ? 'bg-slate-800 hover:bg-[#e61e38] hover:text-white text-slate-300'
                    : 'bg-slate-250 hover:bg-[#e61e38] hover:text-white text-slate-700 border border-slate-200'
              }`}
            >
              <Settings size={14} className={showSettings ? 'animate-spin-slow' : ''} />
              {showSettings ? 'Back' : 'Settings'}
            </button>

            <button
              onClick={onLogout}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition ${
                isDark 
                  ? 'bg-slate-850 hover:bg-amber-500 hover:text-slate-950 text-slate-300' 
                  : 'bg-slate-200 hover:bg-amber-500 hover:text-slate-950 text-slate-705'
              }`}
            >
              <LogOut size={14} />
              Exit Supervision
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard Layout */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-6">
        {showSettings ? (
          <SettingsPanel
            preferences={preferences}
            onUpdatePreferences={onUpdatePreferences}
            onResetPreferences={onResetPreferences}
          />
        ) : (
          <>
            {/* Superior Metrics overview row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          
          {/* TOTAL REVENUE PARTNERS */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Active Outposts</p>
                <p className="text-3xl font-extrabold text-white mt-1">
                  {retailers.length} <span className="text-xs font-semibold text-slate-500">Shops registered</span>
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/15">
                <Users size={18} />
              </div>
            </div>
            
            <div className="text-[10px] text-slate-400 font-semibold mt-3">
              Distribution coverage inside South Circle region lines.
            </div>
          </div>

          {/* TOTAL IN-MONTH ACTIVATIONS */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Collective Activations</p>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-extrabold text-white">{aggregateActivations}</span>
                  <span className="text-slate-500 text-xs font-bold">/ {aggregateTargets} COLLECTIVE TARGET</span>
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
                <TrendingUp size={18} />
              </div>
            </div>

            <div className="mt-4">
              <div className="flex justify-between text-[9px] font-bold text-slate-400 mb-1">
                <span>MEAN COMPLIANCE RATIO</span>
                <span>{meanCompliance}%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-amber-400 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(100, meanCompliance)}%` }}
                />
              </div>
            </div>
          </div>

          {/* CRITICAL ANOMALIES */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between pb-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Critical Anomalies</p>
                <p className="text-3xl font-extrabold text-rose-500 mt-1">
                  {criticalWarnStores.length} <span className="text-xs font-semibold text-slate-400">Stores Flagged</span>
                </p>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/15">
                <AlertTriangle size={18} />
              </div>
            </div>

            <p className="text-[10px] text-slate-400 mt-3 font-semibold">
              Stores labeled Offline or holding Wallet Float under ₹500 threshold limit.
            </p>
          </div>

          {/* TELEMETRY SIMULATION CONTROLS */}
          <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 flex flex-col justify-between">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Dispatch System Simulation</p>
              <p className="text-[10px] text-slate-500 leading-tight mt-1">
                Synthesize standard retail connections on random store targets to test metrics.
              </p>
            </div>

            <button
              onClick={generateMockDispatches}
              className="mt-4 flex items-center justify-center gap-1.5 bg-slate-900 select-none hover:bg-slate-800 border border-slate-800 hover:border-amber-400/40 text-amber-400 text-xs font-bold py-2.5 px-3 rounded-xl transition"
            >
              <Play size={12} className="fill-amber-400 animate-pulse" />
              Generate Dispatch Event
            </button>
          </div>

        </div>

        {/* Workspace Dual splits */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* LEFT: SUPER VISIT MAP PLATFORM DECK (CO-ORDINATES RELOCATION) */}
          <div className="lg:col-span-7 bg-slate-950/40 rounded-3xl border border-slate-850 p-4 md:p-6 flex flex-col gap-5">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-850 pb-4">
              <div>
                <h2 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Map size={14} className="text-amber-500" />
                  Territory Vector Grid Mapping Canvas
                </h2>
                <p className="text-[11px] text-slate-500">
                  Select an active outpost node to inspect, relocate on grid, or edit coordinates.
                </p>
              </div>

              {/* Add Store Trigger Button */}
              <button
                onClick={() => setShowAddStore(true)}
                className="flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-black uppercase py-2 px-3 rounded-xl transition"
              >
                <Plus size={14} />
                Add Store Outpost
              </button>
            </div>

            {/* THE SVG INTERACTIVE CANVASES MAP */}
            <div className="border border-slate-800 rounded-3xl bg-slate-950 overflow-hidden relative shadow-inner select-none h-96">
              
              <svg 
                className="w-full h-full cursor-crosshair" 
                viewBox="0 0 500 500" 
                preserveAspectRatio="xMidYMid slice"
                onClick={handleMapClick}
              >
                {/* Background Co-ordinate Matrix Lines */}
                <g className="opacity-0.10 stroke-slate-800" strokeWidth="0.5">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <line key={`glh-${i}`} x1="0" y1={i * 25} x2="500" y2={i * 25} />
                  ))}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <line key={`glv-${i}`} x1={i * 25} y1="0" x2={i * 25} y2="500" />
                  ))}
                </g>

                {/* Regional Tower Radius Coverage Indicators */}
                {preferences.showTowerRanges && towers.map(t => (
                  <circle
                    key={'cov-circle-' + t.id}
                    cx={t.x}
                    cy={t.y}
                    r={t.range}
                    className="fill-none stroke-sky-500/5 stroke-dasharray-[2,4]"
                    strokeWidth="1.5"
                  />
                ))}

                {/* Sector limit lines (Decorative Circle Rings) */}
                <circle cx="250" cy="250" r="230" className="fill-none stroke-amber-500/5" strokeWidth="1" />
                <circle cx="250" cy="250" r="115" className="fill-none stroke-amber-500/5" strokeWidth="0.5" strokeDasharray="5" />

                {/* Plotted Telecom towers */}
                {towers.map(t => (
                  <g key={'tl-' + t.id} className="opacity-70">
                    <polygon
                      points={`${t.x},${t.y - 12} ${t.x - 5},${t.y + 8} ${t.x + 5},${t.y + 8}`}
                      className="fill-sky-400 stroke-sky-600"
                    />
                    <circle cx={t.x} cy={t.y - 12} r="3.5" className="fill-red-500 animate-pulse" />
                    <text x={t.x} y={t.y + 20} textAnchor="middle" className="text-[8px] font-mono font-bold fill-slate-500">
                      {t.id}
                    </text>
                  </g>
                ))}

                {/* RETAILER MAP NODES PLOTTED */}
                {retailers.map((r) => {
                  const isSelected = r.id === selectedShopId;
                  const statusColors = {
                    online: 'fill-emerald-500 shadow-emerald-500/30',
                    warn: 'fill-amber-500 shadow-amber-500/30',
                    offline: 'fill-slate-500 shadow-slate-500/10'
                  };

                  return (
                    <g 
                      key={'shop-node-' + r.id}
                      className="cursor-pointer group"
                      onClick={(e) => {
                        e.stopPropagation(); // Stop parent map relocate
                        if (!relocateMode) {
                          setSelectedShopId(r.id);
                        }
                      }}
                    >
                      {/* Pulse halo of selected store */}
                      {isSelected && (
                        <circle
                          cx={r.x}
                          cy={r.y}
                          r="25"
                          className="fill-amber-400/10 stroke-amber-500/20 stroke-1 animate-pulse"
                        />
                      )}

                      {/* Store node point */}
                      <circle
                        cx={r.x}
                        cy={r.y}
                        r={isSelected ? "9" : "6"}
                        className={`stroke-slate-950 stroke-1 transition-all group-hover:scale-125 ${
                          isSelected ? 'fill-amber-400' : statusColors[r.status]
                        }`}
                      />

                      {/* Text Tag label on Hover or Selection */}
                      <text
                        x={r.x}
                        y={r.y - 14}
                        textAnchor="middle"
                        className={`text-[8px] font-bold font-sans pointer-events-none stroke-slate-950 stroke-[2px] paint-order-stroke ${
                          isSelected ? 'fill-amber-400 font-black' : 'fill-slate-300'
                        }`}
                      >
                        {r.owner}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Map UI overlays */}
              <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md rounded-xl p-3 border border-slate-800 text-[10px] space-y-1.5 pointer-events-none max-w-[150px]">
                <div className="font-bold text-slate-300 border-b border-slate-800 pb-1 uppercase">MAP INDEX</div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500" /> <span>Online Node</span></div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-500" /> <span>Low balance / Alert</span></div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-slate-500" /> <span>Offline Link</span></div>
                <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-amber-400" /> <span className="font-bold text-amber-400">Selected Node</span></div>
              </div>

              {/* Status footer inside absolute container */}
              <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md rounded-xl py-1.5 px-3 border border-slate-800 font-mono text-[9px] uppercase font-bold text-slate-400 tracking-wide pointer-events-none">
                SOUTH CIRCLE GRID VIEW
              </div>

              {/* Overlay for relocation instructions */}
              {relocateMode && (
                <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                  <MapPin className="text-amber-400 animate-bounce mb-2" size={32} />
                  <h4 className="text-sm font-bold text-white">RE-COORDINATE PLOTTING TRIGGERED</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Click anywhere on the map grid canvas above to move the outlet <strong className="text-amber-400">{selectedShop?.name}</strong> to those coordinates.
                  </p>
                  <button
                    onClick={() => setRelocateMode(false)}
                    className="mt-4 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold py-1.5 px-4 rounded-lg transition"
                  >
                    Cancel Re-mapping
                  </button>
                </div>
              )}

            </div>

            {/* SELECTION TERMINAL INSPECTOR HUD (DRAG AND DROP/RELOCATION FORM) */}
            {selectedShop ? (
              <div id="shop_inspector" className="bg-slate-900 p-4 rounded-2xl border border-slate-850 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 transition-all duration-300">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-extrabold text-white">{selectedShop.name}</h3>
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                      selectedShop.status === 'online' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                    }`}>
                      {selectedShop.status}
                    </span>
                  </div>
                  
                  <div className="text-xs text-slate-400 grid grid-cols-2 gap-x-4 gap-y-1 font-semibold max-w-sm pt-1">
                    <div><span className="text-slate-500">REPRESENTATIVE:</span> {selectedShop.owner}</div>
                    <div><span className="text-slate-500">STATION PHONE:</span> {selectedShop.phone}</div>
                    <div><span className="text-slate-500">WALLET:</span> <span className={selectedShop.balance < 500 ? 'text-amber-400 font-extrabold animate-pulse' : 'text-slate-300'}>₹{selectedShop.balance.toFixed(2)}</span></div>
                    <div><span className="text-slate-500">COORDINATES:</span> X:{selectedShop.x}  Y:{selectedShop.y}</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto shrink-0 self-stretch sm:self-auto">
                  {/* Fund injector trigger */}
                  <button
                    onClick={() => {
                      setInjectingShopId(selectedShop.id);
                      setInjectAmount('2000');
                    }}
                    className="bg-slate-800 hover:bg-[#e61e38] text-white font-bold text-xs py-2 px-3 rounded-xl transition flex justify-center items-center gap-1"
                  >
                    <DollarSign size={13} />
                    Inject Fund
                  </button>

                  {/* Relocate Mode Trigger */}
                  <button
                    onClick={() => setRelocateMode(true)}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs py-2 px-3.5 rounded-xl transition flex justify-center items-center gap-1.5"
                  >
                    <MapPin size={13} />
                    Move on Map
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/30 p-4 rounded-2xl border border-slate-850 text-center text-xs text-slate-500">
                Pick any store outpost node inside the grid coordinates or the leaderboard list to run advanced micro actions.
              </div>
            )}

          </div>

          {/* RIGHT: LEADERBOARD TARGET compliance & REAL-TIME DISPATCH LOGS */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* PERFORMANCE LEADERBOARD OUTPOST METRICS */}
            <div className="bg-slate-950/40 rounded-3xl border border-slate-850 p-5 flex flex-col gap-4">
              
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <div>
                  <h2 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                    <Award size={14} className="text-amber-500" />
                    Target Leaderboard Metric
                  </h2>
                  <p className="text-[10px] text-slate-500">Outpost ranking sorted by connection quantity</p>
                </div>
              </div>

              {/* SEARCH FIELD */}
              <div className="relative">
                <Search size={14} className="absolute left-3.5 top-3 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter store or manager name..."
                  className="w-full bg-slate-900 border border-slate-850 text-xs px-9 py-2.5 rounded-xl placeholder-slate-500 text-slate-200 focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* RETAILER METRIC ROSTER */}
              <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
                {[...filteredRetailers]
                  .sort((a, b) => b.activations - a.activations)
                  .map((r, index) => {
                    const pct = Math.min(100, Math.round((r.activations / r.target) * 100));
                    const isSelected = r.id === selectedShopId;
                    
                    return (
                      <div 
                        key={r.id}
                        onClick={() => setSelectedShopId(r.id)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer text-xs ${
                          isSelected 
                            ? 'bg-amber-400/5 ring-1 ring-amber-500/40 border-amber-500/30' 
                            : 'bg-slate-900/60 border-slate-850 hover:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <span className="w-5 h-5 rounded-full bg-slate-850 font-mono text-[9px] font-black text-slate-400 flex items-center justify-center shrink-0">
                              #{index + 1}
                            </span>
                            <div className="min-w-0">
                              <span className="block font-bold text-slate-200 truncate">{r.name}</span>
                              <span className="text-[10px] text-slate-400 font-semibold block truncate">{r.owner}  •  ID:{r.id}</span>
                            </div>
                          </div>

                          {/* MINI SPARKLINE CHART */}
                          <div className="shrink-0 px-2 flex items-center justify-center">
                            {renderSparkline(r.id, r.activations)}
                          </div>

                          <div className="text-right shrink-0">
                            <span className="block font-bold text-white font-mono">{r.activations} <span className="text-[9px] font-semibold text-slate-500">SIMs</span></span>
                            <span className="text-[9px] font-medium text-[#e61e38] font-mono">Bal: ₹{r.balance.toFixed(0)}</span>
                          </div>
                        </div>

                        {/* Progress meter bar */}
                        <div className="mt-2.5 flex items-center gap-3">
                          <div className="flex-1 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                pct >= 100 ? 'bg-emerald-500' : pct >= 50 ? 'bg-amber-400' : 'bg-[#e61e38]'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="text-[9px] text-slate-400 font-mono font-bold shrink-0">{pct}% MET</span>
                        </div>
                      </div>
                    );
                  })}
              </div>

            </div>

            {/* LIVE FEED TRACE MODULE */}
            <div className="bg-slate-950/40 rounded-3xl border border-slate-850 p-5 flex flex-col gap-4 flex-1 pb-4">
              <div className="flex justify-between items-center border-b border-slate-850 pb-3">
                <div>
                  <h2 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1">
                    <Activity size={14} className="text-[#e61e38]" />
                    Collective Signal Log Feed
                  </h2>
                  <p className="text-[10px] text-slate-500">Trace log of active dispatch events</p>
                </div>
              </div>

              <div className="space-y-2.5 font-mono text-[10px] max-h-56 overflow-y-auto pr-1">
                {logs.map((log) => (
                  <div key={log.id} className="border-l-2 border-slate-800 pl-3 py-1 text-slate-450">
                    <div className="flex gap-2 items-center text-[9px] text-slate-500">
                      <span>{log.timestamp}</span>
                      <span className="uppercase text-[8px] px-1 bg-slate-900 border border-slate-850 text-slate-400 rounded">
                        {log.type}
                      </span>
                      <span className="text-[#e61e38] uppercase font-bold text-[8px]">{log.user}</span>
                    </div>
                    <p className="text-slate-350 font-sans mt-0.5 leading-snug">{log.message}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
          </>
        )}
      </main>

      {/* EMERGENCY INJECT OUTPOST FLOAT MODAL OVERLAY */}
      {injectingShopId && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 w-full max-w-sm shadow-2xl text-slate-200">
            <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
              <DollarSign className="text-amber-500" size={18} />
              Inject Regulatory Float
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Allocate emergency pre-paid balance float directly into selected partner station <strong>{retailers.find(r => r.id === injectingShopId)?.name}</strong>.
            </p>

            <form onSubmit={handleInjectFundsSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-450 mb-1">Deposit Amount (INR)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-xs font-bold text-slate-500">₹</span>
                  <input
                    type="number"
                    min="1"
                    max="100000"
                    required
                    value={injectAmount}
                    onChange={(e) => setInjectAmount(e.target.value)}
                    placeholder="e.g. 5000"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-6 pr-3 py-2.5 font-bold font-mono text-sm text-white focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {['1000', '5000', '10000'].map((val) => (
                  <button
                    key={'quick-inject-' + val}
                    type="button"
                    onClick={() => setInjectAmount(val)}
                    className="py-1 px-2.5 bg-slate-950 hover:bg-slate-850 rounded-lg text-xs font-mono font-bold border border-slate-850 hover:border-slate-700 text-slate-300"
                  >
                    + ₹{val}
                  </button>
                ))}
              </div>

              <div className="p-3 bg-amber-500/5 text-amber-500 rounded-xl border border-amber-500/10 text-[9px] font-bold uppercase tracking-wider flex items-center gap-2">
                <Check size={14} className="shrink-0" />
                <span>Supervisory authorization protocol. Transfers are irreversible.</span>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setInjectingShopId(null)}
                  className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-bold text-xs py-2 px-4 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs py-2 px-5 rounded-xl transition"
                >
                  Authorize Injection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW RETAIL OUTPOST AUTHORIZATION MODAL WINDOW */}
      {showAddStore && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 md:p-6 w-full max-w-sm md:max-w-md shadow-2xl text-slate-200 animate-scale-up">
            <h3 className="text-base font-bold text-white mb-1.5 flex items-center gap-2">
              <Plus className="text-amber-400" size={18} />
              Authorize New Partner Outpost
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Register a new Retail ID Terminal node in the Southern Sector. This installs authorized connection endpoints at selected grid coordinate lines.
            </p>

            <form onSubmit={handleRegisterNewStore} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Retail Store Name</label>
                  <input
                    type="text"
                    required
                    value={newStoreName}
                    onChange={(e) => setNewStoreName(e.target.value)}
                    placeholder="e.g. Apex Cell Link"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Representative / Manager</label>
                  <input
                    type="text"
                    required
                    value={newStoreOwner}
                    onChange={(e) => setNewStoreOwner(e.target.value)}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Terminal Phone ID</label>
                  <input
                    type="tel"
                    required
                    pattern="\d{10}"
                    value={newStorePhone}
                    onChange={(e) => setNewStorePhone(e.target.value)}
                    placeholder="10-Digit unique identifier"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 font-mono font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-400 mb-1">Starting Floating Balance (INR)</label>
                  <input
                    type="number"
                    min="500"
                    max="100000"
                    required
                    value={newStoreBalance}
                    onChange={(e) => setNewStoreBalance(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white font-mono font-bold focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              <div className="bg-slate-950 p-4 border border-slate-850 rounded-2xl">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Position Placement (X/Y)</span>
                  <span className="text-[9px] text-slate-500">Percentage grid layout (0 - 500)</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] font-mono text-slate-500">Horizontal X</label>
                    <input
                      type="number"
                      min="10"
                      max="480"
                      required
                      value={newStoreX}
                      onChange={(e) => setNewStoreX(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-350"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono text-slate-500">Vertical Y</label>
                    <input
                      type="number"
                      min="10"
                      max="480"
                      required
                      value={newStoreY}
                      onChange={(e) => setNewStoreY(Number(e.target.value))}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-slate-350"
                    />
                  </div>
                </div>
                <p className="text-[9px] font-semibold text-slate-500 mt-2">
                  Tip: You can relocate this store freely by selecting it on the visual map and pressing 'Move on Map'.
                </p>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddStore(false)}
                  className="bg-slate-850 hover:bg-slate-800 text-slate-300 font-bold text-xs py-2 px-4 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs py-2 px-6 rounded-xl transition flex items-center gap-1"
                >
                  Deploy Node Point
                  <ArrowRight size={13} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
