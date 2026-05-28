/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum LoginType {
  RETAIL = 'RETAIL',
  TL = 'TL'
}

export interface Retailer {
  id: string;
  name: string;
  owner: string;
  phone: string;
  balance: number;
  activations: number;
  target: number;
  x: number; // grid position x (percentage or scale out of 500)
  y: number; // grid position y
  status: 'online' | 'offline' | 'warn';
  lastActive: string;
  shopPhoto?: string;
  shopLocationText?: string;
  googleMapLocation?: string;
}

export interface SIMActivation {
  id: string;
  retailerId: string;
  customerName: string;
  idType: string;
  idNumber: string;
  phoneNumber: string;
  simType: 'Standard 5G' | 'eSIM';
  activationDate: string;
  status: 'Active' | 'Pending KYC' | 'Rejected';
  planAmount: number;
}

export interface TelecomPlan {
  id: string;
  name: string;
  price: number;
  validity: string;
  data: string;
  talktime: string;
  category: 'Popular' | 'Unlimited 5G' | 'Value' | 'Data Only';
}

export interface Tower {
  id: string;
  name: string;
  x: number;
  y: number;
  range: number;
  status: 'Operational' | 'Maintenance' | 'Reduced Power';
  band: 'n78 (3.5GHz)' | 'n258 (26GHz)';
}

export interface ActivityLog {
  id: string;
  timestamp: string;
  type: 'activation' | 'recharge' | 'topup' | 'system' | 'alert';
  message: string;
  amount?: number;
  user: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  enableSoundAlerts: boolean;
  enableBrowserNotifications: boolean;
  smsReceipts: boolean;
  showTowerRanges: boolean;
  autoApproveKYC: boolean;
  terminalTimeout: number; // in minutes
}
