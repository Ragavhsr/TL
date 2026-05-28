/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Retailer, SIMActivation, TelecomPlan, Tower, ActivityLog } from './types';

export const INITIAL_RETAILERS: Retailer[] = [
  {
    id: '9876543210',
    name: 'South Circle Central Shoppe',
    owner: 'Ramesh Kumar',
    phone: '9876543210',
    balance: 4850.00,
    activations: 42,
    target: 60,
    x: 120,
    y: 280,
    status: 'online',
    lastActive: 'Just now'
  },
  {
    id: '8827361541',
    name: 'Apex Telecom & Connections',
    owner: 'Priyanka Sen',
    phone: '8827361541',
    balance: 1250.50,
    activations: 55,
    target: 50,
    x: 350,
    y: 160,
    status: 'online',
    lastActive: '3 mins ago'
  },
  {
    id: '7739182372',
    name: 'Vikas Digital Hub',
    owner: 'Vikas Patel',
    phone: '7739182372',
    balance: 85.00,
    activations: 18,
    target: 40,
    x: 220,
    y: 110,
    status: 'warn',
    lastActive: '12 mins ago'
  },
  {
    id: '6628193843',
    name: 'Metro Cellular Care',
    owner: 'Anjali Sharma',
    phone: '6628193843',
    balance: 2310.00,
    activations: 38,
    target: 45,
    x: 80,
    y: 140,
    status: 'online',
    lastActive: '1 hour ago'
  },
  {
    id: '5519283744',
    name: 'Royal Communication',
    owner: 'Mohammad Ali',
    phone: '5519283744',
    balance: 340.00,
    activations: 9,
    target: 30,
    x: 410,
    y: 350,
    status: 'offline',
    lastActive: 'Yesterday'
  },
  {
    id: '4491823745',
    name: 'Smart Solutions Retail',
    owner: 'Vikram Singh',
    phone: '4491823745',
    balance: 7120.00,
    activations: 76,
    target: 70,
    x: 260,
    y: 400,
    status: 'online',
    lastActive: '5 mins ago'
  }
];

export const TELECOM_PLANS: TelecomPlan[] = [
  {
    id: 'tp1',
    name: 'Unlimited 5G Super-Pack',
    price: 299,
    validity: '28 Days',
    data: '2 GB/Day (Unlimited 5G)',
    talktime: 'Truly Unlimited',
    category: 'Unlimited 5G'
  },
  {
    id: 'tp2',
    name: 'Premium Mega-Data Plus',
    price: 719,
    validity: '84 Days',
    data: '1.5 GB/Day + 10GB Bonus',
    talktime: 'Truly Unlimited',
    category: 'Popular'
  },
  {
    id: 'tp3',
    name: 'Annual Freedom Plan',
    price: 2999,
    validity: '365 Days',
    data: '2.5 GB/Day (Unlimited 5G)',
    talktime: 'Truly Unlimited',
    category: 'Popular'
  },
  {
    id: 'tp4',
    name: 'Budget Lifeline Recharge',
    price: 155,
    validity: '24 Days',
    data: '2 GB Total',
    talktime: 'Unlimited Calls',
    category: 'Value'
  },
  {
    id: 'tp5',
    name: 'Work-From-Home Addon',
    price: 121,
    validity: 'Active Plan Validity',
    data: '50 GB Bulk Data',
    talktime: 'Data Only',
    category: 'Data Only'
  },
  {
    id: 'tp6',
    name: 'Entertainment Booster',
    price: 349,
    validity: '28 Days',
    data: '2.5 GB/Day + Disney+ Hostar',
    talktime: 'Truly Unlimited',
    category: 'Unlimited 5G'
  }
];

export const INITIAL_TOWERS: Tower[] = [
  {
    id: 'T-SOUTH-1',
    name: 'Apex Mast-South A',
    x: 180,
    y: 190,
    range: 120,
    status: 'Operational',
    band: 'n78 (3.5GHz)'
  },
  {
    id: 'T-SOUTH-2',
    name: 'Metro Gantry Tower',
    x: 80,
    y: 80,
    range: 100,
    status: 'Operational',
    band: 'n258 (26GHz)'
  },
  {
    id: 'T-SOUTH-3',
    name: 'Highway Micro Cell',
    x: 320,
    y: 250,
    range: 140,
    status: 'Operational',
    band: 'n78 (3.5GHz)'
  },
  {
    id: 'T-SOUTH-4',
    name: 'Sector 5 Boundary Link',
    x: 450,
    y: 150,
    range: 110,
    status: 'Maintenance',
    band: 'n78 (3.5GHz)'
  }
];

export const INITIAL_ACTIVATIONS: SIMActivation[] = [
  {
    id: 'act-101',
    retailerId: '9994253240',
    customerName: 'Aarav Mehta',
    idType: 'Aadhaar / National ID',
    idNumber: 'XXXX-XXXX-8921',
    phoneNumber: '9870192837',
    simType: 'Standard 5G',
    activationDate: '2026-05-25 (14:32)',
    status: 'Active',
    planAmount: 299
  },
  {
    id: 'act-102',
    retailerId: '9994253240',
    customerName: 'Meera Nair',
    idType: 'Passport',
    idNumber: 'Z8712981',
    phoneNumber: '9120839485',
    simType: 'eSIM',
    activationDate: '2026-05-25 (10:15)',
    status: 'Pending KYC',
    planAmount: 719
  },
  {
    id: 'act-103',
    retailerId: '8827361541',
    customerName: 'Rohan Pillai',
    idType: 'National ID',
    idNumber: 'XXXX-XXXX-4531',
    phoneNumber: '9345617283',
    simType: 'Standard 5G',
    activationDate: '2026-05-24 (18:11)',
    status: 'Active',
    planAmount: 2999
  }
];

export const INITIAL_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    timestamp: '19:30',
    type: 'system',
    message: 'South Circle Node Central sync initialized successfully.',
    user: 'SYSTEM'
  },
  {
    id: 'log-2',
    timestamp: '19:15',
    type: 'topup',
    message: 'Shop Ramesh Kumar top-up request processed: ₹2000.',
    amount: 2000,
    user: 'TL_MANAGER'
  },
  {
    id: 'log-3',
    timestamp: '18:45',
    type: 'activation',
    message: 'New Standard 5G SIM activated for Aarav Mehta by shop 9994253240.',
    amount: 299,
    user: '9994253240'
  }
];
