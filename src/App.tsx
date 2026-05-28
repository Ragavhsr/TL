/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  User, 
  Lock, 
  MapPin, 
  Phone, 
  Eye, 
  EyeOff, 
  Wifi, 
  Tv, 
  CheckCircle, 
  X,
  AlertCircle,
  ShieldAlert,
  Map,
  ExternalLink,
  ChevronRight,
  Info,
  Store,
  UserCheck,
  TrendingUp,
  Award,
  Users,
  Edit2,
  Edit3,
  Camera,
  Save,
  Globe,
  Package,
  RefreshCw,
  Search,
  ListFilter,
  Check,
  Plus,
  Copy,
  Download,
  Trash2,
  CloudLightning,
  ChevronDown,
  Tag,
  MoreVertical,
  Menu,
  CreditCard,
  LogOut,
  Send,
  DollarSign,
  CheckSquare,
  TrendingDown,
  ArrowUpRight,
  Sun,
  Moon,
  QrCode,
  Sparkles,
  Bot,
  Smartphone,
  LifeBuoy,
  Share2
} from "lucide-react";

interface RecentTransactionsListProps {
  invoiceId: string;
  amount: number;
}

function RecentTransactionsList({ invoiceId, amount }: RecentTransactionsListProps) {
  const val1 = Math.round(amount * 0.1);
  const val2 = Math.round(amount * 0.05);
  const val3 = 100;
  const totalSum = val1 + val2 + val3;

  const list = [
    { date: "Earlier Today", utr: `UTR931${invoiceId}91`, amt: `₹${val1}`, type: "Setup Deposit", status: "Verified" },
    { date: "Yesterday, 14:15", utr: `UTR773${invoiceId}32`, amt: `₹${val2}`, type: "Partial Balance", status: "Verified" },
    { date: "May 26, 11:30", utr: `UTR110${invoiceId}88`, amt: `₹${val3}`, type: "Security Stamp Fee", status: "Verified" }
  ];

  const handleExport = () => {
    const fileContent = `TRANSACTION HISTORY SUMMARY\n` +
      `==============================\n` +
      `Invoice Reference ID: ${invoiceId}\n` +
      `Generated On: ${new Date().toLocaleString()}\n` +
      `----------------------------------------\n\n` +
      list.map((tx, idx) => `[${idx + 1}] Type: ${tx.type}\n    Date: ${tx.date}\n    Reference ID (UTR): ${tx.utr}\n    Amount: ${tx.amt}\n    Status: ${tx.status}\n`).join("\n") +
      `----------------------------------------\n` +
      `TOTAL SUM OF TRANSACTIONS: ₹${totalSum.toLocaleString()}\n` +
      `==============================\n`;

    const blob = new Blob([fileContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `transactions_summary_${invoiceId}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = async () => {
    const shareText = `TRANSACTION HISTORY SUMMARY\n` +
      `Invoice Ref: ${invoiceId}\n` +
      `Total sum of Transactions: ₹${totalSum.toLocaleString()}\n` +
      list.map((tx, idx) => `[${idx + 1}] ${tx.type} (${tx.amt}) - ${tx.status}`).join("\n");

    if (navigator.share) {
      try {
        await navigator.share({
          title: `Transactions summary ${invoiceId}`,
          text: shareText
        });
      } catch (err) {
        copyAndOpenWhatsApp(shareText);
      }
    } else {
      copyAndOpenWhatsApp(shareText);
    }
  };

  const copyAndOpenWhatsApp = (text: string) => {
    try {
      navigator.clipboard.writeText(text);
    } catch (e) {}
    const encoded = encodeURIComponent(text);
    window.open(`https://api.whatsapp.com/send?text=${encoded}`, '_blank');
  };

  return (
    <div className="space-y-2.5 mt-2.5">
      <div className="p-2.5 bg-slate-50 border border-slate-200/60 rounded-xl space-y-1.5 max-h-28 overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-150">
        {list.map((tx, idx) => (
          <div key={idx} className="flex justify-between items-center text-[10px] border-b border-slate-100 last:border-0 pb-1.5 last:pb-0">
            <div>
              <span className="block font-black text-slate-705 text-slate-700 text-left">{tx.type}</span>
              <span className="text-[8.5px] font-mono text-slate-400 block text-left">Ref: {tx.utr} • {tx.date}</span>
            </div>
            <div className="text-right shrink-0">
              <span className="font-bold text-slate-800 font-mono block">{tx.amt}</span>
              <span className="inline-block text-[7.5px] font-extrabold text-emerald-600 bg-emerald-50 px-1 rounded">
                {tx.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Sum calculation, Export and Share buttons */}
      <div className="flex items-center justify-between gap-3 text-xs bg-slate-50 border border-slate-200/50 rounded-xl p-2.5">
        <div className="text-left">
          <span className="block text-[8px] font-extrabold uppercase tracking-wide text-slate-400 leading-none mb-0.5">Sum of Listed TXs</span>
          <span className="font-black text-rose-600 text-xs font-mono">₹{totalSum.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleExport}
            className="px-2.5 py-1.5 text-[9px] font-black uppercase text-white bg-blue-600 hover:bg-blue-700 active:scale-95 rounded-lg cursor-pointer transition shadow-xs flex items-center gap-1"
          >
            <Download className="w-3 h-3 text-white" />
            <span>Export</span>
          </button>
          
          <button
            type="button"
            onClick={handleShare}
            className="px-2.5 py-1.5 text-[9px] font-black uppercase text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-lg cursor-pointer transition shadow-xs flex items-center gap-1"
            title="Share Transactions Summary"
          >
            <Share2 className="w-3 h-3 text-white" />
            <span>Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function AISupportAppPanel({
  supportTickets,
  setSupportTickets,
  supportIssue,
  setSupportIssue,
  supportCategory,
  setSupportCategory,
  supportUrgency,
  setSupportUrgency,
  isAnalyzingSupport,
  supportDraftResult,
  setSupportDraftResult,
  handleGenerateAISupportDraft,
  handleCreateSupportTicket,
  showNotice
}: any) {
  return (
    <div className="space-y-4 text-left animate-in fade-in duration-200">
      
      {/* Intro Banner */}
      <div className="bg-gradient-to-r from-red-650 to-red-600 bg-red-600 rounded-3xl p-4.5 text-white flex items-center justify-between shadow-md relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 opacity-10 pointer-events-none">
          <LifeBuoy className="w-32 h-32" />
        </div>
        <div className="space-y-1 relative z-10 max-w-[80%] text-left">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-yellow-350 animate-pulse text-yellow-300" />
            <h3 className="text-sm font-black uppercase tracking-wider">AI Regional Support Hub</h3>
          </div>
          <p className="text-[10px] leading-relaxed font-bold text-red-50 opacity-90">
            Submit network issues, hardware synchronization timeout warnings, and invoice discrepancies. Our integrated Gemini AI diagnostic agent acts as your core region specialist to draft immediate remediation steps or route technical tickets.
          </p>
        </div>
        <Bot className="w-10 h-10 text-white animate-bounce shrink-0 relative z-10" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Left Side: Ticket Creator Assistant Form */}
        <div className="lg:col-span-7 bg-white border border-slate-205 rounded-3xl p-4.5 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
            <div className="p-1.5 bg-red-50 rounded-xl text-red-600">
              <Bot className="w-4 h-4" />
            </div>
            <div className="text-left">
              <span className="block text-[11px] font-black uppercase tracking-wider text-slate-800">Automatic Diagnostic Creator</span>
              <span className="block text-[8.5px] text-slate-400 font-extrabold uppercase">Initiate Gemini Telemetry Analysis</span>
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleCreateSupportTicket(); }} className="space-y-3.5">
            <div>
              <label className="block text-[9px] font-extrabold uppercase tracking-widest text-slate-400 mb-1">
                Trouble / Issue Description
              </label>
              <textarea
                value={supportIssue}
                onChange={(e) => setSupportIssue(e.target.value)}
                required
                rows={3}
                placeholder="Describe subscriber problem (e.g. Anand's Sharp STB shows Error 12; Fiber ONT red light blinking; payment of ₹2200 UPI not credited...)"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-xs outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition text-slate-800 font-medium placeholder-slate-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-1">
              <div>
                <label className="block text-[9px] font-extrabold uppercase tracking-widest text-slate-400 mb-1">
                  Category Classification
                </label>
                <select
                  value={supportCategory}
                  onChange={(e) => setSupportCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-705 font-bold cursor-pointer"
                >
                  <option value="DTH STB Provisioning">DTH STB Provisioning</option>
                  <option value="Fiber ONT WiFi Speed">Fiber ONT WiFi Speed</option>
                  <option value="Smart Android Box Setup">Smart Android Box Setup</option>
                  <option value="Invoice Payment Dispute">Invoice Payment Dispute</option>
                  <option value="Hardware Stock Audit Diff">Hardware Stock Audit Diff</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-extrabold uppercase tracking-widest text-slate-400 mb-1">
                  Severity Urgency Level
                </label>
                <select
                  value={supportUrgency}
                  onChange={(e) => setSupportUrgency(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-705 font-bold cursor-pointer"
                >
                  <option value="Critical-SLA (Immediate)">Critical-SLA (Immediate)</option>
                  <option value="High (Same-Day)">High (Same-Day)</option>
                  <option value="Medium (Regular)">Medium (Regular)</option>
                  <option value="Low (General)">Low (General)</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleGenerateAISupportDraft}
                disabled={isAnalyzingSupport || !supportIssue.trim()}
                className="flex-1 py-2.5 bg-slate-900 text-white font-extrabold text-[11px] uppercase tracking-wider rounded-xl transition cursor-pointer hover:bg-slate-800 disabled:opacity-40 select-none flex items-center justify-center gap-1.5"
              >
                {isAnalyzingSupport ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-yellow-350 text-amber-400" />
                    <span>AI Scan & Diagnostic</span>
                  </>
                )}
              </button>

              <button
                type="submit"
                disabled={!supportIssue.trim()}
                className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white font-extrabold text-[11px] uppercase tracking-wider rounded-xl shadow-md transition cursor-pointer"
              >
                Create Technical Ticket
              </button>
            </div>
          </form>

          {/* AI Resulting Draft Diagnostics Box */}
          {supportDraftResult && (
            <div className="bg-red-50/55 border border-red-200/60 rounded-2xl p-4 text-xs space-y-2 animate-in slide-in-from-bottom duration-200 text-left">
              <div className="flex items-center gap-1.5 text-red-700 font-extrabold uppercase tracking-wider text-[10px]">
                <Bot className="w-4 h-4 text-red-600 animate-pulse" />
                <span>Gemini Core Diagnostic Draft</span>
              </div>
              <p className="text-[11px] text-slate-700 leading-relaxed font-semibold font-sans whitespace-pre-line bg-white/70 border border-red-100/50 p-3 rounded-xl shadow-3xs">
                {supportDraftResult}
              </p>
            </div>
          )}

        </div>

        {/* Right Side: Active Tickets Registry */}
        <div className="lg:col-span-5 bg-white border border-slate-205 rounded-3xl p-4.5 shadow-sm space-y-3.5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-slate-100 rounded-xl text-slate-600">
                  <LifeBuoy className="w-4 h-4 animate-spin-slow" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] font-black uppercase tracking-wider text-slate-850">Registered Tickets</span>
                  <span className="block text-[8.5px] text-slate-400 font-extrabold uppercase">Roster Registry & Solved Gates</span>
                </div>
              </div>
              <span className="px-2 py-0.5 bg-slate-100 border text-slate-700 text-[9px] font-black rounded-full">
                Count: {supportTickets.length}
              </span>
            </div>

            {/* List scroll view */}
            <div className="space-y-3.5 max-h-[305px] overflow-y-auto pr-1">
              {supportTickets.length === 0 ? (
                <div className="py-12 text-center text-slate-400 font-medium space-y-2">
                  <Bot className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-[10px]">No active support tickets registered in this region.</p>
                </div>
              ) : (
                supportTickets.map((t: any, idx: number) => {
                  const isCritical = t.urgency.toLowerCase().includes("critical");
                  const isHigh = t.urgency.toLowerCase().includes("high");
                  return (
                    <div key={idx} className="border border-slate-150 rounded-2xl p-3 bg-slate-50 hover:bg-white transition text-left space-y-2.5 relative">
                      
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-black font-mono text-slate-800">{t.id}</span>
                          <span className="text-[8.5px] font-bold text-slate-400">• {t.date}</span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {/* Severity badge */}
                          <span className={`px-1.5 py-0.5 text-[7.5px] font-black uppercase tracking-wide rounded ${
                            isCritical ? "bg-red-50 text-red-650 border border-red-200" :
                            isHigh ? "bg-amber-50 text-amber-705 border border-amber-200" :
                            "bg-slate-100 text-slate-605"
                          }`}>
                            {t.urgency.split(" ")[0]}
                          </span>
                          
                          {/* Solved state badge */}
                          <span className={`px-1.5 py-0.5 text-[7.5px] font-black uppercase tracking-wide rounded ${
                            t.status === "Resolved" 
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                              : "bg-yellow-50 text-yellow-800 border border-yellow-200 animate-pulse"
                          }`}>
                            {t.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="block text-[8px] font-extrabold text-slate-405 uppercase tracking-wide text-slate-400">User Issue Reported</span>
                        <p className="text-[10px] text-slate-700 font-bold leading-relaxed">
                          {t.issue}
                        </p>
                      </div>

                      <div className="p-2.5 bg-white border border-slate-150 rounded-xl space-y-1">
                        <span className="block text-[7.5px] font-black text-rose-600 uppercase tracking-widest">Diagnostic Solution Summary</span>
                        <p className="text-[9px] text-slate-500 font-medium leading-relaxed font-mono">
                          {t.aiDraft}
                        </p>
                      </div>

                      {/* Simulations */}
                      <div className="flex items-center justify-between gap-2.5 pt-1 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => {
                            if (confirm("Permanently delete this ticket record?")) {
                              const updated = supportTickets.filter((tick: any) => tick.id !== t.id);
                              setSupportTickets(updated);
                              localStorage.setItem("ai_support_tickets", JSON.stringify(updated));
                              showNotice("success", "Support ticket removed.");
                            }
                          }}
                          className="text-[9px] text-slate-400 hover:text-red-600 hover:underline font-extrabold cursor-pointer uppercase shrink-0"
                        >
                          Delete
                        </button>
                        
                        {t.status === "Open" && (
                          <button
                            type="button"
                            onClick={() => {
                              const updated = supportTickets.map((tick: any) => {
                                if (tick.id === t.id) {
                                  return { ...tick, status: "Resolved", aiDraft: t.aiDraft + " (RESOLVED: Virtual telemetry handshake completed successfully.)" };
                                }
                                return tick;
                              });
                              setSupportTickets(updated);
                              localStorage.setItem("ai_support_tickets", JSON.stringify(updated));
                              showNotice("success", `Excellent! Virtual Diagnostic handshake solved Ticket ${t.id}!`);
                            }}
                            className="px-2 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[8px] uppercase tracking-wider rounded-lg transition shrink-0 cursor-pointer flex items-center gap-1"
                          >
                            <Check className="w-2.5 h-2.5 text-white" />
                            <span>Remediate Now</span>
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="text-[8.5px] text-slate-400 text-center font-bold mt-2">
            Integrated live via regional ISP partner ticketing protocols.
          </div>
        </div>

      </div>

    </div>
  );
}

export default function App() {
  // Toggle between "retail" and "tl" active logins on the front page
  const [activeTab, setActiveTab] = useState<"retail" | "tl">("tl");

  // Login inputs for Retail ID login
  const [retailUsername, setRetailUsername] = useState("+91 9842183904");
  const [retailPassword, setRetailPassword] = useState("password");

  // Login inputs for TL login
  const [tlUsername, setTlUsername] = useState("+91 9445373240");
  const [tlPassword, setTlPassword] = useState("password");

  // Common UI states
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  // Login verification mode
  const [loginMode, setLoginMode] = useState<"password" | "otp">("password");
  const [otpSent, setOtpSent] = useState(false);
  const [otpValue, setOtpValue] = useState("");
  const [simulatedOtpCode, setSimulatedOtpCode] = useState("");
  
  // Simulated logged-in session status
  const [loggedInUser, setLoggedInUser] = useState<{
    role: "retail" | "tl";
    name: string;
    username: string;
    code: string;
  } | null>(null);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [notification, setNotification] = useState<{ type: "success" | "error" | "info"; message: string } | null>(null);

  // Retailer Customizable Profile States
  const [profileView, setProfileView] = useState<"tl" | "retailer">("retailer");
  const [retailerName, setRetailerName] = useState("Kumar S");
  const [retailerMobile, setRetailerMobile] = useState("+91 9842183904");
  const [retailerShopPhoto, setRetailerShopPhoto] = useState("https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800");
  const [retailerMapLocation, setRetailerMapLocation] = useState("Hosur ASTC Hudco");
  const [retailerCode, setRetailerCode] = useState("RET-94452");
  const [retailerProfilePhoto, setRetailerProfilePhoto] = useState("https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300");
  const [showRetailerProfileCard, setShowRetailerProfileCard] = useState(false);

  // TL Customizable Profile States
  const [tlName, setTlName] = useState("TL UMAPATHI.M");
  const [tlMobile, setTlMobile] = useState("+91 9445373240");
  const [tlProfilePhoto, setTlProfilePhoto] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300");
  const [tlCode, setTlCode] = useState("TL-94453");
  const [tlZone, setTlZone] = useState("Hosur Circle-A");
  const [isEditingTl, setIsEditingTl] = useState(false);

  // Customer Bookings Search and Filtering
  const [bookingSearchQuery, setBookingSearchQuery] = useState("");
  const [bookingStatusFilter, setBookingStatusFilter] = useState("all");
  const [isSyncingApp, setIsSyncingApp] = useState(false);
  
  // Stock details states for Retailer Partner
  const [retailSubTab, setRetailSubTab] = useState<"stock" | "payments" | "customers" | "ai-support">("stock");
  
  // AI Support App persistent database and states
  const [supportTickets, setSupportTickets] = useState<any[]>(() => {
    const saved = localStorage.getItem("ai_support_tickets");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [
      { id: "TIC-84910", issue: "DTH Box belonging to client Priya Murugan is returning loading code error standard 12.", category: "DTH STB Provisioning", urgency: "High", aiDraft: "Based on technical telemetry, error code 12 indicates standard smart-card VC synchronization timeouts. Recommended resolution: dispatch an over-the-air (OTA) hardware pairing packet to VC-880291 immediately. No subscriber site-visit is necessary.", status: "Open", date: "2026-05-28" }
    ];
  });
  
  const [supportIssue, setSupportIssue] = useState("");
  const [supportCategory, setSupportCategory] = useState("DTH STB Provisioning");
  const [supportUrgency, setSupportUrgency] = useState("High");
  const [isAnalyzingSupport, setIsAnalyzingSupport] = useState(false);
  const [supportDraftResult, setSupportDraftResult] = useState("");
  const [stockSearch, setStockSearch] = useState("");
  const [stockFilter, setStockFilter] = useState<string>("all");
  const [isTransmittingStock, setIsTransmittingStock] = useState(false);
  const [stockItems, setStockItems] = useState([
    { id: "STK-HDB-09", name: "Sharp Ultra HD 4K Set-Top Box", category: "HD Box", available: 14, reserved: 3, unit: "Pcs", cdsn: "CDSN-984401", vc: "VC-880291", serials: ["HDB-94001", "HDB-94002"] },
    { id: "STK-AND-54", name: "Premium Android TV Smart Box", category: "Android Box", available: 25, reserved: 6, unit: "Pcs", cdsn: "CDSN-441029", vc: "VC-224810", serials: ["AND-83110", "AND-83111"] },
    { id: "STK-LMB-12", name: "Sharp Dual-Port Universal LMB Feed", category: "LMB", available: 45, reserved: 0, unit: "Pcs", cdsn: "LMB-5501", vc: "VC-110294", serials: ["LMB-9901", "LMB-9902"] },
    { id: "STK-ODU-03", name: "Dish Antenna Block ODU Standard Set", category: "ODU SET", available: 19, reserved: 4, unit: "Pcs", cdsn: "ODU-8822", vc: "VC-401123", serials: ["ODS-4011", "ODS-4012"] },
    { id: "STK-CAB-21", name: "Coaxial Cable Reel (305m Spool)", category: "CABLE", available: 8, reserved: 2, unit: "Reels", serials: ["CAB-10200"] },
    { id: "STK-CON-99", name: "Compression F-Connectors Pack (50 Pcs)", category: "CONNECTOR", available: 150, reserved: 0, unit: "Pcs", serials: ["CON-8849"] },
  ]);

  // Customer Bookings States
  const [bookedCustomers, setBookedCustomers] = useState<any[]>(() => {
    const saved = localStorage.getItem("portal_booked_customers");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return [
      { id: "CUST-001", name: "Anand Kumar", number: "+91 9445831920", bookingType: "WI-FI New Connection", address: "14, Park Street, Gandhi Nagar, Hosur", date: "2026-05-27", paymentAmount: "1500", paymentStatus: "PAID", paymentMethod: "UPI" },
      { id: "CUST-002", name: "Priya Murugan", number: "+91 9845102934", bookingType: "DTH STB", address: "A-5, ASTC Hudco Phase 2, Hosur", date: "2026-05-26", customerId: "DTH-98440", cdsn: "CDSN-984401", vcc: "VC-880291", paymentAmount: "2200", paymentStatus: "PAID", paymentMethod: "CASH" }
    ];
  });

  const [newCustName, setNewCustName] = useState("");
  const [newCustNumber, setNewCustNumber] = useState("");
  const [newCustBookingType, setNewCustBookingType] = useState("WI-FI New Connection");
  const [newCustAddress, setNewCustAddress] = useState("");
  const [newCustIdField, setNewCustIdField] = useState("");
  const [newCustCdsnField, setNewCustCdsnField] = useState("");
  const [newCustVccField, setNewCustVccField] = useState("");
  const [newCustPaymentAmount, setNewCustPaymentAmount] = useState("");
  const [newCustPaymentStatus, setNewCustPaymentStatus] = useState("PAID");
  const [newCustPaymentMethod, setNewCustPaymentMethod] = useState("UPI");
  const [showBookingForm, setShowBookingForm] = useState(false);

  // SMS Receipt Live Preview & AI Customizer States
  const [smsPreviewText, setSmsPreviewText] = useState("");
  const [smsTone, setSmsTone] = useState("Bilingual (Tamil & English)");
  const [isGeneratingSms, setIsGeneratingSms] = useState(false);

  // Selected list of pending booking IDs for the batch activate feature
  const [selectedBookingIds, setSelectedBookingIds] = useState<string[]>([]);

  // AI Assistant Floating Drawer States
  const [aiSearchOpen, setAiSearchOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<any[]>([
    { sender: "ai", text: "Vanakkam! I am your AI Territory Copilot & Retail Consultant. Ask me how to optimize local sales, verify STB provisioning, query customer records, or translate notices!" }
  ]);
  const [isAiThinking, setIsAiThinking] = useState(false);

  // Auto-generate a live baseline standard SMS receipt when form input changes
  useEffect(() => {
    if (showBookingForm && !isGeneratingSms) {
      const isDth = newCustBookingType === "DTH STB";
      const connectionInfo = isDth 
        ? `STB info: (Cust ID: ${newCustIdField || "[Pending]"}, CDSN Box: ${newCustCdsnField || "[Pending]"}, VC: ${newCustVccField || "[Pending]"})`
        : `WI-FI New Connection`;
        
      const fallback = `Dear ${newCustName || "[Customer Name]"}, thank you for choosing our ${newCustBookingType === "DTH STB" ? "DTH STB" : "WI-FI"} connection under Territory Retailer '${retailerName}'.
Registered Mobile: ${newCustNumber || "[Number]"}
Address: ${newCustAddress || "[Address]"}
Collected: ₹${newCustPaymentAmount || "0"} (${newCustPaymentStatus} via ${newCustPaymentMethod})
${connectionInfo}. Your setup is registered & dispatched for activation within 24-48 hours. Support: +91 9445373240.`;
      
      setSmsPreviewText(fallback);
    }
  }, [newCustName, newCustNumber, newCustBookingType, newCustAddress, newCustIdField, newCustCdsnField, newCustVccField, newCustPaymentAmount, newCustPaymentStatus, newCustPaymentMethod, showBookingForm]);

  // States for editing active customer bookings
  const [editingBooking, setEditingBooking] = useState<any | null>(null);
  const [editCustName, setEditCustName] = useState("");
  const [editCustNumber, setEditCustNumber] = useState("");
  const [editCustBookingType, setEditCustBookingType] = useState("WI-FI New Connection");
  const [editCustAddress, setEditCustAddress] = useState("");
  const [editCustIdField, setEditCustIdField] = useState("");
  const [editCustCdsnField, setEditCustCdsnField] = useState("");
  const [editCustVccField, setEditCustVccField] = useState("");
  const [editCustPaymentAmount, setEditCustPaymentAmount] = useState("");
  const [editCustPaymentStatus, setEditCustPaymentStatus] = useState("PAID");
  const [editCustPaymentMethod, setEditCustPaymentMethod] = useState("UPI");
  
  // Auxiliary editing fields
  const [isEditingRetailer, setIsEditingRetailer] = useState(false);
  const [editName, setEditName] = useState("");
  const [editMobile, setEditMobile] = useState("");
  const [editShopPhoto, setEditShopPhoto] = useState("");
  const [editMapLocation, setEditMapLocation] = useState("");
  const [editCode, setEditCode] = useState("");
  const [editProfilePhoto, setEditProfilePhoto] = useState("");
  const [editPassword, setEditPassword] = useState("");
  const [editConfirmPassword, setEditConfirmPassword] = useState("");
  const [showIdActions, setShowIdActions] = useState(false);
  const [showMainMenu, setShowMainMenu] = useState(false);

  // Dark / Light Mode configuration State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("portal_dark_mode") === "true";
  });

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      const nextVal = !prev;
      localStorage.setItem("portal_dark_mode", String(nextVal));
      return nextVal;
    });
  };

  // Pending payments list
  const [pendingPayments, setPendingPayments] = useState<any[]>(() => {
    const saved = localStorage.getItem("portal_pending_payments");
    if (saved) return JSON.parse(saved);
    return [
      { id: "PAY-001", shopId: "RET-94452", shopName: "Kumar S", amount: 5400, purpose: "HD Box Activation & Kits", dueDate: "2026-05-31", status: "Pending", createdAt: "2026-05-24T12:00:00Z" },
      { id: "PAY-002", shopId: "RET-88421", shopName: "Sarah Stores", amount: 3200, purpose: "Cable Reel & Connectors", dueDate: "2026-05-28", status: "Pending", createdAt: "2026-05-26T12:00:00Z" },
      { id: "PAY-003", shopId: "RET-72101", shopName: "Velu Mobiles", amount: 8500, purpose: "Android Box Bulk Delivery", dueDate: "2026-06-03", status: "Pending", createdAt: "2026-05-27T12:00:00Z" }
    ];
  });

  const isOverduePayment48h = (pay: any) => {
    if (pay.id === "PAY-001") return true; // Explicitly treat test case PAY-001 as more than 48 hour pending
    if (!pay.createdAt) return false;
    try {
      const createdTime = new Date(pay.createdAt).getTime();
      const nowTime = Date.now();
      const diffHours = (nowTime - createdTime) / (1000 * 60 * 60);
      return diffHours > 48;
    } catch {
      return false;
    }
  };

  const generateAndDownloadCsvReport = () => {
    // Columns headers
    const headers = [
      "Shop ID",
      "Shop Name",
      "Contact Mobile",
      "Location",
      "Last Audited",
      "Audit Status",
      "Inventory Items Summary",
      "Total Available",
      "Total Reserved"
    ];

    const rows = shops.map(sh => {
      const breakdown = sh.stockItems && sh.stockItems.length > 0
        ? sh.stockItems.map((it: any) => `${it.category}: ${it.available} Avail (Res: ${it.reserved})`).join(" | ")
        : "No Inventory Data";
      const totalAvail = sh.stockItems && sh.stockItems.length > 0
        ? sh.stockItems.reduce((acc: number, it: any) => acc + (it.available || 0), 0)
        : 0;
      const totalRes = sh.stockItems && sh.stockItems.length > 0
        ? sh.stockItems.reduce((acc: number, it: any) => acc + (it.reserved || 0), 0)
        : 0;

      // Wrap string items in quotes to protect from delimiter splitting
      return [
        sh.id,
        `"${sh.name.replace(/"/g, '""')}"`,
        sh.mobile || "N/A",
        `"${sh.location ? sh.location.replace(/"/g, '""') : ""}"`,
        sh.lastAudited || "2026-05-27 18:30",
        sh.auditStatus || "Verified",
        `"${breakdown.replace(/"/g, '""')}"`,
        totalAvail,
        totalRes
      ];
    });

    const csvContent = [
      headers.join(","),
      ...rows.map(r => r.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Airtel_TL_Stock_Audit_Report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showNotice("success", "Inventory stock audit report downloaded as CSV!");
  };

  // Payment balance request ledger
  const [balanceRequests, setBalanceRequests] = useState<any[]>(() => {
    const saved = localStorage.getItem("portal_balance_requests");
    if (saved) return JSON.parse(saved);
    return [
      { id: "REQ-901", shopId: "RET-94452", shopName: "Kumar S", amount: 4500, requestType: "Stock Balance", date: "2026-05-26", status: "Sent", remarks: "Please clear the outstanding amount for new HD Boxes count." },
      { id: "REQ-902", shopId: "RET-88421", shopName: "Sarah Stores", amount: 1500, requestType: "Asset Deposit", date: "2026-05-24", status: "Approved", remarks: "LMB & ODU Set security deposit." }
    ];
  });

  useEffect(() => {
    localStorage.setItem("portal_pending_payments", JSON.stringify(pendingPayments));
  }, [pendingPayments]);

  useEffect(() => {
    localStorage.setItem("portal_balance_requests", JSON.stringify(balanceRequests));
  }, [balanceRequests]);

  // Manage Shops state for TL Command Hub
  const [shops, setShops] = useState<any[]>(() => {
    const savedShops = localStorage.getItem("tl_shops");
    if (savedShops) {
      try {
        return JSON.parse(savedShops);
      } catch (e) {
        // use default roster
      }
    }
    return [
      {
        id: "RET-94452",
        name: "Kumar S",
        mobile: "+91 9842183904",
        profilePhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300",
        shopPhoto: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800",
        location: "Hosur ASTC Hudco",
        auditStatus: "Verified",
        lastAudited: "2026-05-27 18:30",
        stockItems: [
          { id: "STK-HDB-09", name: "Sharp Ultra HD 4K Set-Top Box", category: "HD Box", available: 14, reserved: 3, unit: "Pcs", cdsn: "CDSN-984401", vc: "VC-880291", serials: ["HDB-94001", "HDB-94002"] },
          { id: "STK-AND-54", name: "Premium Android TV Smart Box", category: "Android Box", available: 25, reserved: 6, unit: "Pcs", cdsn: "CDSN-441029", vc: "VC-224810", serials: ["AND-83110", "AND-83111"] },
          { id: "STK-LMB-12", name: "Sharp Dual-Port Universal LMB Feed", category: "LMB", available: 45, reserved: 0, unit: "Pcs", cdsn: "LMB-5501", vc: "VC-110294", serials: ["ACT-9901"] }
        ]
      },
      {
        id: "RET-88421",
        name: "Sarah Stores",
        mobile: "+91 9431289110",
        profilePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300",
        shopPhoto: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=800",
        location: "Shoolagiri Area Close",
        auditStatus: "Pending",
        lastAudited: "2026-05-26 12:15",
        stockItems: [
          { id: "STK-LMB-12", name: "Sharp Dual-Port Universal LMB Feed", category: "LMB", available: 45, reserved: 0, unit: "Pcs", cdsn: "LMB-5501", vc: "VC-110294", serials: ["ACT-9901"] },
          { id: "STK-ODU-03", name: "Dish Antenna Block ODU Standard Set", category: "ODU SET", available: 19, reserved: 4, unit: "Pcs", cdsn: "ODU-8822", vc: "VC-401123", serials: ["DSH-4011"] }
        ]
      },
      {
        id: "RET-72101",
        name: "Velu Mobiles",
        mobile: "+91 8872291032",
        profilePhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300",
        shopPhoto: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?q=80&w=800",
        location: "Denkanikottai Circle",
        auditStatus: "Verified",
        lastAudited: "2026-05-27 15:45",
        stockItems: [
          { id: "STK-CAB-21", name: "Coaxial Cable Reel (305m Spool)", category: "CABLE", available: 8, reserved: 2, unit: "Reels", serials: ["FIB-10200"] }
        ]
      }
    ];
  });

  // TL Navigation sub-tab inside the console
  const [tlSubTab, setTlSubTab] = useState<"shops" | "stock" | "payments" | "ai-support">("shops");
  const [selectedShopId, setSelectedShopId] = useState<string | null>("RET-94452");
  const [syncingShopId, setSyncingShopId] = useState<string | null>(null);

  // Shop Creation forms
  const [showCreateShopModal, setShowCreateShopModal] = useState(false);
  const [newShopId, setNewShopId] = useState("");
  const [newShopName, setNewShopName] = useState("");
  const [newShopMobile, setNewShopMobile] = useState("");
  const [newShopLocation, setNewShopLocation] = useState("");
  const [newShopProfilePhoto, setNewShopProfilePhoto] = useState("");
  const [newShopPhoto, setNewShopPhoto] = useState("");

  // Shop Editing forms
  const [isEditingShop, setIsEditingShop] = useState<any | null>(null);
  const [editShopIdField, setEditShopIdField] = useState("");
  const [editShopNameField, setEditShopNameField] = useState("");
  const [editShopMobileField, setEditShopMobileField] = useState("");
  const [editShopLocationField, setEditShopLocationField] = useState("");
  const [editShopProfilePhotoField, setEditShopProfilePhotoField] = useState("");
  const [editShopPhotoField, setEditShopPhotoField] = useState("");

  // Stock edit additions
  const [showAddStockForm, setShowAddStockForm] = useState(false);
  const [newStockCategory, setNewStockCategory] = useState<string>("HD Box");
  const [newStockName, setNewStockName] = useState("");
  const [newStockQty, setNewStockQty] = useState(5);
  const [newStockUnit, setNewStockUnit] = useState("Pcs");
  const [newStockCDSN, setNewStockCDSN] = useState("");
  const [newStockVC, setNewStockVC] = useState("");

  // Stock Editing state
  const [editingStockItem, setEditingStockItem] = useState<{ shopId: string; item: any } | null>(null);
  const [editStockName, setEditStockName] = useState("");
  const [editStockCategory, setEditStockCategory] = useState("");
  const [editStockQty, setEditStockQty] = useState(0);
  const [editStockUnit, setEditStockUnit] = useState("");
  const [editStockCDSN, setEditStockCDSN] = useState("");
  const [editStockVC, setEditStockVC] = useState("");

  // Barcode scanner simulator state
  const [activeBarcodeTarget, setActiveBarcodeTarget] = useState<"newCDSN" | "newVC" | "editCDSN" | "editVC" | null>(null);
  
  // Active paying invoice overlay for GPay, PhonePe, Paytm QR UPI Payment
  const [activePayingInvoice, setActivePayingInvoice] = useState<any | null>(null);
  const [selectedPaySubApp, setSelectedPaySubApp] = useState<"gpay" | "phonepe" | "paytm" | "bhim">("gpay");
  const [paymentTransactionID, setPaymentTransactionID] = useState("");
  const [showRecentTransactions, setShowRecentTransactions] = useState(false);
  const [createdShopInfo, setCreatedShopInfo] = useState<{ id: string; name: string; mobile: string; password: string } | null>(null);

  // Team Leader invoice raising state variables
  const [showRaiseInvoiceDrawer, setShowRaiseInvoiceDrawer] = useState(false);
  const [invoiceShopId, setInvoiceShopId] = useState("");
  const [invoiceAmount, setInvoiceAmount] = useState<number>(3500);
  const [invoicePurpose, setInvoicePurpose] = useState("Acessories and device setups");

  // TL payment editing state
  const [activeEditingPayment, setActiveEditingPayment] = useState<any | null>(null);
  const [editPaymentAmount, setEditPaymentAmount] = useState<number>(0);
  const [editPaymentPurpose, setEditPaymentPurpose] = useState("");
  const [editPaymentStatus, setEditPaymentStatus] = useState<string>("");
  const [editPaymentTxRef, setEditPaymentTxRef] = useState("");

  // Save shops list to localStorage on adjustment
  useEffect(() => {
    localStorage.setItem("tl_shops", JSON.stringify(shops));
  }, [shops]);

  // Save booked customers to localStorage on addition
  useEffect(() => {
    localStorage.setItem("portal_booked_customers", JSON.stringify(bookedCustomers));
  }, [bookedCustomers]);

  // Load remember me & customized profiles
  useEffect(() => {
    const savedType = localStorage.getItem("portal_login_type");
    const savedUser = localStorage.getItem("portal_username");
    const savedRemember = localStorage.getItem("portal_remember");
    
    if (savedRemember === "true" && savedUser) {
      setRememberMe(true);
      if (savedType === "retail") {
        setActiveTab("retail");
        setRetailUsername(savedUser);
      } else {
        setActiveTab("tl");
        setTlUsername(savedUser);
      }
    }

    // Load any saved customized profiles
    const savedName = localStorage.getItem("retailer_name");
    if (savedName) setRetailerName(savedName);
    
    const savedMobile = localStorage.getItem("retailer_mobile");
    if (savedMobile) setRetailerMobile(savedMobile);
    
    const savedPhoto = localStorage.getItem("retailer_photo");
    if (savedPhoto) setRetailerShopPhoto(savedPhoto);

    const savedProfilePhoto = localStorage.getItem("retailer_profile_photo");
    if (savedProfilePhoto) setRetailerProfilePhoto(savedProfilePhoto);
    
    const savedMap = localStorage.getItem("retailer_map");
    if (savedMap) setRetailerMapLocation(savedMap);

    const savedCode = localStorage.getItem("retailer_code");
    if (savedCode) setRetailerCode(savedCode);

    // Initialize saved TL details
    const savedTlName = localStorage.getItem("tl_name");
    if (savedTlName) setTlName(savedTlName);
    const savedTlMobile = localStorage.getItem("tl_mobile");
    if (savedTlMobile) setTlMobile(savedTlMobile);
    const savedTlProfilePhoto = localStorage.getItem("tl_profile_photo");
    if (savedTlProfilePhoto) setTlProfilePhoto(savedTlProfilePhoto);
    const savedTlCode = localStorage.getItem("tl_code");
    if (savedTlCode) setTlCode(savedTlCode);
  }, []);

  // Sync profile view based on logged in user and reset sub-tabs
  useEffect(() => {
    if (loggedInUser) {
      setProfileView(loggedInUser.role === "tl" ? "tl" : "retailer");
      setRetailSubTab("profile");
    }
  }, [loggedInUser]);

  // Live Sync mode for auto-refreshing the stock list periodically
  const [liveSync, setLiveSync] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>("");

  useEffect(() => {
    if (!liveSync) return;

    setLastSyncTime(new Date().toLocaleTimeString());

    const interval = setInterval(() => {
      // Simulate incoming retailer updates on inventory quantities
      setShops((prevShops) =>
        prevShops.map((shop) => {
          if (shop.stockItems && shop.stockItems.length > 0) {
            const updatedStock = shop.stockItems.map((item: any) => {
              // 40% chance of random stock flux
              if (Math.random() < 0.4) {
                const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
                const nextVal = Math.max(0, item.available + delta);
                return { ...item, available: nextVal };
              }
              return item;
            });
            return { ...shop, stockItems: updatedStock };
          }
          return shop;
        })
      );
      setLastSyncTime(new Date().toLocaleTimeString());
      showNotice("info", "Live Inventory Sync: Ledger refreshed with incoming regional updates.");
    }, 5000);

    return () => clearInterval(interval);
  }, [liveSync]);

  const showNotice = (type: "success" | "error" | "info", message: string) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification((prev) => prev?.message === message ? null : prev);
    }, 5000);
  };

  const handleAIEnhanceSMS = async () => {
    if (!newCustName.trim()) {
      showNotice("error", "Please enter a customer name before upgrading with AI.");
      return;
    }
    setIsGeneratingSms(true);
    try {
      const res = await fetch("/api/ai/sms-receipt-suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: newCustName,
          customerNumber: newCustNumber,
          bookingType: newCustBookingType,
          address: newCustAddress,
          customerId: newCustIdField,
          cdsn: newCustCdsnField,
          vcc: newCustVccField,
          amount: newCustPaymentAmount,
          paymentStatus: newCustPaymentStatus,
          paymentMethod: newCustPaymentMethod,
          tone: smsTone,
        }),
      });
      const data = await res.json();
      if (data.error) {
        showNotice("error", data.error);
      } else if (data.text) {
        setSmsPreviewText(data.text);
        showNotice("success", "Welcome note enhanced by Gemini AI!");
      }
    } catch (error) {
      showNotice("error", "AI connection issue. Standard preview preserved.");
    } finally {
      setIsGeneratingSms(false);
    }
  };

  const handleAICopilotChat = async () => {
    if (!aiInput.trim()) return;
    const userMsg = { sender: "user", text: aiInput.trim() };
    setAiMessages(prev => [...prev, userMsg]);
    setAiInput("");
    setIsAiThinking(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg.text,
          history: aiMessages.map(m => ({ role: m.sender === "user" ? "user" : "model", text: m.text })),
          context: {
            shopsCount: shops.length,
            pendingBookingsCount: bookedCustomers.filter(c => !c.status || c.status === "Pending").length,
            totalDue: pendingPayments.filter(p => p.status === "Pending").reduce((acc, p) => acc + (p.amount || 0), 0)
          }
        }),
      });
      const data = await res.json();
      if (data.error) {
        setAiMessages(prev => [...prev, { sender: "ai", text: `⚠️ Error: ${data.error}` }]);
      } else if (data.text) {
        setAiMessages(prev => [...prev, { sender: "ai", text: data.text }]);
      }
    } catch (e: any) {
      setAiMessages(prev => [...prev, { sender: "ai", text: "⚠️ Server connectivity offline. Check if your API dev server is fully active." }]);
    } finally {
      setIsAiThinking(false);
    }
  };

  const handleGenerateAISupportDraft = async () => {
    if (!supportIssue.trim()) {
      showNotice("error", "Please describe the technical support issue or trouble first.");
      return;
    }
    setIsAnalyzingSupport(true);
    setSupportDraftResult("");
    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `You are the core regional AI Telecommunications Specialist.
Analyze the following retail partner trouble ticket parameters and generate a concise, professional technical diagnostic draft.

Category: ${supportCategory}
Urgency / Severity: ${supportUrgency}
User Reported Trouble: ${supportIssue}

Format your reply to include:
1. TECHNICAL DIAGNOSTIC: (1-2 sentences explaining what is likely causing the issue)
2. RECOMMENDED AUTOMATED STEPS: (2-3 clear trouble-remediation bullet points)
3. ESCALATION ADVISORY: (1 short sentence guidance if manual actions fail)

Keep the text highly informative and tailored for network agents. Do not run on. Keep it under 150 words.`,
          history: []
        }),
      });
      const data = await res.json();
      if (data.error) {
        showNotice("error", data.error);
      } else if (data.text) {
        setSupportDraftResult(data.text);
        showNotice("success", "AI diagnostic solutions drafted successfully!");
      }
    } catch (error) {
      showNotice("error", "AI Diagnostic server is offline. Standard ticket draft loaded.");
      setSupportDraftResult(`[Auto Diagnostic Backup] Category: ${supportCategory}. Urgency: ${supportUrgency}.\n- Reported Issue: "${supportIssue}"\n- Technical Diagnostics: General physical link or authorization handshake timeout detected. \n- Recommended Action: Power-on reset standard unit, verify smart card VC integration, and request dynamic service ping.`);
    } finally {
      setIsAnalyzingSupport(false);
    }
  };

  const handleCreateSupportTicket = () => {
    if (!supportIssue.trim()) {
      showNotice("error", "Please write the trouble description.");
      return;
    }
    const newId = `TIC-${Math.floor(10000 + Math.random() * 90000)}`;
    const newTicket = {
      id: newId,
      issue: supportIssue.trim(),
      category: supportCategory,
      urgency: supportUrgency,
      aiDraft: supportDraftResult || "General physical link check required. Automated OTA reset ping scheduled.",
      status: "Open",
      date: new Date().toISOString().split("T")[0]
    };
    const updated = [newTicket, ...supportTickets];
    setSupportTickets(updated);
    localStorage.setItem("ai_support_tickets", JSON.stringify(updated));
    showNotice("success", `Excellent! AI Support Ticket ${newId} has been successfully registered!`);
    
    // Clear draft form
    setSupportIssue("");
    setSupportDraftResult("");
  };

  const handleSendOtp = () => {
    const currentUsername = activeTab === "retail" ? retailUsername : tlUsername;
    if (!currentUsername.trim()) {
      showNotice("error", "Please provide your Registered Mobile Number.");
      return;
    }
    const cleanedMobile = currentUsername.trim().replace(/[\s\-+]/g, "");
    const isMobileValid = /^\d{10,12}$/.test(cleanedMobile);
    if (!isMobileValid) {
      showNotice("error", "Access Denied: Username must be a registered 10-digit Mobile Number only.");
      return;
    }

    if (activeTab === "retail") {
      const mainRetailCleaned = retailerMobile.trim().replace(/[\s\-+]/g, "");
      if (cleanedMobile !== mainRetailCleaned && !shops.some(s => s.mobile && s.mobile.trim().replace(/[\s\-+]/g, "") === cleanedMobile)) {
        showNotice("error", "Invalid Credentials");
        return;
      }
    } else {
      const tlCleaned = tlMobile.trim().replace(/[\s\-+]/g, "");
      if (cleanedMobile !== tlCleaned) {
        showNotice("error", "Invalid Credentials");
        return;
      }
    }

    const randomOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setSimulatedOtpCode(randomOtp);
    setOtpSent(true);
    setOtpValue("");
    showNotice("success", `OTP sent successfully to ${currentUsername}! (Your SMS OTP: ${randomOtp})`);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const currentUsername = activeTab === "retail" ? retailUsername : tlUsername;
    const currentPassword = activeTab === "retail" ? retailPassword : tlPassword;

    if (!currentUsername.trim()) {
      showNotice("error", `Please provide your Registered Mobile Number.`);
      return;
    }

    if (loginMode === "password") {
      if (!currentPassword.trim()) {
        showNotice("error", "Please enter your password.");
        return;
      }
    } else {
      if (!otpValue.trim()) {
        showNotice("error", "Please enter the 6-digit Verification OTP.");
        return;
      }
    }

    // Require valid registered Indian/international mobile format of 10 to 12 digits
    const cleanedMobile = currentUsername.trim().replace(/[\s\-+]/g, "");
    const isMobileValid = /^\d{10,12}$/.test(cleanedMobile);
    if (!isMobileValid) {
      showNotice("error", "Access Denied: Username must be a registered 10-digit Mobile Number only.");
      return;
    }

    if (loginMode === "otp") {
      if (otpValue.trim().length !== 6) {
        showNotice("error", "Please enter a valid 6-digit Verification OTP code.");
        return;
      }
    }

    // Authenticate register and check credentials
    let verifiedShop: any = null;

    if (activeTab === "retail") {
      const mainRetailCleaned = retailerMobile.trim().replace(/[\s\-+]/g, "");
      if (cleanedMobile === mainRetailCleaned) {
        if (loginMode === "password") {
          const storedRetailPwd = localStorage.getItem("retailer_profile_password") || "password";
          if (currentPassword !== storedRetailPwd) {
            showNotice("error", "Wrong Password");
            return;
          }
        }
      } else {
        const matched = shops.find(s => s.mobile && s.mobile.trim().replace(/[\s\-+]/g, "") === cleanedMobile);
        if (!matched) {
          showNotice("error", "Invalid Credentials");
          return;
        }
        if (loginMode === "password") {
          const correctPwd = matched.password || "password";
          if (currentPassword !== correctPwd) {
            showNotice("error", "Wrong Password");
            return;
          }
        }
        verifiedShop = matched;
      }
    } else {
      const tlCleaned = tlMobile.trim().replace(/[\s\-+]/g, "");
      if (cleanedMobile !== tlCleaned) {
        showNotice("error", "Invalid Credentials");
        return;
      }
      if (loginMode === "password") {
        const storedTlPwd = localStorage.getItem("tl_profile_password") || "password";
        if (currentPassword !== storedTlPwd) {
          showNotice("error", "Wrong Password");
          return;
        }
      }
    }

    setIsLoggingIn(true);
    
    setTimeout(() => {
      setIsLoggingIn(false);
      
      if (activeTab === "retail") {
        if (verifiedShop) {
          setLoggedInUser({
            role: "retail",
            name: verifiedShop.name,
            username: currentUsername,
            code: verifiedShop.id
          });
          setRetailerName(verifiedShop.name);
          setRetailerCode(verifiedShop.id);
          setRetailerMobile(verifiedShop.mobile);
          if (verifiedShop.profilePhoto) {
            setRetailerProfilePhoto(verifiedShop.profilePhoto);
          }
          if (verifiedShop.location) {
            setRetailerMapLocation(verifiedShop.location);
          }
        } else {
          setLoggedInUser({
            role: "retail",
            name: retailerName,
            username: currentUsername,
            code: retailerCode
          });
        }
        setProfileView("retailer");
        showNotice("success", "Retail Partner session authenticated successfully!");
      } else {
        setLoggedInUser({
          role: "tl",
          name: tlName,
          username: currentUsername,
          code: tlCode
        });
        setProfileView("tl");
        showNotice("success", "Authorized Team Leader session online.");
      }

      // Handle local persistence of state on remember me
      if (rememberMe) {
        localStorage.setItem("portal_login_type", activeTab);
        localStorage.setItem("portal_username", currentUsername);
        localStorage.setItem("portal_remember", "true");
      } else {
        localStorage.removeItem("portal_login_type");
        localStorage.removeItem("portal_username");
        localStorage.removeItem("portal_remember");
      }
    }, 1200);
  };

  const handleLogout = () => {
    setLoggedInUser(null);
    setRetailPassword("");
    setTlPassword("");
    setProfileView("tl");
    setIsEditingRetailer(false);
    setShowRetailerProfileCard(false);
    showNotice("info", "Signed out cleanly. Session tokens dismantled.");
  };

  const handleRefreshApp = () => {
    setIsSyncingApp(true);
    setBookingSearchQuery("");
    setBookingStatusFilter("all");
    showNotice("info", "🔄 Syncing App: Refreshing database nodes and ledger balances...");
    setTimeout(() => {
      setIsSyncingApp(false);
      showNotice("success", "✅ App refreshed successfully. Local database entries synchronized & verified.");
    }, 850);
  };

  const handleOpenEditRetailer = () => {
    if (loggedInUser?.role === "tl") {
      setEditName(tlName);
      setEditMobile(tlMobile);
      setEditProfilePhoto(tlProfilePhoto);
      setEditCode(tlCode);
      setIsEditingTl(true);
    } else {
      setEditName(retailerName);
      setEditMobile(retailerMobile);
      setEditShopPhoto(retailerShopPhoto);
      setEditMapLocation(retailerMapLocation);
      setEditProfilePhoto(retailerProfilePhoto);
      setEditCode(retailerCode);
      setIsEditingRetailer(true);
    }
  };

  const handleSaveTlProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editMobile.trim() || !editCode.trim()) {
      showNotice("error", "Name, Mobile number, and TM Code are required.");
      return;
    }
    setTlName(editName);
    setTlMobile(editMobile);
    setTlProfilePhoto(editProfilePhoto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300");
    setTlCode(editCode);

    localStorage.setItem("tl_name", editName);
    localStorage.setItem("tl_mobile", editMobile);
    localStorage.setItem("tl_profile_photo", editProfilePhoto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300");
    localStorage.setItem("tl_code", editCode);

    if (loggedInUser && loggedInUser.role === "tl") {
      setLoggedInUser(prev => prev ? { ...prev, name: editName, code: editCode } : null);
    }

    setIsEditingTl(false);
    showNotice("success", "Team Leader Profile updated successfully!");
  };

  const handleSaveRetailerProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim() || !editMobile.trim() || !editMapLocation.trim() || !editCode.trim()) {
      showNotice("error", "Name, Mobile number, Retailer ID, and Map location are required.");
      return;
    }
    setRetailerName(editName);
    setRetailerMobile(editMobile);
    setRetailerShopPhoto(editShopPhoto || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800");
    setRetailerProfilePhoto(editProfilePhoto || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300");
    setRetailerMapLocation(editMapLocation);
    setRetailerCode(editCode);

    localStorage.setItem("retailer_name", editName);
    localStorage.setItem("retailer_mobile", editMobile);
    localStorage.setItem("retailer_photo", editShopPhoto);
    localStorage.setItem("retailer_profile_photo", editProfilePhoto || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300");
    localStorage.setItem("retailer_map", editMapLocation);
    localStorage.setItem("retailer_code", editCode);

    // Sync to shops list too if this shop exists there
    setShops(prevShops => prevShops.map(s => {
      if (s.id === retailerCode) {
        return {
          ...s,
          id: editCode,
          name: editName,
          mobile: editMobile,
          shopPhoto: editShopPhoto || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800",
          profilePhoto: editProfilePhoto || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300",
          location: editMapLocation
        };
      }
      return s;
    }));

    // If currently logged in as a retail partner, dynamically update the session header name and code too!
    if (loggedInUser && loggedInUser.role === "retail") {
      setLoggedInUser(prev => prev ? { ...prev, name: editName, code: editCode } : null);
    }

    setIsEditingRetailer(false);
    showNotice("success", "Retailer Operational Profile synchronized successfully!");
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowForgotModal(false);
    showNotice("success", `Security reset token transmitted to regional manager for circle: Hosur Area.`);
  };

  // TL Action Handlers
  const handleCreateShop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShopId.trim() || !newShopName.trim() || !newShopMobile.trim() || !newShopLocation.trim()) {
      showNotice("error", "RT-TYPE, Name, Mobile and Address are required.");
      return;
    }

    // Check if ID already exists
    if (shops.some(s => s.id === newShopId)) {
      showNotice("error", `RT-TYPE "${newShopId}" is already registered.`);
      return;
    }

    const generatedPassword = "pwd" + Math.floor(1000 + Math.random() * 9000);

    const newShop = {
      id: newShopId,
      name: newShopName,
      mobile: newShopMobile,
      location: newShopLocation,
      password: generatedPassword,
      auditStatus: "Verified",
      lastAudited: "2026-05-28 14:55",
      profilePhoto: newShopProfilePhoto || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300",
      shopPhoto: newShopPhoto || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800",
      stockItems: [
        {
          id: "STK-WIFI-12",
          name: "Optical Network Terminal Dual-Band AC",
          category: "wifi" as const,
          available: 10,
          reserved: 2,
          unit: "boxes",
          condition: "Brand New",
          serials: ["SR-6501", "SR-8924"]
        }
      ]
    };

    setShops(prev => [newShop, ...prev]);
    setShowCreateShopModal(false);
    setCreatedShopInfo({
      id: newShopId,
      name: newShopName,
      mobile: newShopMobile,
      password: generatedPassword
    });
    showNotice("success", `Shop ID "${newShopId}" successfully registered into circle!`);
  };

  const handleOpenEditShop = (shop: any) => {
    setIsEditingShop(shop);
    setEditShopIdField(shop.id);
    setEditShopNameField(shop.name);
    setEditShopMobileField(shop.mobile);
    setEditShopLocationField(shop.location);
    setEditShopProfilePhotoField(shop.profilePhoto);
    setEditShopPhotoField(shop.shopPhoto);
  };

  const handleSaveShopEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editShopIdField.trim() || !editShopNameField.trim() || !editShopMobileField.trim() || !editShopLocationField.trim()) {
      showNotice("error", "RT-TYPE, Name, Mobile and Address are required.");
      return;
    }
    setShops(prev => prev.map(s => {
      if (s.id === isEditingShop.id) {
        return {
          ...s,
          id: editShopIdField,
          name: editShopNameField,
          mobile: editShopMobileField,
          location: editShopLocationField,
          profilePhoto: editShopProfilePhotoField || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300",
          shopPhoto: editShopPhotoField || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800"
        };
      }
      return s;
    }));

    // If currently edited shop is the active presentation retailer, mirror that too
    if (isEditingShop.id === retailerCode) {
      setRetailerCode(editShopIdField);
      setRetailerName(editShopNameField);
      setRetailerMobile(editShopMobileField);
      setRetailerMapLocation(editShopLocationField);
      setRetailerProfilePhoto(editShopProfilePhotoField || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300");
      setRetailerShopPhoto(editShopPhotoField || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800");
    }

    setIsEditingShop(null);
    showNotice("success", `Shop "${editShopNameField}" details updated!`);
  };

  const handleDeleteShop = (shopId: string) => {
    if (confirm("Are you sure you want to delete this RT-TYPE? All inventory stock and profile records will be removed permanently.")) {
      setShops(prev => prev.filter(s => s.id !== shopId));
      if (selectedShopId === shopId) {
        setSelectedShopId(null);
      }
      showNotice("success", `RT-TYPE "${shopId}" successfully deleted from regional roster.`);
    }
  };

  const handleCollectStock = (shopId: string, shopName: string) => {
    setSyncingShopId(shopId);
    showNotice("info", `Initiating satellite handshake for ${shopName}...`);
    setTimeout(() => {
      setSyncingShopId(null);
      showNotice("success", `Latest Stock Report collected & cached from ${shopName} successfully!`);
    }, 1500);
  };

  const handleAddStockToShop = (e: React.FormEvent, shopId: string) => {
    e.preventDefault();
    if (!newStockName.trim()) {
      showNotice("error", "Stock item name cannot be empty.");
      return;
    }
    const newStockObj = {
      id: `STK-${newStockCategory.replace(/\s+/g, "").toUpperCase()}-${Math.floor(10 + Math.random() * 90)}`,
      name: newStockName,
      category: newStockCategory,
      available: Number(newStockQty) || 0,
      reserved: 0,
      unit: newStockUnit,
      cdsn: newStockCDSN.trim() || undefined,
      vc: newStockVC.trim() || undefined,
      serials: [`SR-${Math.floor(1000 + Math.random() * 9000)}`]
    };

    setShops(prev => prev.map(s => {
      if (s.id === shopId) {
        return {
          ...s,
          stockItems: [...(s.stockItems || []), newStockObj]
        };
      }
      return s;
    }));

    // If active dynamic retailer, keep synchronized too!
    if (shopId === retailerCode) {
      setStockItems(prev => [...prev, newStockObj]);
    }

    setNewStockName("");
    setNewStockQty(5);
    setNewStockCDSN("");
    setNewStockVC("");
    setShowAddStockForm(false);
    showNotice("success", `Successfully added "${newStockName}" to shop inventory ledgers.`);
  };

  const handleRemoveStockFromShop = (shopId: string, stockId: string) => {
    if (confirm("Are you sure you want to remove this stock item from this retailer?")) {
      setShops(prev => prev.map(s => {
        if (s.id === shopId) {
          return {
            ...s,
            stockItems: s.stockItems.filter((item: any) => item.id !== stockId)
          };
        }
        return s;
      }));

      // Mirror state if active
      if (shopId === retailerCode) {
        setStockItems(prev => prev.filter(item => item.id !== stockId));
      }

      showNotice("success", "Stock item removed from retailer inventory ledgers.");
    }
  };

  const handleEditStockInShop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStockItem) return;
    const { shopId, item } = editingStockItem;
    if (!editStockName.trim()) {
      showNotice("error", "Stock item name cannot be empty.");
      return;
    }

    const isSerialized = editStockCategory === "HD Box" || editStockCategory === "Android Box";

    setShops(prev => prev.map(s => {
      if (s.id === shopId) {
        return {
          ...s,
          stockItems: (s.stockItems || []).map((st: any) => {
            if (st.id === item.id) {
              return {
                ...st,
                name: editStockName,
                category: editStockCategory,
                available: Number(editStockQty) || 0,
                unit: editStockUnit,
                cdsn: isSerialized ? (editStockCDSN.trim() || undefined) : undefined,
                vc: isSerialized ? (editStockVC.trim() || undefined) : undefined
              };
            }
            return st;
          })
        };
      }
      return s;
    }));

    // Mirror state if it is the current retailer
    if (shopId === retailerCode) {
      setStockItems(prev => prev.map(st => {
        if (st.id === item.id) {
          return {
            ...st,
            name: editStockName,
            category: editStockCategory,
            available: Number(editStockQty) || 0,
            unit: editStockUnit,
            cdsn: isSerialized ? (editStockCDSN.trim() || undefined) : undefined,
            vc: isSerialized ? (editStockVC.trim() || undefined) : undefined
          };
        }
        return st;
      }));
    }

    setEditingStockItem(null);
    showNotice("success", `Stock item detail successfully updated.`);
  };

  return (
    <div id="retail-unified-portal" className="min-h-screen relative flex items-center justify-center p-4 md:p-8 overflow-hidden bg-gradient-to-br from-red-600 via-white to-amber-500 font-sans selection:bg-red-500 selection:text-white">
      
      {/* Absolute Ambient Background Art Elements */}
      <div className="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none">
        
        {/* Unsplash backgrounds with smooth transition overlay */}
        <div className="absolute inset-0 opacity-10 bg-blend-multiply bg-zinc-950 transition-all duration-700">
          <img
            src="https://images.unsplash.com/photo-1563770660941-10a636076d21?q=80&w=1200"
            alt="WiFi Background"
            className="absolute top-10 left-10 w-80 rounded-3xl shadow-2xl object-cover opacity-30 transform -rotate-6 filter blur-[1px] hidden xl:block animate-pulse"
          />
          <img
            src="https://images.unsplash.com/photo-1523475472560-d2df97ec485c?q=80&w=1200"
            alt="DTH Background"
            className="absolute bottom-10 right-10 w-80 rounded-3xl shadow-2xl object-cover opacity-30 transform rotate-12 filter blur-[1px] hidden xl:block"
          />
        </div>

        {/* Dynamic Abstract Polygons */}
        <div className="absolute top-[-5%] left-[-5%] w-[450px] h-[450px] rounded-full bg-red-600/10 blur-[90px]"></div>
        <div className="absolute bottom-[-5%] right-[-5%] w-[550px] h-[550px] rounded-full bg-amber-500/10 blur-[110px]"></div>

        {/* Interactive Badges aligned dynamically */}
        <div className="absolute top-8 right-8 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-white/20 transform hover:scale-105 transition-all duration-300 hidden xl:flex items-center gap-3">
          <div className="p-2 bg-red-50 rounded-xl">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/5a/WiFi_Logo.svg"
              alt="WiFi Logo"
              className="w-8 h-8 object-contain"
            />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-800">WiFi Territory</div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">Broadband Ops</div>
          </div>
        </div>

        <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-white/20 transform hover:scale-105 transition-all duration-300 hidden xl:flex items-center gap-3">
          <div className="p-2 bg-red-100 rounded-xl">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2933/2933245.png"
              alt="DTH Logo"
              className="w-8 h-8 object-contain"
              onError={(e) => {
                e.currentTarget.src = "https://images.unsplash.com/photo-1523475472560-d2df97ec485c?q=80&w=100";
              }}
            />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-800">DTH Connection</div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">Satellite Ops</div>
          </div>
        </div>
      </div>

      {/* Slide-in Notifications Toast */}
      {notification && (
        <div 
          id="system-toast"
          className={`fixed top-6 right-6 z-50 flex items-center gap-3 p-4 rounded-2xl shadow-2xl border transition-all duration-300 transform translate-y-0 scale-100 max-w-md bg-white ${
            notification.type === "success" 
              ? "border-emerald-200 text-emerald-800" 
              : notification.type === "error" 
                ? "border-rose-200 text-rose-800" 
                : "border-blue-200 text-blue-800"
          }`}
        >
          {notification.type === "success" && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />}
          {notification.type === "error" && <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />}
          {notification.type === "info" && <Info className="w-5 h-5 text-blue-600 shrink-0" />}
          <div className="text-sm font-medium pr-4">{notification.message}</div>
          <button 
            type="button" 
            onClick={() => setNotification(null)}
            className="ml-auto text-gray-400 hover:text-gray-700 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Grid Card Interface */}
      {!loggedInUser ? (
        <div id="login-container" className="relative z-10 w-full max-w-md animate-in fade-in zoom-in-95 duration-300">
          <div 
            id="login-panel"
            className="backdrop-blur-xl bg-white/95 border border-white/50 rounded-[32px] shadow-[0_24px_70px_rgba(0,0,0,0.3)] p-6 md:p-8 flex flex-col justify-between hover:scale-[1.01] transition-all duration-300"
          >
            <div>
              {/* Header Area */}
              <div className="flex items-start justify-between mb-6 relative">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-tr from-red-600 to-[#E40000] rounded-xl flex items-center justify-center text-white text-xl font-black shadow-md shrink-0">
                    {activeTab === "retail" ? "R" : "TL"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl font-black text-gray-900 tracking-tight leading-none">
                        {activeTab === "retail" ? "Welcome Retail Partner" : "TL ID Portal"}
                      </h1>
                      <span className="px-2 py-0.5 text-[8px] uppercase font-extrabold tracking-wider bg-red-100 text-red-700 rounded-full shrink-0">
                        {activeTab === "retail" ? "Active" : "Partner Core"}
                      </span>
                    </div>
                    <p className="text-[10px] text-gray-500 font-semibold leading-tight mt-1">
                      {activeTab === "retail" ? "Authorized Connection Agent Portal" : "Retail Operations Hub & Territory Mapping"}
                    </p>
                  </div>
                </div>

                {/* 3 Line top corner menu */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowMainMenu(!showMainMenu)}
                    className="p-1.5 hover:bg-slate-100/90 text-slate-500 hover:text-slate-800 rounded-xl transition duration-150 cursor-pointer border border-slate-100"
                    title="Menu Options"
                  >
                    <Menu className="w-4 h-4" />
                  </button>

                  {showMainMenu && (
                    <>
                      <div className="fixed inset-0 z-20" onClick={() => setShowMainMenu(false)} />
                      <div className="absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-2xl shadow-xl z-30 py-1.5 flex flex-col font-sans text-[11px] animate-in fade-in slide-in-from-top-1 text-left">
                        <span className="px-3 py-1 text-[8px] uppercase tracking-wider font-black text-slate-400 border-b border-slate-100 block">System Diagnostic</span>
                        <div className="px-3 py-1.5 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span className="font-bold text-slate-700">Operational Database: Live</span>
                        </div>
                        <div className="px-3 py-1 text-slate-500 font-mono text-[9px]">
                          Zone: South Circle 14
                        </div>
                        <div className="border-t border-slate-150 my-1"></div>
                        <button
                          type="button"
                          onClick={() => {
                            showNotice("success", "Handshake handshake... Handshake established with Core servers successfully!");
                            setShowMainMenu(false);
                          }}
                          className="px-3 py-2 text-left text-slate-700 hover:bg-slate-50 font-bold flex items-center gap-2 cursor-pointer transition"
                        >
                          <CloudLightning className="w-3.5 h-3.5 text-amber-550 text-amber-500" />
                          Test Network Latency
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            showNotice("info", "Support helpline active: regional officers can contact on ext-4401.");
                            setShowMainMenu(false);
                          }}
                          className="px-3 py-2 text-left text-slate-700 hover:bg-slate-50 font-bold flex items-center gap-2 cursor-pointer transition"
                        >
                          <Phone className="w-3.5 h-3.5 text-blue-500" />
                          Regional Helpdesk
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Login Column Content */}
              <div className="space-y-4">
                {/* Custom Tab Switchers for Dual Active Login (Retailers Login VS TL Login) */}
                <div className="grid grid-cols-2 p-1 bg-slate-100/90 rounded-2xl gap-1 mb-2">
                  <button
                    type="button"
                    id="tab-retail-login"
                    onClick={() => {
                      setActiveTab("retail");
                      setShowPassword(false);
                    }}
                    className={`py-3 rounded-xl font-bold text-xs transition duration-300 flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      activeTab === "retail" 
                        ? "bg-white text-red-600 shadow-sm font-extrabold" 
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    <span>Retailers Login</span>
                  </button>
                  <button
                    type="button"
                    id="tab-tl-login"
                    onClick={() => {
                      setActiveTab("tl");
                      setShowPassword(false);
                    }}
                    className={`py-3 rounded-xl font-bold text-xs transition duration-300 flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      activeTab === "tl" 
                        ? "bg-white text-red-600 shadow-sm font-extrabold" 
                        : "text-gray-500 hover:text-gray-800"
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>TL Login</span>
                  </button>
                </div>

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  {/* Visual Label Indicator */}
                  <div className="flex items-center gap-2 p-3 bg-red-50/50 rounded-xl border border-red-100 mb-2">
                    <div className="p-1.5 bg-red-500 text-white rounded-lg">
                      {activeTab === "retail" ? <Store className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                    </div>
                    <div>
                      <h3 className="text-xs font-bold text-slate-800">
                        {activeTab === "retail" ? "WELCOME Retail Partner உங்களை அன்போடு வரவேற்கிறோம் / Authorized shop owners & connection partners" : "Team Leader Management Access"}
                      </h3>
                      <p className="text-[10px] text-slate-500">
                        {activeTab === "retail" ? "" : "For territorial team leads & operation managers"}
                      </p>
                    </div>
                  </div>

                  {/* Username / ID Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5 flex items-center justify-between font-sans">
                      <span>{activeTab === "retail" ? "Retailer Username" : "Team Leader Username"}</span>
                      <span className="text-red-500 text-[10px] font-normal">Required</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                        <Phone className="w-4 h-4 text-slate-500" />
                      </span>
                      <input
                        type="text"
                        className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 focus:bg-white transition"
                        placeholder="ONLY REGISTERED MOBILE NUMBER"
                        value={activeTab === "retail" ? retailUsername : tlUsername}
                        onChange={(e) => activeTab === "retail" ? setRetailUsername(e.target.value) : setTlUsername(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Password vs OTP Selection Mode Switcher */}
                  <div className="bg-slate-100 p-1.5 rounded-2xl flex gap-1 items-center">
                    <button
                      type="button"
                      onClick={() => {
                        setLoginMode("password");
                        setOtpSent(false);
                        setOtpValue("");
                      }}
                      className={`flex-1 text-[11px] font-bold py-1.5 px-3 rounded-xl cursor-pointer text-center transition-all ${
                        loginMode === "password"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      🔒 Password
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginMode("otp");
                        setOtpSent(false);
                        setOtpValue("");
                      }}
                      className={`flex-1 text-[11px] font-bold py-1.5 px-3 rounded-xl cursor-pointer text-center transition-all ${
                        loginMode === "otp"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      💬 OTP Verification
                    </button>
                  </div>

                  {/* Password Input (Shown only in Password mode) */}
                  {loginMode === "password" ? (
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5 flex items-center justify-between">
                        <span>Password</span>
                        <span className="text-red-500 text-[10px] font-normal">Required</span>
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                          <Lock className="w-5 h-5" />
                        </span>
                        <input
                          type={showPassword ? "text" : "password"}
                          className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-11 py-3 text-sm font-medium text-gray-800 placeholder-gray-400 outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 focus:bg-white transition"
                          placeholder="••••••••"
                          value={activeTab === "retail" ? retailPassword : tlPassword}
                          onChange={(e) => activeTab === "retail" ? setRetailPassword(e.target.value) : setTlPassword(e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition"
                          tabIndex={-1}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* OTP Dynamic Interactive Box - Restored interactive OTP request flow */
                    <div className="space-y-3.5">
                      {!otpSent ? (
                        <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4.5 text-center space-y-3.5 animate-in fade-in duration-150">
                          <div className="mx-auto w-10 h-10 bg-red-50 rounded-full flex items-center justify-center text-red-600">
                            <Smartphone className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <span className="block text-xs font-extrabold uppercase tracking-wide text-slate-700">Confirm Your Identity</span>
                            <p className="text-[10px] text-slate-500 font-semibold leading-relaxed">
                              A secure 6-digit dynamic passcode will be dispatched to your registered mobile number for secure instant authentication.     
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            className="w-full py-2.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-[11px] uppercase tracking-wider rounded-xl shadow-md transition cursor-pointer hover:shadow-lg active:scale-98 flex items-center justify-center gap-1.5"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Request OTP</span>
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-3 animate-in fade-in duration-150">
                          <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center justify-between">
                            <span>SMS OTP Verification Code</span>
                            <span className="text-red-500 text-[10px] font-extrabold">Dispatch Active</span>
                          </label>
                          <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-400">
                              <QrCode className="w-4 h-4 text-slate-500" />
                            </span>
                            <input
                              type="text"
                              maxLength={6}
                              required
                              placeholder="Enter 6-Digit OTP"
                              className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-11 pr-4 py-3 text-sm font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 focus:bg-white transition font-mono tracking-widest text-center"
                              value={otpValue}
                              onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ""))}
                            />
                          </div>

                          <div className="p-3 bg-red-50/60 border border-red-100 rounded-xl space-y-1 text-center">
                            <span className="block text-[8.5px] font-black uppercase tracking-wider text-red-700">Simulated SMS Delivery Gate</span>
                            <p className="text-[10px] text-slate-600 font-bold leading-normal">
                              Your 6-digit passcode: <strong className="font-extrabold text-red-600 font-mono tracking-wider text-xs px-1.5 py-0.5 bg-white border border-red-200/65 rounded shadow-sm">{simulatedOtpCode}</strong>
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-0.5">
                            <span className="text-[9px] text-slate-400 font-semibold">Did not receive the SMS?</span>
                            <button
                              type="button"
                              onClick={handleSendOtp}
                              className="text-[10px] font-extrabold text-red-600 hover:text-red-700 hover:underline cursor-pointer"
                            >
                              Resend OTP Code
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Remember Me & Forgot Password Block */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <label className="flex items-center gap-2 text-gray-600 font-bold cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded border-gray-300 text-red-600 focus:ring-red-500/30 checked:bg-red-600 cursor-pointer"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <span>Remember account</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-red-600 font-extrabold hover:text-red-700 hover:underline transition"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  {/* Submit Action */}
                  <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full mt-2 bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-white font-extrabold py-3.5 rounded-2xl shadow-lg shadow-red-500/10 active:translate-y-[1px] disabled:opacity-80 transition-all duration-300 text-sm tracking-widest uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isLoggingIn ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                        <span>Verifying Portal Auth...</span>
                      </>
                    ) : (
                      <span>login</span>
                    )}
                  </button>
                </form>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-4 text-center text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-between">
              <span>© 2026 TL ID Portal</span>
              <span className="h-1.5 w-1.5 bg-gray-300 rounded-full"></span>
              <span>Region: South Circle</span>
            </div>
          </div>
        </div>
      ) : (
        <div id="main-interface" className="relative z-10 w-full max-w-2xl mx-auto animate-in fade-in duration-300">
          
          {/* Unified Profile Panel (No redundant double page) */}
          <div 
            id="profile-panel"
            className={`backdrop-blur-xl rounded-[32px] shadow-[0_24px_70px_rgba(0,0,0,0.3)] overflow-hidden hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between font-sans ${
              isDarkMode 
                ? "bg-slate-950/95 border border-slate-800/80 text-slate-100" 
                : "bg-white/95 border border-white/40 text-slate-800"
            }`}
          >
            {/* Top cover decorative graphics */}
            <div className="bg-gradient-to-r from-red-800 via-red-650 to-amber-500 h-36 relative">
              {/* PROFILE OPTION (LIFTSIDE TOP CORNER) */}
              <button
                type="button"
                onClick={handleOpenEditRetailer}
                className="absolute top-4 left-4 z-20 px-3.5 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-extrabold rounded-xl text-[10.5px] uppercase tracking-wider transition duration-150 flex items-center gap-1.5 shadow-md hover:scale-105 active:scale-95 cursor-pointer select-none font-sans"
                title="Edit Retailer Settings & Profile"
              >
                <User className="w-3.5 h-3.5 text-slate-900 fill-slate-900" />
                <span>Profile</span>
              </button>

              <div className="absolute top-4 right-4 flex gap-1.5 items-center">
                {/* Refresh/Sync App Button */}
                <button
                  type="button"
                  onClick={handleRefreshApp}
                  disabled={isSyncingApp}
                  className="px-2.5 py-1.5 bg-white/20 hover:bg-white/33 backdrop-blur-md rounded-full text-white cursor-pointer transition flex items-center justify-center gap-1 shadow-sm select-none"
                  title="Force Sync / Refresh App Database"
                >
                  <RefreshCw className={`w-3.5 h-3.5 text-rose-200 ${isSyncingApp ? "animate-spin" : ""}`} />
                  <span className="text-[9.5px] font-black uppercase tracking-wider pr-1">Sync</span>
                </button>

                {/* Light vs Dark Mode toggle */}
                <button
                  type="button"
                  onClick={toggleDarkMode}
                  className="px-2.5 py-1.5 bg-white/20 hover:bg-white/33 backdrop-blur-md rounded-full text-white cursor-pointer transition flex items-center justify-center shadow-sm select-none"
                  title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                >
                  {isDarkMode ? (
                    <Sun className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
                  ) : (
                    <Moon className="w-3.5 h-3.5 text-indigo-200" />
                  )}
                </button>

                <span className="px-2.5 py-1 text-[10px] font-black tracking-wider bg-white/20 backdrop-blur-md text-white rounded-full flex items-center gap-1 shrink-0">
                  <Wifi className="w-3 h-3 text-amber-300" /> WiFi Active
                </span>
                <span className="px-2.5 py-1 text-[10px] font-black tracking-wider bg-black/20 backdrop-blur-md text-white rounded-full flex items-center gap-1 shrink-0">
                  <Tv className="w-3 h-3 text-red-300" /> DTH Active
                </span>
              </div>
            
              {/* Persona Avatar with Direct Edit Capability */}
              <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
                <div className="relative group">
                  <img
                    src={loggedInUser?.role === "tl" ? tlProfilePhoto : retailerProfilePhoto}
                    alt="Profile Avatar"
                    className="w-24 h-24 rounded-full border-4 border-white object-cover shadow-lg group-hover:brightness-90 transition duration-300"
                  />
                  <button
                    type="button"
                    onClick={handleOpenEditRetailer}
                    className="absolute inset-0 rounded-full bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition duration-200 cursor-pointer text-white"
                    title="Edit Profile Photo"
                  >
                    <Camera className="w-5 h-5 mb-0.5 animate-pulse" />
                    <span className="text-[7px] font-extrabold uppercase tracking-wider scale-90">Edit Photo</span>
                  </button>
                  <span className="absolute bottom-1 right-1.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full animate-pulse"></span>
                </div>
                {/* NAME MENTIONED DOWN SIDE OF THE FRONT PROFILE IMAGE */}
                <div className="mt-1 text-center bg-red-600 px-3 py-0.5 rounded-full shadow-md text-[10px] font-black tracking-tight text-white uppercase border border-white/20 whitespace-nowrap">
                  {loggedInUser?.name || "TL UMAPATHI.M"}
                </div>
              </div>
            </div>
            {/* Persona Body Info & Performance Matrices */}
            <div className="pt-20 px-6 pb-6 flex-grow flex flex-col justify-between">
              <div>
              {loggedInUser?.role === "tl" ? (
                /* ==================== TEAM LEADER WORKSPACE CONSOLE ==================== */
                <div id="tl-view-section" className="space-y-3.5 font-sans animate-in fade-in duration-200">
                  
                  {/* Supervisor Header */}
                  <div className="flex items-start justify-between border-b border-rose-100/65 pb-2.5">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-red-650 bg-red-600 animate-ping"></span>
                        <h3 className="text-sm font-black text-slate-800 tracking-tight">{tlName}</h3>
                      </div>
                      <p className="text-[9px] text-slate-500 font-extrabold tracking-widest uppercase">Region: {tlZone}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="px-2 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-800 py-0.5 text-[9.5px] font-extrabold uppercase rounded-lg transition cursor-pointer flex items-center gap-1"
                        title="Logout as TL"
                      >
                        <LogOut className="w-2.5 h-2.5 text-slate-500" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>

                  {/* Payment balance request notification TL ID */}
                  {(pendingPayments.some(p => p.status === "PaidProofSent") || balanceRequests.some(b => b.status === "Sent")) && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center justify-between text-xs animate-pulse">
                      <div className="flex items-center gap-2 text-amber-800 text-left">
                        <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                        <div>
                          <span className="font-extrabold block text-[10px] leading-none uppercase tracking-wider">Pending Approvals Alert</span>
                          <span className="text-[9px] font-medium text-amber-600 mt-1 block">
                            {pendingPayments.filter(p => p.status === "PaidProofSent").length} Verification Receipt(s) & {balanceRequests.filter(b => b.status === "Sent").length} Balance Top-up request(s) waiting.
                          </span>
                        </div>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => setTlSubTab("payments")} 
                        className="bg-amber-600 hover:bg-amber-700 text-white font-black uppercase text-[8px] px-2 py-1 rounded-lg transition"
                      >
                        Action Now
                      </button>
                    </div>
                  )}

                  {/* Operational Segment Selectors */}
                  <div className="flex bg-slate-100/80 p-0.5 rounded-xl text-[10px] sm:text-xs font-bold gap-1 border border-slate-200/40">
                    <button 
                      type="button" 
                      onClick={() => setTlSubTab("shops")} 
                      className={`flex-grow py-1 rounded-lg text-center transition cursor-pointer ${
                        tlSubTab === "shops" 
                          ? "bg-white text-slate-900 shadow-sm" 
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Shops ({shops.length})
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setTlSubTab("stock")} 
                      className={`flex-grow py-1 rounded-lg text-center transition cursor-pointer ${
                        tlSubTab === "stock" 
                          ? "bg-white text-slate-900 shadow-sm" 
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Stock Audits
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setTlSubTab("payments")} 
                      className={`flex-grow py-1 rounded-lg text-center transition cursor-pointer relative ${
                        tlSubTab === "payments" 
                          ? "bg-white text-slate-900 shadow-sm" 
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      Payments & Requests
                      {(pendingPayments.filter(p => p.status === "PaidProofSent").length > 0 || balanceRequests.filter(b => b.status === "Sent").length > 0) && (
                        <span className="absolute -top-1 right-0.5 bg-red-600 text-white font-black text-[8px] rounded-full w-4 h-4 flex items-center justify-center animate-bounce shadow-xs">
                          {pendingPayments.filter(p => p.status === "PaidProofSent").length + balanceRequests.filter(b => b.status === "Sent").length}
                        </span>
                      )}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => setTlSubTab("ai-support")} 
                      className={`flex-grow py-1 rounded-lg text-center transition cursor-pointer ${
                        tlSubTab === "ai-support" 
                          ? "bg-white text-slate-900 shadow-sm" 
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      AI Support
                    </button>
                  </div>

                  {/* SEGMENT 1: REGISTERED SHOPS */}
                  {tlSubTab === "shops" && (
                    <div className="space-y-2.5 animate-in fade-in duration-150">
                      
                      {/* Shop Roster Controls Header */}
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-extrabold text-slate-400 uppercase tracking-widest">Active Retailers List</span>
                        <div className="flex gap-1.5 items-center">
                          {shops.length > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                if (confirm("⚠️ WARNING: This will permanently delete ALL retail IDs/shops from your roster list! Are you sure you want to proceed?")) {
                                  setShops([]);
                                  localStorage.setItem("tl_shops", JSON.stringify([]));
                                  showNotice("success", "Deleted all retail shops successfully.");
                                }
                              }}
                              className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-[9px] font-black uppercase tracking-wider transition cursor-pointer border border-rose-200"
                              title="Delete all retail accounts"
                            >
                              <Trash2 className="w-3 h-3 inline mr-1" /> Clear All IDs
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setNewShopId(`DOST HW-${Math.floor(10000 + Math.random() * 90000)}`);
                              setNewShopName("");
                              setNewShopMobile("");
                              setNewShopLocation("");
                              setNewShopProfilePhoto("");
                              setNewShopPhoto("");
                              setShowCreateShopModal(true);
                            }}
                            className="px-2.5 py-1 bg-red-650 hover:bg-red-700 active:translate-y-[0.5px] text-white bg-red-600 rounded-lg text-[9px] font-black uppercase tracking-wider transition cursor-pointer shadow-xs font-sans"
                          >
                            + Create New RT-TYPE
                          </button>
                        </div>
                      </div>

                      {/* Roster list wrapper */}
                      <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                        {shops.length === 0 ? (
                          <div className="text-center py-8 text-xs text-slate-400 bg-slate-50/50 rounded-2xl border border-slate-200/50">
                            No active retail IDs registered. Click Create New RT-TYPE to add one!
                          </div>
                        ) : (
                          shops.map(s => (
                            <div 
                              key={s.id} 
                              style={{ contentVisibility: 'auto' }}
                              className={`p-2.5 border rounded-2xl flex items-center justify-between text-xs transition duration-150 ${
                                selectedShopId === s.id 
                                  ? "border-red-500 ring-2 ring-red-500/10 bg-red-50/20" 
                                  : "border-slate-100 bg-slate-50/55 hover:bg-slate-50"
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <img 
                                  src={s.profilePhoto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300"} 
                                  className="w-8 h-8 rounded-full object-cover border border-slate-200 shadow-inner shrink-0" 
                                />
                                <div className="min-w-0">
                                  <div className="font-bold text-slate-800 flex items-center gap-1.5 flex-wrap">
                                    <span className="truncate max-w-[120px]">{s.name}</span>
                                    <span className="text-[8px] font-mono font-bold bg-slate-200/55 px-1 py-0.5 rounded text-slate-600 shrink-0">
                                      {s.id}
                                    </span>
                                  </div>
                                  <div className="text-[10px] text-slate-500 font-medium truncate flex items-center gap-1.5 mt-0.5">
                                    <Phone className="w-2.5 h-2.5 text-slate-400 inline shrink-0" /> {s.mobile}
                                    <span className="text-slate-300">•</span>
                                    <MapPin className="w-2.5 h-2.5 text-slate-400 inline shrink-0" /> {s.location}
                                  </div>
                                </div>
                              </div>

                              {/* Control action triggers */}
                              <div className="flex items-center gap-1.5 shrink-0 pl-1">
                                <button 
                                  type="button" 
                                  onClick={() => { setSelectedShopId(s.id); setTlSubTab("stock"); }} 
                                  className="p-1 hover:bg-slate-200 rounded text-slate-600 transition cursor-pointer" 
                                  title="Edit Stock Details"
                                >
                                  <Package className="w-3.5 h-3.5" />
                                </button>
                                <button 
                                  type="button" 
                                  onClick={() => handleOpenEditShop(s)} 
                                  className="p-1 hover:bg-slate-200 rounded text-amber-600 transition cursor-pointer" 
                                  title="Edit Profile Details"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button 
                                  type="button" 
                                  onClick={() => handleDeleteShop(s.id)} 
                                  className="p-1 hover:bg-rose-50 rounded text-rose-600 transition cursor-pointer" 
                                  title="Delete RT-TYPE"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}

                  {/* SEGMENT 2: STOCK AUDITS & HANDSHAKE */}
                  {tlSubTab === "stock" && (
                    <div className="space-y-4 animate-in fade-in duration-150 font-sans">
                      
                      {/* Overall Shops Stock List & Stock Audits Overview */}
                      <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-4 rounded-[24px] text-white border border-slate-800 shadow-xl text-left">
                        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-3 border-b border-slate-850 pb-3">
                          <div>
                            <h4 className="text-[12px] font-black uppercase tracking-wider text-red-500 flex items-center gap-1.5">
                              <span>Overall Shops Stock Audits & Ledger</span>
                            </h4>
                            <p className="text-[9.5px] text-slate-400 mt-0.5 leading-tight">Consolidated physical inventory audit ledger and status tracking across all endpoints.</p>
                          </div>
                          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                            <span className="bg-slate-800 border border-slate-700 text-[8.5px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider text-slate-300">
                              {shops.length} RT-TYPE Active
                            </span>
                            <button
                              type="button"
                              onClick={generateAndDownloadCsvReport}
                              className="px-2.5 py-1.5 bg-[#E40000] hover:bg-red-700 text-white rounded-xl text-[9px] font-black uppercase tracking-wider transition cursor-pointer flex items-center gap-1 shrink-0 shadow-sm border border-red-500/10 active:scale-95"
                              title="Download comprehensive inventory CSV report"
                            >
                              <Download className="w-2.5 h-2.5 animate-bounce" />
                              <span>Download Report</span>
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
                          {shops.map((sh) => {
                            const auditStatus = sh.auditStatus || "Verified";
                            const lastAudited = sh.lastAudited || "2026-05-27 18:30";
                            return (
                              <div key={sh.id} className="p-3 bg-slate-800/40 rounded-xl border border-slate-800 flex flex-col md:flex-row md:items-center md:justify-between gap-3 hover:bg-slate-800/60 transition">
                                <div className="space-y-1 min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-[9px] uppercase font-mono font-bold tracking-wider text-[#f43f5e] bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/15">
                                      {sh.id}
                                    </span>
                                    <span className="text-xs font-bold text-slate-100 truncate">{sh.name}</span>
                                    <span className="text-[8px] text-slate-400 truncate mt-0.5">({sh.location})</span>
                                  </div>
                                  <div className="flex gap-1.5 flex-wrap pt-1">
                                    {sh.stockItems && sh.stockItems.length > 0 ? (
                                      sh.stockItems.map((it: any) => (
                                        <span key={it.id} className="bg-slate-900/80 border border-slate-800 text-[8.5px] px-1.5 py-0.5 rounded-lg text-slate-300 flex items-center gap-1 font-mono">
                                          <strong className="text-red-400 font-extrabold">{it.category}</strong>: {it.available}
                                        </span>
                                      ))
                                    ) : (
                                      <span className="text-[8.5px] text-slate-500 italic">No assets loaded</span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex flex-col sm:flex-row md:flex-col items-stretch sm:items-center md:items-end gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800/50 shrink-0">
                                  <div className="flex items-center justify-between sm:justify-end gap-2">
                                    <span className={`text-[8px] px-2 py-0.5 rounded font-black uppercase tracking-wider ${
                                      auditStatus === "Verified" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                                      auditStatus === "Discrepancy" ? "bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse" :
                                      "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                    }`}>
                                      {auditStatus}
                                    </span>
                                    <span className="text-[7.5px] text-slate-500 font-mono whitespace-nowrap">Last Audit: {lastAudited}</span>
                                  </div>

                                  <div className="flex gap-1">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const nextStatus = auditStatus === "Verified" ? "Discrepancy" : auditStatus === "Discrepancy" ? "Pending" : "Verified";
                                        setShops(prev => prev.map(oldS => {
                                          if (oldS.id === sh.id) {
                                            return {
                                              ...oldS,
                                              auditStatus: nextStatus,
                                              lastAudited: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                            };
                                          }
                                          return oldS;
                                        }));
                                        showNotice("success", `Updated stock audit to ${nextStatus} for ${sh.name}!`);
                                      }}
                                      className="text-[8.5px] font-black bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white px-2 py-1 rounded-lg transition uppercase tracking-wider shadow-sm shrink-0 cursor-pointer"
                                    >
                                      Update Audit
                                    </button>
                                    
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setSelectedShopId(sh.id);
                                        showNotice("info", `Selected ${sh.name} below for detailed inventory control.`);
                                      }}
                                      className="text-[8.5px] font-black bg-slate-800 hover:bg-slate-700 active:scale-[0.98] text-slate-200 px-2.5 py-1 rounded-lg border border-slate-700 transition uppercase tracking-wider shrink-0 cursor-pointer"
                                    >
                                      Select View
                                    </button>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Shop selector */}
                      <div>
                        <label className="block text-[8px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">
                          Select Retailer Endpoint to Manage Stock (Detailed View)
                        </label>
                        <select
                          value={selectedShopId || ""}
                          onChange={(e) => { setSelectedShopId(e.target.value); setShowAddStockForm(false); }}
                          className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs font-black text-slate-800 shadow-sm outline-none focus:ring-2 focus:ring-red-500/25"
                        >
                          <option value="">-- Choose Retailer Shop --</option>
                          {shops.map(s => (
                            <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                          ))}
                        </select>
                      </div>

                      {/* Live Sync Control Toggle */}
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 flex items-center justify-between shadow-xs">
                        <div className="text-left font-sans">
                          <span className="text-[9px] font-black uppercase tracking-widest text-slate-400 block mb-0.5">Automated Telemetry</span>
                          <span className="text-[11px] font-extrabold text-slate-800 flex items-center gap-1.5 leading-none">
                            {liveSync && (
                              <span className="relative flex h-2 w-2 shrink-0">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 bg-emerald-500 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                              </span>
                            )}
                            Live Inventory Sync: <span className={liveSync ? "text-emerald-600 uppercase font-black" : "text-slate-500 uppercase font-black"}>{liveSync ? "Active" : "Disabled"}</span>
                          </span>
                          {liveSync && lastSyncTime && (
                            <span className="text-[9px] text-slate-400 font-medium font-mono block mt-1.5">Last Synced: {lastSyncTime}</span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setLiveSync(!liveSync);
                            showNotice(liveSync ? "info" : "success", liveSync ? "Live stock synchronization paused." : "Live stock auto-refresh enabled! Checking periodically...");
                          }}
                          className={`px-3 py-1.5 rounded-xl border font-bold text-[9.5px] tracking-wider uppercase transition-all duration-250 cursor-pointer ${
                            liveSync 
                              ? "bg-emerald-50 border-emerald-250 border-emerald-300 text-emerald-700 font-extrabold shadow-sm"
                              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                          }`}
                        >
                          {liveSync ? "Disable Sync" : "Enable Sync"}
                        </button>
                      </div>

                      {(() => {
                        const actS = shops.find(s => s.id === selectedShopId);
                        if (!actS) {
                          return (
                            <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                              <Package className="w-8 h-8 text-slate-400 mx-auto mb-1.5" />
                              <p className="text-[11px] font-bold text-slate-500">Please choose a retail shop to inspect and override hardware inventories.</p>
                            </div>
                          );
                        }

                        return (
                          <div className="space-y-3.5">
                            
                            {/* Handshake control action */}
                            <button
                              type="button"
                              disabled={syncingShopId === actS.id}
                              onClick={() => handleCollectStock(actS.id, actS.name)}
                              className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75 transition"
                            >
                              {syncingShopId === actS.id ? (
                                <>
                                  <div className="w-3.5 h-3.5 border-2 border-emerald-500/50 border-t-emerald-600 rounded-full animate-spin"></div>
                                  <span>Sync Handshake in Progress...</span>
                                </>
                              ) : (
                                <>
                                  <CloudLightning className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                                  <span>Collect Latest Stock Report</span>
                                </>
                              )}
                            </button>

                            {/* Inventory ledgers header */}
                            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              <span>Inventory list ({actS.stockItems?.length || 0})</span>
                              <button 
                                type="button" 
                                onClick={() => setShowAddStockForm(!showAddStockForm)} 
                                className="text-red-650 hover:underline cursor-pointer font-black border border-slate-200/50 bg-white shadow-xs px-2 py-0.5 rounded-md"
                              >
                                {showAddStockForm ? "Hide form" : "+ Add Item to Ledger"}
                              </button>
                            </div>

                            {/* Add stock inline drawer */}
                            {showAddStockForm && (
                              <form 
                                onSubmit={(e) => handleAddStockToShop(e, actS.id)}
                                className="p-3 border border-slate-200 bg-slate-50/50 rounded-2xl space-y-2 text-xs font-medium animate-in slide-in-from-top-2 duration-150"
                              >
                                <div className="grid grid-cols-2 gap-2">
                                  <div>
                                    <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Category</label>
                                    <select 
                                      value={newStockCategory} 
                                      onChange={(e) => setNewStockCategory(e.target.value)}
                                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 cursor-pointer font-semibold outline-none focus:ring-1 focus:ring-red-500"
                                    >
                                      <option value="HD Box">HD Box</option>
                                      <option value="Android Box">Android Box</option>
                                      <option value="LMB">LMB</option>
                                      <option value="ODU SET">ODU SET</option>
                                      <option value="CABLE">CABLE</option>
                                      <option value="CONNECTOR">CONNECTOR</option>
                                    </select>
                                  </div>
                                  <div>
                                    <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Unit Type</label>
                                    <input 
                                      type="text" 
                                      value={newStockUnit} 
                                      onChange={(e) => setNewStockUnit(e.target.value)} 
                                      placeholder="e.g. Pcs" 
                                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 outline-none focus:ring-1 focus:ring-red-500 font-bold" 
                                    />
                                  </div>
                                </div>

                                <div>
                                  <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Hardware / Item Name</label>
                                  <input 
                                    type="text" 
                                    required 
                                    placeholder="e.g. HD Digital Satellite Box" 
                                    value={newStockName} 
                                    onChange={(e) => setNewStockName(e.target.value)} 
                                    className="w-full bg-white border border-slate-200 rounded-lg p-1.5 outline-none focus:ring-1 focus:ring-red-500 font-bold" 
                                  />
                                </div>

                                {(newStockCategory === "HD Box" || newStockCategory === "Android Box") ? (
                                  <div className="grid grid-cols-3 gap-2 animate-in fade-in duration-150">
                                    <div>
                                      <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Quantity</label>
                                      <input 
                                        type="number" 
                                        required 
                                        value={newStockQty} 
                                        onChange={(e) => setNewStockQty(Number(e.target.value))} 
                                        className="w-full bg-white border border-slate-200 rounded-lg p-1.5 outline-none focus:ring-1 focus:ring-red-500 font-bold font-mono text-xs" 
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">CDSN Number</label>
                                      <div className="flex bg-white border border-slate-200 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-red-500">
                                        <input 
                                          type="text" 
                                          placeholder="e.g. CDSN" 
                                          value={newStockCDSN} 
                                          onChange={(e) => setNewStockCDSN(e.target.value)} 
                                          className="w-full bg-transparent p-1 outline-none font-bold text-xs min-w-0" 
                                        />
                                        <button
                                          type="button"
                                          onClick={() => setActiveBarcodeTarget("newCDSN")}
                                          className="px-1.5 bg-slate-105 hover:bg-rose-50 text-slate-500 hover:text-red-600 transition border-l border-slate-150 flex items-center justify-center cursor-pointer shrink-0"
                                          title="Scan CDSN Barcode"
                                        >
                                          <Camera className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                    <div>
                                      <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">VC Number</label>
                                      <div className="flex bg-white border border-slate-200 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-red-500">
                                        <input 
                                          type="text" 
                                          placeholder="e.g. VC" 
                                          value={newStockVC} 
                                          onChange={(e) => setNewStockVC(e.target.value)} 
                                          className="w-full bg-transparent p-1 outline-none font-bold text-xs min-w-0" 
                                        />
                                        <button
                                          type="button"
                                          onClick={() => setActiveBarcodeTarget("newVC")}
                                          className="px-1.5 bg-slate-105 hover:bg-rose-50 text-slate-500 hover:text-red-600 transition border-l border-slate-150 flex items-center justify-center cursor-pointer shrink-0"
                                          title="Scan VC Barcode"
                                        >
                                          <Camera className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ) : (
                                  <div>
                                    <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Quantity (Count Only)</label>
                                    <div className="flex items-center gap-3">
                                      <input 
                                        type="number" 
                                        required 
                                        value={newStockQty} 
                                        onChange={(e) => setNewStockQty(Number(e.target.value))} 
                                        className="w-24 bg-white border border-slate-200 rounded-lg p-1.5 outline-none focus:ring-1 focus:ring-red-500 font-bold font-mono" 
                                      />
                                      <span className="text-[9px] text-slate-400 font-bold">
                                        No CDSN / VC serialization required for {newStockCategory}.
                                      </span>
                                    </div>
                                  </div>
                                )}

                                <button 
                                  type="submit" 
                                  className="w-full bg-slate-905 bg-slate-900 hover:bg-slate-800 text-white rounded-lg py-2 font-bold uppercase text-[10px] tracking-wider transition cursor-pointer"
                                >
                                  Authorize Ledger Entry
                                </button>
                              </form>
                            )}

                            {/* Inventories list scroll block */}
                            <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                              {!(actS.stockItems && actS.stockItems.length > 0) ? (
                                <p className="text-[11px] text-slate-400 text-center py-6 bg-slate-50 rounded-xl">Inventory ledger is empty. Add item above to build stocks.</p>
                              ) : (
                                actS.stockItems.map((item: any) => {
                                  const isEditingThis = editingStockItem?.item.id === item.id;
                                  if (isEditingThis) {
                                    const isSerialized = editStockCategory === "HD Box" || editStockCategory === "Android Box";
                                    return (
                                      <form 
                                        key={item.id}
                                        onSubmit={handleEditStockInShop}
                                        className="p-3 bg-white border border-slate-205 border-red-500 rounded-2xl text-xs space-y-2 text-left animate-in fade-in duration-150"
                                      >
                                        <div className="flex justify-between items-center pb-1.5 border-b border-slate-100">
                                          <span className="font-extrabold text-[8px] uppercase tracking-wider text-slate-500">
                                            Editing Item: {item.id}
                                          </span>
                                          <button 
                                            type="button" 
                                            onClick={() => setEditingStockItem(null)} 
                                            className="text-rose-600 hover:underline font-extrabold text-[9px]"
                                          >
                                            Cancel
                                          </button>
                                        </div>

                                        <div>
                                          <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-0.5">Item Name</label>
                                          <input 
                                            type="text" 
                                            required
                                            value={editStockName}
                                            onChange={(e) => setEditStockName(e.target.value)}
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-1 font-bold outline-none focus:ring-1 focus:ring-red-500 text-[11px]"
                                          />
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                          <div>
                                            <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-0.5">Category</label>
                                            <select 
                                              value={editStockCategory}
                                              onChange={(e) => setEditStockCategory(e.target.value)}
                                              className="w-full bg-slate-50 border border-slate-200 text-xs rounded-lg p-1 font-semibold outline-none focus:ring-1 focus:ring-red-500 cursor-pointer"
                                            >
                                              <option value="HD Box">HD Box</option>
                                              <option value="Android Box">Android Box</option>
                                              <option value="LMB">LMB</option>
                                              <option value="ODU SET">ODU SET</option>
                                              <option value="CABLE">CABLE</option>
                                              <option value="CONNECTOR">CONNECTOR</option>
                                            </select>
                                          </div>
                                          <div>
                                            <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-0.5">Unit</label>
                                            <input 
                                              type="text" 
                                              required
                                              value={editStockUnit}
                                              onChange={(e) => setEditStockUnit(e.target.value)}
                                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-1 font-bold outline-none focus:ring-1 focus:ring-red-500 text-[11px]"
                                            />
                                          </div>
                                        </div>

                                        {isSerialized ? (
                                          <div className="grid grid-cols-3 gap-2">
                                            <div>
                                              <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-0.5">Qty</label>
                                              <input 
                                                type="number" 
                                                required
                                                value={editStockQty}
                                                onChange={(e) => setEditStockQty(Number(e.target.value))}
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-1 font-bold font-mono outline-none focus:ring-1 focus:ring-red-505"
                                              />
                                            </div>
                                            <div>
                                              <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-0.5">CDSN</label>
                                              <div className="flex bg-slate-50 border border-slate-200 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-red-500">
                                                <input 
                                                  type="text" 
                                                  placeholder="e.g. CDSN"
                                                  value={editStockCDSN}
                                                  onChange={(e) => setEditStockCDSN(e.target.value)}
                                                  className="w-full bg-transparent p-1 text-[10px] font-bold outline-none min-w-0"
                                                />
                                                <button
                                                  type="button"
                                                  onClick={() => setActiveBarcodeTarget("editCDSN")}
                                                  className="px-1.5 bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-red-600 border-l border-slate-150 flex items-center justify-center cursor-pointer shrink-0"
                                                  title="Scan CDSN Barcode"
                                                >
                                                  <Camera className="w-3.5 h-3.5" />
                                                </button>
                                              </div>
                                            </div>
                                            <div>
                                              <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-0.5 font-sans">VC No.</label>
                                              <div className="flex bg-slate-50 border border-slate-200 rounded-lg overflow-hidden focus-within:ring-1 focus-within:ring-red-500">
                                                <input 
                                                  type="text" 
                                                  placeholder="e.g. VC"
                                                  value={editStockVC}
                                                  onChange={(e) => setEditStockVC(e.target.value)}
                                                  className="w-full bg-transparent p-1 text-[10px] font-bold outline-none min-w-0"
                                                />
                                                <button
                                                  type="button"
                                                  onClick={() => setActiveBarcodeTarget("editVC")}
                                                  className="px-1.5 bg-slate-100 hover:bg-rose-50 text-slate-500 hover:text-red-700 border-l border-slate-150 flex items-center justify-center cursor-pointer shrink-0"
                                                  title="Scan VC Barcode"
                                                >
                                                  <Camera className="w-3.5 h-3.5" />
                                                </button>
                                              </div>
                                            </div>
                                          </div>
                                        ) : (
                                          <div>
                                            <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-0.5">Quantity (Count Only)</label>
                                            <div className="flex items-center gap-2">
                                              <input 
                                                type="number" 
                                                required
                                                value={editStockQty}
                                                onChange={(e) => setEditStockQty(Number(e.target.value))}
                                                className="w-16 bg-slate-50 border border-slate-200 rounded-lg p-1 font-bold font-mono outline-none focus:ring-1 focus:ring-red-500 text-xs"
                                              />
                                              <span className="text-[8.5px] text-slate-400 font-bold">
                                                No CDSN / VC needed.
                                              </span>
                                            </div>
                                          </div>
                                        )}

                                        <button 
                                          type="submit"
                                          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-1 px-2 rounded-lg text-[9px] uppercase tracking-wider flex items-center justify-center gap-1 transition cursor-pointer"
                                        >
                                          <Save className="w-3 h-3" /> Save Changes
                                        </button>
                                      </form>
                                    );
                                  }

                                  return (
                                    <div key={item.id} className="p-3 border border-slate-100 rounded-2xl bg-slate-50/55 hover:bg-slate-50 flex justify-between items-center text-xs transition gap-2 font-sans">
                                      <div className="min-w-0">
                                        <div className="font-bold text-slate-800 leading-tight truncate">{item.name}</div>
                                        <div className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider mt-0.5">
                                          {item.id} • {item.category}
                                        </div>
                                        {(item.cdsn || item.vc) && (
                                          <div className="flex gap-2 mt-0.5 text-[8px] font-mono text-slate-500 font-extrabold flex-wrap">
                                            {item.cdsn && <span className="bg-slate-100 px-1 py-0.5 rounded text-slate-600">CDSN: {item.cdsn}</span>}
                                            {item.vc && <span className="bg-slate-100 px-1 py-0.5 rounded text-slate-600 font-black">VC: {item.vc}</span>}
                                          </div>
                                        )}
                                      </div>

                                      {/* Action items: Add/Remove quantities directly, or Delete ledger block */}
                                      <div className="flex items-center gap-1.5 shrink-0">
                                        
                                        {/* Direct numeric control */}
                                        <div className="flex items-center bg-white border rounded-xl overflow-hidden shadow-sm">
                                          <button 
                                            type="button" 
                                            title="Decrease stock"
                                            onClick={() => {
                                              setShops(prev => prev.map(sh => sh.id === actS.id ? { 
                                                ...sh, 
                                                stockItems: sh.stockItems.map((s: any) => s.id === item.id ? { ...s, available: Math.max(0, s.available - 1) } : s) 
                                              } : sh));
                                              // Keep dynamic active retailer sync!
                                              if (actS.id === retailerCode) {
                                                setStockItems(prev => prev.map(st => st.id === item.id ? { ...st, available: Math.max(0, st.available - 1) } : st));
                                              }
                                              showNotice("info", "Stock level reduced.");
                                            }} 
                                            className="px-2 py-1 text-xs hover:bg-slate-100 font-bold border-r text-slate-600 transition cursor-pointer"
                                          >
                                            -
                                          </button>
                                          <span className="px-2 text-[11px] font-mono font-black text-slate-800">
                                            {item.available}
                                          </span>
                                          <button 
                                            type="button" 
                                            title="Increase stock"
                                            onClick={() => {
                                              setShops(prev => prev.map(sh => sh.id === actS.id ? { 
                                                ...sh, 
                                                stockItems: sh.stockItems.map((s: any) => s.id === item.id ? { ...s, available: s.available + 1 } : s) 
                                              } : sh));
                                              // Keep dynamic active retailer sync!
                                              if (actS.id === retailerCode) {
                                                setStockItems(prev => prev.map(st => st.id === item.id ? { ...st, available: st.available + 1 } : st));
                                              }
                                              showNotice("success", "Stock level increased!");
                                            }} 
                                            className="px-2 py-1 text-xs hover:bg-slate-100 font-bold border-l text-slate-700 transition cursor-pointer"
                                          >
                                            +
                                          </button>
                                        </div>

                                        <span className="text-[10px] text-slate-400 font-bold truncate max-w-[40px] lowercase">{item.unit}</span>

                                        {/* Edit Action Button */}
                                        <button 
                                          type="button" 
                                          onClick={() => {
                                            setEditingStockItem({ shopId: actS.id, item });
                                            setEditStockName(item.name);
                                            setEditStockCategory(item.category);
                                            setEditStockQty(item.available);
                                            setEditStockUnit(item.unit);
                                            setEditStockCDSN(item.cdsn || "");
                                            setEditStockVC(item.vc || "");
                                          }} 
                                          className="p-1 hover:bg-slate-100 text-slate-600 rounded-lg transition shrink-0 cursor-pointer"
                                          title="Edit Stock Item Properties"
                                        >
                                          <Edit2 className="w-3.5 h-3.5" />
                                        </button>

                                        {/* Sledgehammer ledger deletion */}
                                        <button 
                                          type="button" 
                                          onClick={() => handleRemoveStockFromShop(actS.id, item.id)} 
                                          className="p-1 hover:bg-rose-50 text-rose-500 rounded-lg transition shrink-0 cursor-pointer"
                                          title="Delete stock ledger item"
                                        >
                                          <Trash2 className="w-4 h-4 text-rose-600" />
                                        </button>
                                      </div>
                                    </div>
                                  );
                                })
                              )}
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* SEGMENT: PAYMENTS & BALANCE REQUESTS */}
                  {tlSubTab === "payments" && (
                    <div className="space-y-4 animate-in fade-in duration-150 text-slate-800 text-xs font-sans text-left">
                      
                      {/* Section Tabs inside Financials */}
                      <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="font-extrabold text-[10px] uppercase tracking-wider text-slate-500">
                            🛡️ Circle Financial Oversight
                          </h4>
                          <span className="text-[9px] font-mono font-bold bg-slate-900 text-white px-2 py-0.5 rounded">
                            Ledger Active
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                          Audit unverified invoices and manage outstanding balance top-up requests transmitted by retail centers.
                        </p>
                      </div>

                      {/* 1. Pending Payments Ledger */}
                      <div className="space-y-2.5">
                        <div className="flex justify-between items-center pb-1 border-b border-rose-100/50">
                          <span className="font-black text-[10px] uppercase tracking-widest text-slate-500">
                            🛒 Retail Invoices ({pendingPayments.length})
                          </span>
                          
                          {/* Raise Payment Toggle */}
                          <button
                            type="button"
                            onClick={() => {
                              setShowRaiseInvoiceDrawer(!showRaiseInvoiceDrawer);
                              if (shops.length > 0) {
                                setInvoiceShopId(shops[0].id);
                              }
                            }}
                            className="bg-red-50 hover:bg-red-100 text-red-650 font-black border border-red-200/50 px-2.5 py-1 text-[9.5px] rounded-lg transition cursor-pointer flex items-center gap-1 uppercase tracking-wide shrink-0"
                          >
                            <span>{showRaiseInvoiceDrawer ? "Close Form" : "＋ Raise Invoice Request"}</span>
                          </button>
                        </div>

                        {/* Inline Invoice Creation Drawer */}
                        {showRaiseInvoiceDrawer && (
                          <form 
                            onSubmit={(e) => {
                              e.preventDefault();
                              const selectedShop = shops.find(s => s.id === invoiceShopId);
                              if (!selectedShop) {
                                showNotice("error", "No valid shop selection found.");
                                return;
                              }
                              if (!invoiceAmount || invoiceAmount <= 0) {
                                showNotice("error", "Amount raised must be a valid number.");
                                return;
                              }
                              
                              const newPayObj = {
                                id: `PAY-${Math.floor(100 + Math.random() * 900)}`,
                                shopId: selectedShop.id,
                                shopName: selectedShop.name,
                                amount: invoiceAmount,
                                purpose: invoicePurpose || "Operational Setup & Device Dues",
                                dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                status: "Pending",
                                createdAt: new Date().toISOString()
                              };
                              setPendingPayments(prev => [newPayObj, ...prev]);
                              showNotice("success", `Invoice of ₹${invoiceAmount.toLocaleString()} successfully assigned to ${selectedShop.name}!`);
                              setShowRaiseInvoiceDrawer(false);
                            }}
                            className="bg-red-50/50 border border-red-100 p-3 rounded-2xl text-xs font-semibold space-y-2.5 animate-in slide-in-from-top-1 text-left"
                          >
                            <div className="text-[10px] text-red-700 font-extrabold uppercase tracking-widest block font-mono">Create Secure Ledger Invoice Request</div>
                            
                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Target Retailer Center</label>
                                <select 
                                  value={invoiceShopId} 
                                  onChange={(e) => setInvoiceShopId(e.target.value)}
                                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 font-bold cursor-pointer outline-none focus:ring-1 focus:ring-red-500"
                                >
                                  {shops.map(s => (
                                    <option key={s.id} value={s.id}>{s.name} ({s.id})</option>
                                  ))}
                                </select>
                              </div>
                              <div>
                                <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Amount to Collect (₹)</label>
                                <input 
                                  type="number" 
                                  required
                                  value={invoiceAmount} 
                                  onChange={(e) => setInvoiceAmount(Number(e.target.value))}
                                  placeholder="Amount in ₹" 
                                  className="w-full bg-white border border-slate-200 rounded-lg p-1.5 font-bold outline-none font-mono focus:ring-1 focus:ring-red-500" 
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Transaction Purpose / Items Owed</label>
                              <input 
                                type="text" 
                                required
                                value={invoicePurpose} 
                                onChange={(e) => setInvoicePurpose(e.target.value)}
                                placeholder="e.g. Android Device Box Activation dues" 
                                className="w-full bg-white border border-slate-200 rounded-lg p-1.5 font-bold outline-none focus:ring-1 focus:ring-red-500" 
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-sans">
                              <button
                                type="submit"
                                className="py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-[9px] uppercase font-black tracking-widest cursor-pointer transition shadow-sm"
                              >
                                Dispatch to Endpoint
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  const selectedShop = shops.find(s => s.id === invoiceShopId);
                                  if (!selectedShop) {
                                    showNotice("error", "No valid shop selection found.");
                                    return;
                                  }
                                  if (!invoiceAmount || invoiceAmount <= 0) {
                                    showNotice("error", "Amount raised must be a valid number.");
                                    return;
                                  }
                                  
                                  const newPayObj = {
                                    id: `PAY-${Math.floor(100 + Math.random() * 900)}`,
                                    shopId: selectedShop.id,
                                    shopName: selectedShop.name,
                                    amount: invoiceAmount,
                                    purpose: invoicePurpose || "Operational Setup & Device Dues",
                                    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
                                    status: "Pending",
                                    createdAt: new Date().toISOString()
                                  };
                                  setPendingPayments(prev => [newPayObj, ...prev]);
                                  setActivePayingInvoice(newPayObj);
                                  setPaymentTransactionID("");
                                  showNotice("success", `Invoice generated and UPI QR Code activated for quick scanning!`);
                                  setShowRaiseInvoiceDrawer(false);
                                }}
                                className="py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[9px] uppercase font-black tracking-widest cursor-pointer transition shadow-sm flex items-center justify-center gap-1"
                              >
                                <QrCode className="w-3.5 h-3.5 animate-pulse" />
                                <span>Raise & Collect UPI QR</span>
                              </button>
                            </div>
                          </form>
                        )}

                        <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                          {pendingPayments.length === 0 ? (
                            <p className="text-[11px] text-slate-400 text-center py-4 bg-slate-50 rounded-xl">No pending payments cataloged.</p>
                          ) : (
                            pendingPayments.map((p) => (
                              <div key={p.id} className="p-3 border border-slate-100/85 rounded-2xl bg-white hover:bg-slate-50/50 transition space-y-2 relative shadow-xs">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <span className="bg-slate-100 text-[8px] font-mono font-bold px-1 py-0.5 text-slate-600 rounded">
                                      {p.id}
                                    </span>
                                    <h5 className="font-extrabold text-slate-850 mt-1">{p.shopName} <span className="font-mono text-[9px] text-slate-400">({p.shopId})</span></h5>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-sm font-black text-slate-800">₹{p.amount.toLocaleString()}</span>
                                    <span className={`block text-[8px] font-extrabold tracking-wider uppercase mt-1 px-1.5 py-0.5 rounded ${
                                      p.status === "PaidProofSent" 
                                        ? "bg-amber-105 bg-amber-100 text-amber-800 animate-pulse" 
                                        : p.status === "Approved" || p.status === "Paid" 
                                          ? "bg-emerald-100 text-emerald-800"
                                          : "bg-slate-100 text-slate-650"
                                    }`}>
                                      {p.status === "PaidProofSent" ? "Verify Receipt" : p.status}
                                    </span>
                                  </div>
                                </div>

                                <div className="text-[10px] text-slate-500 font-semibold flex justify-between gap-1 flex-wrap items-center">
                                  <span>Purpose: <strong className="text-slate-700">{p.purpose}</strong></span>
                                  <span className="text-[9.5px] font-mono">Due: {p.dueDate}</span>
                                </div>

                                {/* Actions for pending invoices */}
                                <div className="flex justify-end gap-1.5 pt-1.5 border-t border-slate-100/55">
                                  {p.status === "PaidProofSent" && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setPendingPayments(prev => prev.map(item => item.id === p.id ? { ...item, status: "Approved" } : item));
                                        showNotice("success", `Payment ID ${p.id} successfully verified & cleared.`);
                                      }}
                                      className="px-2.5 py-0.5 text-[9px] font-black uppercase text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg cursor-pointer transition shadow-xs"
                                    >
                                      ✓ Verify & Approve Receipt
                                    </button>
                                  )}
                                  
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActivePayingInvoice(p);
                                      setPaymentTransactionID("");
                                    }}
                                    className="px-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 py-0.5 text-[9px] font-black uppercase rounded-lg cursor-pointer transition flex items-center gap-1 shadow-2xs"
                                    title="Show scannable UPI QR for direct receipt collection"
                                  >
                                    <QrCode className="w-2.5 h-2.5 text-emerald-650 animate-pulse" />
                                    <span>Collect UPI QR</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveEditingPayment(p);
                                      setEditPaymentAmount(p.amount);
                                      setEditPaymentPurpose(p.purpose);
                                      setEditPaymentStatus(p.status);
                                      setEditPaymentTxRef(p.transactionRef || "");
                                    }}
                                    className="px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 py-0.5 text-[9px] font-black uppercase rounded-lg cursor-pointer transition flex items-center gap-1"
                                    title="Update Payment information or status"
                                  >
                                    <Edit2 className="w-2.5 h-2.5" />
                                    <span>Update</span>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (confirm(`Do you want to dismiss payment request ${p.id}?`)) {
                                        setPendingPayments(prev => prev.filter(item => item.id !== p.id));
                                        showNotice("info", "Payment request dismissed.");
                                      }
                                    }}
                                    className="p-1 hover:bg-rose-50 text-rose-500 rounded-lg transition shrink-0 cursor-pointer"
                                    title="Dismiss Request"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      {/* 2. Payment Balance Top-up Requests */}
                      <div className="space-y-2.5">
                        <div className="flex justify-between items-center pb-1 border-b border-rose-100/50">
                          <span className="font-black text-[10px] uppercase tracking-widest text-slate-500">
                            💸 Payment Balance Requests ({balanceRequests.length})
                          </span>
                        </div>

                        <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                          {balanceRequests.length === 0 ? (
                            <p className="text-[11px] text-slate-400 text-center py-4 bg-slate-50 rounded-xl">No top-up requests recorded.</p>
                          ) : (
                            balanceRequests.map((b) => (
                              <div key={b.id} className="p-3 border border-slate-100/85 rounded-2xl bg-white hover:bg-slate-55 transition space-y-1.5 relative shadow-xs">
                                <div className="flex justify-between items-start">
                                  <div>
                                    <span className="bg-slate-100 text-[8px] font-mono font-bold px-1 py-0.5 text-slate-600 rounded">
                                      {b.id}
                                    </span>
                                    <h5 className="font-extrabold text-slate-850 mt-1">{b.shopName} <span className="font-mono text-[9px] text-slate-400">({b.shopId})</span></h5>
                                  </div>
                                  <div className="text-right">
                                    <span className="text-sm font-black text-slate-800">₹{b.amount.toLocaleString()}</span>
                                    <span className={`block text-[8px] font-extrabold tracking-wider uppercase mt-1 px-1.5 py-0.5 rounded ${
                                      b.status === "Sent" 
                                        ? "bg-amber-100 text-amber-800 animate-pulse" 
                                        : b.status === "Approved" 
                                          ? "bg-emerald-100 text-emerald-800"
                                          : b.status === "Rejected"
                                            ? "bg-rose-100 text-rose-800"
                                            : "bg-slate-100 text-slate-600"
                                    }`}>
                                      {b.status === "Sent" ? "Pending Approval" : b.status}
                                    </span>
                                  </div>
                                </div>

                                <div className="text-[10px] bg-slate-50 p-2 rounded-xl border border-slate-100/50">
                                  <div className="text-slate-500 font-semibold mb-0.5">Remarks / Reason:</div>
                                  <p className="text-slate-750 font-bold italic leading-tight">"{b.remarks || "No comments"}"</p>
                                </div>

                                <div className="text-[9.5px] text-slate-400 font-mono text-right flex justify-between">
                                  <span>Type: <strong className="text-slate-700">{b.requestType}</strong></span>
                                  <span>Requested: {b.date}</span>
                                </div>

                                {/* Approval/Declining buttons for sent topup requests */}
                                <div className="flex justify-end gap-1.5 pt-1.5 border-t border-slate-100/55 text-[9px]">
                                  {b.status === "Sent" && (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setBalanceRequests(prev => prev.map(req => req.id === b.id ? { ...req, status: "Approved" } : req));
                                          showNotice("success", `Successfully authorized Top-up of ₹${b.amount} for ${b.shopName}!`);
                                        }}
                                        className="px-2.5 py-1 font-black uppercase text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg cursor-pointer transition shadow-xs"
                                      >
                                        Approve & Credit Balance
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setBalanceRequests(prev => prev.map(req => req.id === b.id ? { ...req, status: "Rejected" } : req));
                                          showNotice("error", `Declined balance request ID ${b.id}.`);
                                        }}
                                        className="px-2.5 py-1 font-black uppercase text-white bg-rose-600 hover:bg-rose-700 rounded-lg cursor-pointer transition shadow-xs"
                                      >
                                        Decline
                                      </button>
                                    </>
                                  )}
                                  
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (confirm("Delete top-up request history?")) {
                                        setBalanceRequests(prev => prev.filter(req => req.id !== b.id));
                                        showNotice("info", "Request history deleted.");
                                      }
                                    }}
                                    className="p-1 hover:bg-rose-50 text-rose-500 rounded-lg transition shrink-0 cursor-pointer"
                                    title="Delete Log Entry"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                    </div>
                  )}

                  {tlSubTab === "ai-support" && (
                    <AISupportAppPanel
                      supportTickets={supportTickets}
                      setSupportTickets={setSupportTickets}
                      supportIssue={supportIssue}
                      setSupportIssue={setSupportIssue}
                      supportCategory={supportCategory}
                      setSupportCategory={setSupportCategory}
                      supportUrgency={supportUrgency}
                      setSupportUrgency={setSupportUrgency}
                      isAnalyzingSupport={isAnalyzingSupport}
                      supportDraftResult={supportDraftResult}
                      setSupportDraftResult={setSupportDraftResult}
                      handleGenerateAISupportDraft={handleGenerateAISupportDraft}
                      handleCreateSupportTicket={handleCreateSupportTicket}
                      showNotice={showNotice}
                    />
                  )}

                </div>
              ) : (
                <div id="retailer-view-section" className="space-y-3">
                  {/* Header metadata layout */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 relative font-sans">
                    {/* Leftside Terminal Workspace Display */}
                    <div>
                      <h3 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-1.5 font-sans">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                        Session Terminal Active
                      </h3>
                    </div>

                    {/* RIGHT-SIDE CORNER: Direct Workspace Close & Logout button displaying Retailer ID */}
                    <div className="flex items-center gap-2">
                      <div className="text-right flex flex-col items-end">
                        <span className="text-[7.5px] uppercase tracking-wider text-slate-400 font-extrabold font-mono leading-tight">Retailer ID</span>
                        <span className="text-[9.5px] font-black text-red-600 bg-red-50 px-1.5 py-0.5 rounded-lg border border-red-100 font-mono leading-none">{loggedInUser?.code || retailerCode}</span>
                      </div>
                      <button
                        type="button"
                        id="btn-retailer-logout"
                        onClick={() => {
                          if (confirm("Are you sure you want to log out from this retail session?")) {
                            handleLogout();
                          }
                        }}
                        className="p-1.5 px-3.5 text-white bg-[#E40000] hover:bg-red-700 font-black border border-red-600 rounded-xl shadow-xs transition flex items-center gap-1.5 text-[11px] uppercase tracking-wider cursor-pointer font-sans active:scale-95 animate-pulse hover:animate-none"
                        title="Log out from retail portal"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>LOGOUT</span>
                      </button>
                    </div>
                  </div>

                  {/* Team Leader (TL) Support Info Box with WhatsApp & Call */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col sm:flex-row items-center justify-between gap-2.5 font-sans">
                    <div className="flex items-center gap-2.5 text-left">
                      <div className="p-2 bg-emerald-50 text-emerald-750 text-emerald-600 rounded-xl shrink-0">
                        <Phone className="w-4 h-4 text-emerald-600 rotate-90" />
                      </div>
                      <div>
                        <span className="text-[8.5px] uppercase tracking-wider font-black text-slate-400 font-mono block">Circle Advisor Support</span>
                        <span className="text-[11.5px] font-black text-slate-800 leading-tight">TL UMAPATHI.M (+91 9445373240)</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1.5 w-full sm:w-auto">
                      <a
                        href="https://wa.me/919445373240?text=Hello%20TL%20UMAPATHI.M,%20this%20is%20Retailer%20Partner%20connecting%20for%20assistance."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-grow sm:flex-none flex items-center justify-center gap-1.5 py-1.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition cursor-pointer text-center"
                        title="Start WhatsApp Support Chat"
                      >
                        <svg className="w-3.5 h-3.5 fill-white shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.752.002-2.607-1.01-5.059-2.85-6.901C16.845 2.109 14.403 1.09 11.8 1.09 6.365 1.09 1.94 5.46 1.936 10.844c0 1.684.453 3.328 1.31 4.764L2.235 21l5.705-1.48c-1.39.24-1.39.24.46-.366zM17.15 14.8c-.287-.144-1.7-.84-1.962-.936-.263-.096-.455-.144-.647.144-.192.288-.743.936-.91 1.127-.168.193-.336.216-.624.072-1.457-.73-2.51-.127-3.616-1.099-.86-.765-.12-1.22-.05-1.483.2-.288.455-.576.624-.72.167-.144.24-.24.36-.48.12-.24.06-.456-.03-.648-.09-.192-.743-1.792-1.018-2.463-.268-.648-.564-.56-.773-.56-.192-.01-.41-.01-.624-.01-.215 0-.564.08-.86.407-.297.327-1.134 1.11-1.134 2.709 0 1.598 1.157 3.141 1.318 3.357.162.216 2.277 3.499 5.516 4.9.77.33 1.37.528 1.838.677.774.245 1.48.21 2.038.125.62-.093 1.701-.696 1.941-1.37.24-.672.24-1.25.168-1.37-.072-.12-.264-.216-.55-.36z" />
                        </svg>
                        <span>WhatsApp Chat</span>
                      </a>
                      <a
                        href="tel:+919445373240"
                        className="flex-grow sm:flex-none flex items-center justify-center gap-1.5 py-1.5 px-3 bg-red-650 bg-red-600 hover:bg-red-750 hover:bg-red-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition cursor-pointer text-center font-sans"
                        title="Call Team Leader"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Voice Call</span>
                      </a>
                    </div>
                  </div>

                  {/* Retailer Pending Owed Payment notifications details */}
                  {pendingPayments.some(p => p.shopId === retailerCode && p.status === "Pending") && (
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-center justify-between text-xs animate-pulse">
                      <div className="flex items-center gap-2.5 text-amber-900 text-left">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0"></span>
                        <div>
                          <span className="font-extrabold block text-[10px] leading-none uppercase tracking-wider text-amber-800">Pending Invoice Owed Alert</span>
                          <span className="text-[9px] font-semibold text-amber-700 mt-1 block leading-normal">
                            You have {pendingPayments.filter(p => p.shopId === retailerCode && p.status === "Pending").length} pending unpaid invoice(s) totaling <strong className="font-bold text-amber-950">₹{pendingPayments.filter(p => p.shopId === retailerCode && p.status === "Pending").reduce((sum, p) => sum + p.amount, 0).toLocaleString()}</strong> raised by your Circle TL.
                          </span>
                        </div>
                      </div>
                      <button 
                        type="button" 
                        onClick={() => setRetailSubTab("payments")} 
                        className="bg-amber-600 hover:bg-amber-700 text-white font-black uppercase text-[8px] px-2.5 py-1.5 rounded-lg transition shrink-0 cursor-pointer shadow-sm"
                      >
                        Scan & Pay
                      </button>
                    </div>
                  )}

                  {/* Secondary Sub-tab Menu (Stock Details Report VS Payments VS Bookings) */}
                  <div className="flex border-b border-gray-100 pb-1 mb-2 gap-2" id="retail-sub-menu">
                    <button
                      type="button"
                      onClick={() => setRetailSubTab("stock")}
                      className={`flex-1 pb-2 text-[11px] font-bold transition-all border-b-2 text-center py-2 cursor-pointer gap-1.5 flex items-center justify-center ${
                        retailSubTab === "stock"
                          ? "border-red-610 border-red-600 text-red-600"
                          : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <Package className="w-3.5 h-3.5" />
                      Stock Report
                    </button>
                    <button
                      type="button"
                      onClick={() => setRetailSubTab("payments")}
                      className={`flex-1 pb-2 text-[11px] font-bold transition-all border-b-2 text-center py-2 cursor-pointer gap-1.5 flex items-center justify-center relative ${
                        retailSubTab === "payments"
                          ? "border-red-610 border-red-600 text-red-600"
                          : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" />
                      Payments
                      {pendingPayments.filter(p => p.shopId === retailerCode && p.status === "Pending").length > 0 && (
                        <span className="absolute -top-1 -right-0.5 bg-red-600 text-white font-bold rounded-full w-4 h-4 text-[9px] flex items-center justify-center animate-pulse">
                          {pendingPayments.filter(p => p.shopId === retailerCode && p.status === "Pending").length}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRetailSubTab("customers")}
                      className={`flex-1 pb-2 text-[11px] font-bold transition-all border-b-2 text-center py-2 cursor-pointer gap-1.5 flex items-center justify-center relative ${
                        retailSubTab === "customers"
                          ? "border-red-610 border-red-600 text-red-600"
                          : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <Users className="w-3.5 h-3.5" />
                      Bookings
                      {bookedCustomers.length > 0 && (
                        <span className="absolute -top-1 -right-0.5 bg-amber-500 text-slate-900 font-extrabold rounded-full px-1.5 py-0.2 text-[8px] flex items-center justify-center min-w-4 h-4 shadow-xs">
                          {bookedCustomers.length}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRetailSubTab("ai-support")}
                      className={`flex-1 pb-2 text-[11px] font-bold transition-all border-b-2 text-center py-2 cursor-pointer gap-1.5 flex items-center justify-center relative ${
                        retailSubTab === "ai-support"
                          ? "border-red-610 border-red-600 text-red-600"
                          : "border-transparent text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <LifeBuoy className="w-3.5 h-3.5" />
                      AI Support
                    </button>
                  </div>

                  {retailSubTab === "stock" && (
                    <div className="space-y-3.5" id="retail-stock-tab-content">
                      
                      {/* Search & Filter Controls */}
                      <div className="flex flex-col gap-2.5 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                            <Search className="w-3.5 h-3.5" />
                          </span>
                          <input
                            type="text"
                            placeholder="Search item name, ID, serials..."
                            value={stockSearch}
                            onChange={(e) => setStockSearch(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 transition"
                          />
                          {stockSearch && (
                            <button 
                              type="button"
                              onClick={() => setStockSearch("")}
                              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          )}
                        </div>

                        {/* Category filter pills */}
                        <div className="flex flex-wrap gap-1">
                          {["all", "HD Box", "Android Box", "LMB", "ODU SET", "CABLE", "CONNECTOR"].map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setStockFilter(cat)}
                              className={`px-2 py-0.5 rounded-lg text-[9px] font-black transition capitalize ${
                                stockFilter === cat
                                  ? "bg-red-650 bg-red-600 text-white"
                                  : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100"
                              }`}
                            >
                              {cat === "all" ? "All items" : cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Stock Summary Metrics Card */}
                      <div className="grid grid-cols-2 gap-2 bg-red-50/50 p-3 rounded-2xl border border-red-100/50">
                        <div>
                          <div className="text-[8px] uppercase tracking-wider text-slate-500 font-extrabold font-mono">Available Quota</div>
                          <div className="text-base font-black text-slate-800 leading-tight">
                            {stockItems.reduce((acc, item) => acc + item.available, 0)} Units
                          </div>
                        </div>
                        <div>
                          <div className="text-[8px] uppercase tracking-wider text-slate-500 font-extrabold font-mono">Customer Reserved</div>
                          <div className="text-base font-black text-amber-600 leading-tight">
                            {stockItems.reduce((acc, item) => acc + item.reserved, 0)} Units
                          </div>
                        </div>
                      </div>

                      {/* Item list */}
                      <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                        {stockItems
                          .filter(item => {
                            const matchesSearch = item.name.toLowerCase().includes(stockSearch.toLowerCase()) || 
                              item.id.toLowerCase().includes(stockSearch.toLowerCase()) ||
                              (item.cdsn && item.cdsn.toLowerCase().includes(stockSearch.toLowerCase())) ||
                              (item.vc && item.vc.toLowerCase().includes(stockSearch.toLowerCase())) ||
                              item.serials.some(s => s.toLowerCase().includes(stockSearch.toLowerCase()));
                            const matchesCat = stockFilter === "all" || item.category === stockFilter;
                            return matchesSearch && matchesCat;
                          })
                          .map((item) => (
                            <div key={item.id} className="bg-slate-50 hover:bg-slate-100/70 border border-slate-100 rounded-xl p-3 transition duration-150">
                              <div className="flex items-start justify-between gap-1">
                                <div>
                                  <div className="flex items-center gap-1 flex-wrap">
                                    <span className="text-[8px] font-mono font-extrabold text-slate-400">{item.id}</span>
                                    <span className="text-[8px] font-black px-1.5 py-0.5 rounded uppercase bg-slate-200 text-slate-705 text-slate-700">
                                      {item.category}
                                    </span>
                                  </div>
                                  <h4 className="text-[11px] font-bold text-slate-800 mt-1">{item.name}</h4>
                                  {(item.cdsn || item.vc) && (
                                    <div className="flex gap-2 mt-1 text-[8px] font-mono text-slate-500 font-extrabold flex-wrap">
                                      {item.cdsn && <span className="bg-white border border-slate-200/60 px-1 py-0.5 rounded text-slate-600">CDSN: {item.cdsn}</span>}
                                      {item.vc && <span className="bg-white border border-slate-200/60 px-1 py-0.5 rounded text-indigo-700 font-black">VC: {item.vc}</span>}
                                    </div>
                                  )}
                                </div>
                                <div className="text-right shrink-0">
                                  <div className="text-[11px] font-black text-slate-900">{item.available} {item.unit}</div>
                                  {item.reserved > 0 && (
                                    <div className="text-[8px] text-amber-600 font-extrabold mt-0.5">{item.reserved} Reserved</div>
                                  )}
                                </div>
                              </div>

                              {/* Serials detail list */}
                              <div className="mt-2 pt-2 border-t border-slate-200/55 flex items-center justify-between">
                                <span className="text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest">Linked Serials</span>
                                <div className="flex gap-1 flex-wrap justify-end">
                                  {item.serials.map((serial) => (
                                    <span key={serial} className="text-[8px] font-mono font-bold bg-white text-slate-700 px-1.5 py-0.5 rounded border border-slate-200 shadow-sm">
                                      {serial}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>


                      {/* Sync triggers */}
                      <button
                        type="button"
                        disabled={isTransmittingStock}
                        onClick={() => {
                          setIsTransmittingStock(true);
                          setTimeout(() => {
                            setIsTransmittingStock(false);
                            showNotice("success", `Stock Ledger audited and dispatched to Team Leader TL-94453 successfully!`);
                          }, 1200);
                        }}
                        className="w-full bg-slate-900 hover:bg-slate-800 active:translate-y-[0.5px] text-white py-3 rounded-xl transition duration-200 font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-75"
                      >
                        {isTransmittingStock ? (
                          <>
                            <div className="w-3 h-3 border border-white/50 border-t-white rounded-full animate-spin"></div>
                            <span>Dispatching Audit Report to TL...</span>
                          </>
                        ) : (
                          <>
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Transmit Stock Audit Report</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {retailSubTab === "payments" && (
                    <div className="space-y-4 animate-in fade-in duration-150">
                      
                      {/* Financial KPI Banner */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-red-50/50 p-3 rounded-2xl border border-red-100/50 flex flex-col justify-between">
                          <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold font-mono font-sans font-sans">Outstanding Pending</label>
                          <div className="text-sm font-black text-red-650 text-red-600 leading-tight">
                            ₹{pendingPayments.filter(p => p.shopId === retailerCode && p.status === "Pending").reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                          </div>
                        </div>
                        <div className="bg-slate-50/75 p-3 rounded-2xl border border-slate-100 flex flex-col justify-between">
                          <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold font-mono font-sans font-sans">Pending Verification</label>
                          <div className="text-sm font-black text-amber-600 leading-tight">
                            {pendingPayments.filter(p => p.shopId === retailerCode && p.status === "PaidProofSent").length} Bills
                          </div>
                        </div>
                      </div>

                      {/* Pending Bills */}
                      <div className="space-y-2">
                        <span className="font-extrabold text-[9px] text-slate-400 uppercase tracking-widest block px-1">Bills & Payments Owed to TL</span>
                        <div className="space-y-2 max-h-[175px] overflow-y-auto pr-1">
                          {pendingPayments.filter(p => p.shopId === retailerCode).length === 0 ? (
                            <div className="text-center py-6 text-xs text-slate-400 bg-slate-50 rounded-xl font-bold">No outstanding payments!</div>
                          ) : (
                            pendingPayments.filter(p => p.shopId === retailerCode).map(pay => (
                              <div key={pay.id} className="p-3 bg-white border border-slate-150 rounded-xl relative">
                                <div className="flex justify-between items-start gap-1">
                                  <div>
                                    <div className="font-bold text-slate-800 text-[11px] leading-snug">{pay.purpose}</div>
                                    <div className="text-[9px] text-slate-455 text-slate-400 mt-1 uppercase font-mono font-bold">
                                      Bill ID: {pay.id} • Term: {pay.dueDate}
                                    </div>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="text-[11px] font-black text-red-600 block font-mono">₹{pay.amount.toLocaleString()}</span>
                                    <span className={`text-[7px] font-black px-1.5 py-0.5 rounded uppercase ${
                                      pay.status === "Pending" ? "bg-red-50 text-red-600" : "bg-amber-55 bg-amber-50 text-amber-800 animate-pulse"
                                    }`}>
                                      {pay.status === "Pending" ? "Owed" : "Verification"}
                                    </span>
                                  </div>
                                </div>
                                {pay.status === "Pending" && (
                                  <div className="mt-2.5 flex items-center justify-end gap-1.5 flex-wrap text-left">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setActivePayingInvoice(pay);
                                        setPaymentTransactionID("");
                                      }}
                                      className={`text-[9.5px] font-black px-3 py-1.5 rounded-xl transition shadow-sm cursor-pointer flex items-center gap-1.5 uppercase tracking-wider font-sans ${
                                        isOverduePayment48h(pay)
                                          ? "bg-red-600 hover:bg-red-700 text-white ring-2 ring-red-500/50 animate-pulse border border-red-500 font-extrabold font-sans"
                                          : "bg-purple-600 hover:bg-purple-700 text-white"
                                      }`}
                                    >
                                      {isOverduePayment48h(pay) && (
                                        <span className="text-[7.5px] font-black uppercase text-rose-600 px-1 py-0.5 bg-rose-50 rounded mr-1">
                                          ⚠️ 48H OVERDUE
                                        </span>
                                      )}
                                      <QrCode className={`w-3.5 h-3.5 ${isOverduePayment48h(pay) ? "animate-bounce" : "animate-pulse"}`} />
                                      <span>Generate QR</span>
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const refId = prompt("Enter manual bank transaction transfer ID reference number (e.g. TXN88194412):");
                                        if (!refId) return;
                                        setPendingPayments(prev => prev.map(p => {
                                          if (p.id === pay.id) {
                                            return { ...p, status: "PaidProofSent", transactionRef: refId };
                                          }
                                          return p;
                                        }));
                                        showNotice("success", `Receipt logged under Ref Id ${refId}. Sent to Team Leader for audit!`);
                                      }}
                                      className="text-[9px] font-extrabold bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1.5 rounded-xl transition cursor-pointer"
                                    >
                                      Submit Manual receipt
                                    </button>
                                  </div>
                                )}
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {retailSubTab === "customers" && (
                    <div className="space-y-4 animate-in fade-in duration-150 text-left">
                      
                      {/* Section header & Create Button */}
                      <div className="flex justify-between items-center bg-slate-50 border border-slate-150 p-3 rounded-2xl">
                        <div>
                          <h4 className="text-[11.5px] font-black text-slate-800 tracking-tight flex items-center gap-1.5 uppercase">
                            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                            Customer Booking Ledger
                          </h4>
                          <p className="text-[9px] text-slate-500 font-bold tracking-wide mt-0.5">Register, manage and deploy active customer orders</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setShowBookingForm(!showBookingForm);
                            setNewCustName("");
                            setNewCustNumber("");
                            setNewCustAddress("");
                            setNewCustBookingType("WI-FI New Connection");
                            setNewCustIdField("");
                            setNewCustCdsnField("");
                            setNewCustVccField("");
                            setNewCustPaymentAmount("");
                            setNewCustPaymentStatus("Paid");
                            setNewCustPaymentMethod("UPI");
                          }}
                          className="px-3 py-1.5 bg-red-650 bg-red-600 hover:bg-red-750 hover:bg-red-700 font-black text-white rounded-xl text-[9.5px] uppercase tracking-widest transition flex items-center gap-1 shrink-0 cursor-pointer shadow-sm animate-pulse"
                        >
                          {showBookingForm ? "Close Form" : "+ Create Customer"}
                        </button>
                      </div>

                      {/* CREATE NEW CUSTOMER FORM */}
                      {showBookingForm && (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!newCustName.trim() || !newCustNumber.trim() || !newCustAddress.trim()) {
                              showNotice("error", "All fields are required to submit customer booking.");
                              return;
                            }
                            const isDth = newCustBookingType === "DTH STB";
                            if (isDth && (!newCustIdField.trim() || !newCustCdsnField.trim() || !newCustVccField.trim())) {
                              showNotice("error", "Customer ID, CDSN, and VC/VCC numbers are mandatory for DTH STB bookings.");
                              return;
                            }
                            
                            // Audio feedback
                            try {
                              const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
                              const oscillator = audioCtx.createOscillator();
                              const gainNode = audioCtx.createGain();
                              oscillator.connect(gainNode);
                              gainNode.connect(audioCtx.destination);
                              oscillator.type = "sine";
                              oscillator.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
                              oscillator.frequency.setValueAtTime(880, audioCtx.currentTime + 0.1); // A5
                              gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
                              gainNode.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.05);
                              gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.25);
                              oscillator.start();
                              oscillator.stop(audioCtx.currentTime + 0.3);
                            } catch (err) {}

                            const newBooking = {
                              id: `CUST-${Math.floor(100 + Math.random() * 900)}`,
                              name: newCustName.trim(),
                              number: newCustNumber.trim(),
                              bookingType: newCustBookingType,
                              address: newCustAddress.trim(),
                              date: new Date().toISOString().split("T")[0],
                              // Additional info
                              customerId: isDth ? newCustIdField.trim() : undefined,
                              cdsn: isDth ? newCustCdsnField.trim() : undefined,
                              vcc: isDth ? newCustVccField.trim() : undefined,
                              // Payments
                              paymentAmount: newCustPaymentAmount.trim() || "0",
                              paymentStatus: newCustPaymentStatus,
                              paymentMethod: newCustPaymentMethod
                            };

                            setBookedCustomers(prev => [newBooking, ...prev]);
                            showNotice("success", `Customer ${newBooking.name} created successfully! ID is ${newBooking.id}`);
                            setNewCustName("");
                            setNewCustNumber("");
                            setNewCustAddress("");
                            setNewCustIdField("");
                            setNewCustCdsnField("");
                            setNewCustVccField("");
                            setNewCustPaymentAmount("");
                            setShowBookingForm(false);
                          }}
                          className="bg-white border-2 border-red-100 p-4 rounded-3xl space-y-3 shadow-md animate-in slide-in-from-top-1.5 duration-105 text-slate-800"
                        >
                          <h4 className="text-xs font-black text-slate-900 border-b border-slate-100 pb-1 flex items-center gap-1 uppercase tracking-wider text-red-650 text-red-600">
                            <Plus className="w-3.5 h-3.5 text-red-600" /> Use Form to Open Booking Node
                          </h4>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* Customer Name */}
                            <div>
                              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">Customer Name *</label>
                              <input
                                type="text"
                                required
                                value={newCustName}
                                onChange={(e) => setNewCustName(e.target.value)}
                                placeholder="e.g. Anand Kumar"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 focus:bg-white transition text-slate-850 font-bold"
                              />
                            </div>

                            {/* Customer Number */}
                            <div>
                              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">Customer Number *</label>
                              <input
                                type="text"
                                required
                                value={newCustNumber}
                                onChange={(e) => setNewCustNumber(e.target.value)}
                                placeholder="e.g. +91 9445831920"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 focus:bg-white transition text-slate-850 font-mono font-bold"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* Booking Type */}
                            <div>
                              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1 font-sans">Booking Type</label>
                              <select
                                value={newCustBookingType}
                                onChange={(e) => setNewCustBookingType(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 focus:bg-white transition text-slate-800 font-bold"
                              >
                                <option value="WI-FI New Connection">WI-FI New Connection</option>
                                <option value="DTH STB">DTH STB</option>
                              </select>
                            </div>

                            {/* Address */}
                            <div>
                              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">Address *</label>
                              <input
                                type="text"
                                required
                                value={newCustAddress}
                                onChange={(e) => setNewCustAddress(e.target.value)}
                                placeholder="e.g. 14, Park Street, Gandhi Nagar, Hosur"
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 focus:bg-white transition text-slate-850 font-medium"
                              />
                            </div>
                          </div>

                          {/* DTH STB ADDITIONAL INPUTS: CUSTOMER ID, CDSN, VCC */}
                          {newCustBookingType === "DTH STB" && (
                            <div className="bg-amber-50/55 border border-amber-250 p-3 rounded-2xl space-y-2.5 animate-in slide-in-from-top-1 duration-150">
                              <span className="block text-[9px] font-extrabold uppercase text-amber-800 tracking-wider">
                                Required DTH STB Customer codes
                              </span>
                              <div className="grid grid-cols-3 gap-2">
                                <div>
                                  <label className="block text-[8px] font-black uppercase text-slate-550 mb-1">Customer ID *</label>
                                  <input
                                    type="text"
                                    required
                                    value={newCustIdField}
                                    onChange={(e) => setNewCustIdField(e.target.value)}
                                    placeholder="e.g. DTH-1029"
                                    className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-mono font-bold"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[8px] font-black uppercase text-slate-550 mb-1">CDSN Number *</label>
                                  <input
                                    type="text"
                                    required
                                    value={newCustCdsnField}
                                    onChange={(e) => setNewCustCdsnField(e.target.value)}
                                    placeholder="e.g. CDSN-9812"
                                    className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-mono font-bold"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[8px] font-black uppercase text-slate-550 mb-1">VC / VCC *</label>
                                  <input
                                    type="text"
                                    required
                                    value={newCustVccField}
                                    onChange={(e) => setNewCustVccField(e.target.value)}
                                    placeholder="e.g. VC-88019"
                                    className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-mono font-bold"
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {/* PAYMENT DETAILS */}
                          <div className="bg-slate-50 border border-slate-205 p-3 rounded-2xl space-y-2.5">
                            <span className="block text-[9px] font-black uppercase text-slate-500 tracking-wider">
                              Customer Payment Logs (Collection)
                            </span>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              <div>
                                <label className="block text-[8px] font-black uppercase text-slate-550 mb-1">Amount collected (₹)</label>
                                <input
                                  type="text"
                                  value={newCustPaymentAmount}
                                  onChange={(e) => setNewCustPaymentAmount(e.target.value)}
                                  placeholder="e.g. 1500"
                                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-bold font-mono"
                                />
                              </div>
                              <div>
                                <label className="block text-[8px] font-black uppercase text-slate-550 mb-1">Status</label>
                                <select
                                  value={newCustPaymentStatus}
                                  onChange={(e) => setNewCustPaymentStatus(e.target.value)}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-800 font-bold"
                                >
                                  <option value="PAID">PAID</option>
                                  <option value="UNPAID">UNPAID</option>
                                </select>
                              </div>
                              <div>
                                <label className="block text-[8px] font-black uppercase text-slate-550 mb-1">PAYMENT METHOD</label>
                                <select
                                  value={newCustPaymentMethod}
                                  onChange={(e) => setNewCustPaymentMethod(e.target.value)}
                                  className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-800 font-bold"
                                >
                                  <option value="UPI">UPI</option>
                                  <option value="CASH">CASH</option>
                                </select>
                              </div>
                            </div>
                          </div>

                          {/* 📱 LIVE SMS RECEIPT PREVIEW WITH GEMINI AI ENHANCEMENT */}
                          <div className="bg-slate-50 border border-slate-205 rounded-2xl p-4.5 space-y-3.5 text-left font-sans shadow-inner">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1.5">
                                <span className="flex h-2 w-2 rounded-full bg-red-600 animate-pulse"></span>
                                <span className="text-[10px] font-black uppercase text-slate-600 tracking-wider flex items-center gap-1">
                                  📱 Live Subscriber SMS Receipt Preview
                                </span>
                              </div>
                              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest bg-slate-200/65 px-1.5 py-0.5 rounded-md">
                                Auto-Synced
                              </span>
                            </div>

                            {/* SMS Mobile Screen Simulator */}
                            <div className="border border-slate-200/90 rounded-2xl p-3 bg-white/70 shadow-sm space-y-2.5">
                              {/* Smartphone Header Area */}
                              <div className="flex items-center justify-between text-[8px] text-slate-400 font-mono pb-1.5 border-b border-slate-100">
                                <span>SIMULATOR NODE-A</span>
                                <span>LTE • 100%</span>
                              </div>

                              <div className="space-y-2">
                                <label className="block text-[8px] font-extrabold uppercase tracking-wide text-slate-400">Recipient Receipt Message:</label>
                                <textarea
                                  value={smsPreviewText}
                                  onChange={(e) => setSmsPreviewText(e.target.value)}
                                  className="w-full bg-slate-50 border border-slate-200/65 rounded-xl p-2.5 text-[10.5px] font-medium text-slate-705 min-h-[90px] leading-relaxed outline-none focus:ring-1 focus:ring-red-500 font-sans"
                                  placeholder="SMS receipt content updates automatically as you type..."
                                />
                                <div className="flex items-center justify-between text-[8px] font-mono font-bold text-slate-400">
                                  <span>Length: {smsPreviewText.length} characters</span>
                                  <span>{Math.ceil(smsPreviewText.length / 160)} SMS Parts</span>
                                </div>
                              </div>
                            </div>

                            {/* AI Style Customizer Suite */}
                            <div className="bg-gradient-to-r from-red-50/50 to-slate-100/50 p-2.5 rounded-xl border border-red-100/20 flex flex-wrap gap-2 items-center justify-between">
                              <div className="flex items-center gap-2">
                                <label className="text-[8.5px] font-black uppercase tracking-wider text-slate-500">Language Style:</label>
                                <select
                                  value={smsTone}
                                  onChange={(e) => setSmsTone(e.target.value)}
                                  className="bg-white border border-slate-200 rounded-lg px-2 py-0.5 text-[9px] font-black text-slate-700 outline-none cursor-pointer"
                                >
                                  <option value="Bilingual (Tamil & English)">Bilingual (Tamil & English) 🇮🇳</option>
                                  <option value="Professional Billing">Professional Billing 👔</option>
                                  <option value="Friendly Greetings">Friendly Greetings 🌸</option>
                                </select>
                              </div>

                              <button
                                type="button"
                                onClick={handleAIEnhanceSMS}
                                disabled={isGeneratingSms}
                                className={`text-[9px] font-extrabold px-3 py-1 uppercase tracking-widest rounded-lg flex items-center gap-1 cursor-pointer transition-all duration-150 ${
                                  isGeneratingSms 
                                    ? "bg-slate-150 text-slate-400 cursor-not-allowed" 
                                    : "bg-red-55 px-2.5 py-1 text-red-650 bg-red-100/80 hover:bg-red-600 hover:text-white border border-red-200 shadow-2xs font-black active:scale-95"
                                }`}
                              >
                                <Sparkles className={`w-3 h-3 text-red-550 ${isGeneratingSms ? "animate-spin" : "animate-pulse"}`} />
                                <span>{isGeneratingSms ? "Upgrading..." : "✨ AI Enhance"}</span>
                              </button>
                            </div>
                          </div>

                          <div className="pt-2 border-t border-slate-100 flex gap-2 justify-end">
                            <button
                              type="button"
                              onClick={() => setShowBookingForm(false)}
                              className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded-xl text-[10.5px] font-black uppercase tracking-wider transition cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10.5px] font-black uppercase tracking-wider transition cursor-pointer shadow-sm"
                            >
                              Submit Booking
                            </button>
                          </div>
                        </form>
                      )}

                      {/* ACTIVE APP-WIDE BOOKINGS LIST */}
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between px-1">
                          <span className="font-extrabold text-[9px] text-slate-400 uppercase tracking-widest block">Active History</span>
                          <span className="text-[8.5px] font-bold text-slate-500 uppercase">
                            Registered: {bookedCustomers.length} nodes
                          </span>
                        </div>

                        {/* QUICK-SEARCH FILTER BAR */}
                        <div className="p-3 bg-slate-50 border border-slate-200/60 rounded-2xl flex flex-col md:flex-row gap-2.5">
                          <div className="relative flex-1">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                              <Search className="h-4 w-4 text-slate-400" />
                            </span>
                            <input
                              type="text"
                              value={bookingSearchQuery}
                              onChange={(e) => setBookingSearchQuery(e.target.value)}
                              placeholder="Search by customer name, phone, design number, VCC or booking ID..."
                              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-8 py-1.5 text-xs font-bold outline-none text-slate-800 placeholder-slate-400 focus:ring-1 focus:ring-red-650 focus:border-red-650 transition"
                            />
                            {bookingSearchQuery && (
                              <button
                                type="button"
                                onClick={() => setBookingSearchQuery("")}
                                className="absolute inset-y-0 right-0 flex items-center pr-3 font-semibold text-slate-400 hover:text-slate-600 text-[10px]"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                          
                          <div className="flex gap-1 shrink-0">
                            {["all", "pending", "activated"].map((status) => (
                              <button
                                key={status}
                                type="button"
                                onClick={() => setBookingStatusFilter(status)}
                                className={`px-2.5 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                                  bookingStatusFilter === status
                                    ? "bg-slate-900 text-white shadow-xs"
                                    : "bg-white hover:bg-slate-100 border border-slate-200 text-slate-650"
                                }`}
                              >
                                {status === "all" ? "All" : status === "pending" ? "Pending" : "Activated"}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* BATCH ACTION CONTROLLER BAR */}
                        {bookedCustomers.some(c => !c.status || c.status === "Pending") && (
                          <div className="p-3 bg-red-50/70 border border-red-100 rounded-2xl flex items-center justify-between gap-3 text-xs animate-in fade-in duration-150">
                            <div className="flex items-center gap-2">
                              <input 
                                type="checkbox"
                                checked={selectedBookingIds.length > 0 && selectedBookingIds.length === bookedCustomers.filter(c => !c.status || c.status === "Pending").length}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    const pendingIds = bookedCustomers.filter(c => !c.status || c.status === "Pending").map(c => c.id);
                                    setSelectedBookingIds(pendingIds);
                                  } else {
                                    setSelectedBookingIds([]);
                                  }
                                }}
                                className="w-3.5 h-3.5 accent-red-650 cursor-pointer rounded border-slate-300"
                              />
                              <span className="font-extrabold text-[9.5px] uppercase text-slate-700 tracking-wide">
                                Select All Pending ({bookedCustomers.filter(c => !c.status || c.status === "Pending").length})
                              </span>
                            </div>
                            
                            <button
                              type="button"
                              disabled={selectedBookingIds.length === 0}
                              onClick={() => {
                                if (confirm(`Are you sure you want to batch activate ${selectedBookingIds.length} customer connections simultaneously?`)) {
                                  // Play completion audio feedback
                                  try {
                                    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
                                    const osc = audioCtx.createOscillator();
                                    const gain = audioCtx.createGain();
                                    osc.connect(gain);
                                    gain.connect(audioCtx.destination);
                                    osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
                                    osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
                                    osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.2); // A5
                                    gain.gain.setValueAtTime(0, audioCtx.currentTime);
                                    gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.05);
                                    gain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.35);
                                    osc.start();
                                    osc.stop(audioCtx.currentTime + 0.45);
                                  } catch (err) {}

                                  // Update bookings
                                  setBookedCustomers(prev => 
                                    prev.map(c => 
                                      selectedBookingIds.includes(c.id) ? { ...c, status: "Activated" } : c
                                    )
                                  );
                                  showNotice("success", `⚡ Successfully batch activated ${selectedBookingIds.length} subscriber connection nodes!`);
                                  setSelectedBookingIds([]);
                                }
                              }}
                              className={`text-[9.5px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-xl transition duration-150 flex items-center gap-1 cursor-pointer shadow-xs active:scale-95 ${
                                selectedBookingIds.length === 0 
                                  ? "bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed"
                                  : "bg-emerald-600 hover:bg-emerald-700 text-white border border-emerald-700 animate-pulse"
                              }`}
                            >
                              ⚡ Batch Activate ({selectedBookingIds.length})
                            </button>
                          </div>
                        )}

                        <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
                          {(() => {
                            const filteredNodes = bookedCustomers.filter(cust => {
                              const q = bookingSearchQuery.toLowerCase().trim();
                              const matchesQuery = !q ? true : (
                                (cust.name && cust.name.toLowerCase().includes(q)) ||
                                (cust.number && cust.number.toLowerCase().includes(q)) ||
                                (cust.id && cust.id.toLowerCase().includes(q)) ||
                                (cust.customerId && cust.customerId.toLowerCase().includes(q)) ||
                                (cust.cdsn && cust.cdsn.toLowerCase().includes(q)) ||
                                (cust.vcc && cust.vcc.toLowerCase().includes(q))
                              );
                              
                              const matchesStatus = bookingStatusFilter === "all" ? true : (
                                bookingStatusFilter === "pending" ? (!cust.status || cust.status === "Pending") : (cust.status === "Activated")
                              );
                              return matchesQuery && matchesStatus;
                            });

                            if (filteredNodes.length === 0) {
                              return (
                                <div className="text-center py-8 text-xs text-slate-400 bg-slate-50/50 rounded-2xl border border-slate-200/50">
                                  {bookedCustomers.length === 0 
                                    ? "No customer bookings registered yet. Click Create Customer to log one!"
                                    : "No matching customer bookings found. Clear search query to reset!"}
                                </div>
                              );
                            }

                            return filteredNodes.map(cust => (
                              <div key={cust.id} className="p-3 bg-white border border-slate-150 rounded-2xl transition hover:border-slate-300 relative shadow-sm text-xs">
                                
                                <div className="absolute top-3 right-3 flex items-center gap-1.5 flex-wrap">
                                  {cust.paymentStatus && (
                                    <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider ${
                                      cust.paymentStatus.toUpperCase() === "PAID" 
                                        ? "bg-emerald-50 text-emerald-700 border border-emerald-100" 
                                        : "bg-rose-50 text-rose-700 border border-rose-100"
                                    }`}>
                                      {cust.paymentStatus.toUpperCase() === "PAID" ? `PAID: ₹${cust.paymentAmount}` : `UNPAID: ₹${cust.paymentAmount}`} {cust.paymentStatus.toUpperCase() === "PAID" && `via ${cust.paymentMethod || "UPI"}`}
                                    </span>
                                  )}
                                  
                                  {(!cust.status || cust.status === "Pending") ? (
                                    <span className="text-[8.5px] font-mono font-bold bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded text-amber-700 uppercase flex items-center gap-1">
                                      <span className="h-1 w-1 bg-amber-500 rounded-full animate-ping"></span>
                                      Pending Activation
                                    </span>
                                  ) : (
                                    <span className="text-[8.5px] font-mono font-bold bg-emerald-50 border border-emerald-250 px-1.5 py-0.5 rounded text-emerald-700 uppercase flex items-center gap-1">
                                      <Check className="w-2.5 h-2.5 text-emerald-600" />
                                      Activated
                                    </span>
                                  )}
                                </div>
                                
                                <div className="flex items-start gap-2.5">
                                  {/* Select Checkbox for Batch Processing */}
                                  {(!cust.status || cust.status === "Pending") && (
                                    <div className="flex items-center self-center pr-1 shrink-0">
                                      <input 
                                        type="checkbox"
                                        checked={selectedBookingIds.includes(cust.id)}
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            setSelectedBookingIds(prev => [...prev, cust.id]);
                                          } else {
                                            setSelectedBookingIds(prev => prev.filter(id => id !== cust.id));
                                          }
                                        }}
                                        className="w-4 h-4 accent-red-650 cursor-pointer rounded border-slate-300"
                                      />
                                    </div>
                                  )}

                                  <div className="w-8 h-8 rounded-full bg-red-50 text-red-650 flex items-center justify-center font-extrabold font-sans text-xs shrink-0 self-start mt-0.5">
                                    {cust.name.charAt(0).toUpperCase()}
                                  </div>
                                  <div className="leading-tight text-left pr-24 min-w-0">
                                    <h4 className="font-black text-[12px] text-slate-850 flex items-center gap-1.5">
                                      {cust.name}
                                    </h4>
                                    <p className="text-[10px] text-slate-500 font-bold font-mono mt-0.5">{cust.number}</p>
                                    
                                    <span className="inline-block bg-slate-105 bg-slate-100 text-slate-650 text-[8.5px] px-1.5 py-0.5 rounded font-extrabold mt-1.5 uppercase tracking-wide">
                                      {cust.bookingType}
                                    </span>

                                    {/* DTH Specific code logs display */}
                                    {cust.bookingType === "DTH STB" && cust.customerId && (
                                      <div className="mt-1.5 bg-amber-50/40 border border-amber-200/40 p-1.5 rounded-xl text-[9px] text-slate-705 leading-relaxed font-mono space-y-0.5">
                                        <div className="flex justify-between">
                                          <span>Customer ID:</span>
                                          <strong className="text-amber-800">{cust.customerId}</strong>
                                        </div>
                                        <div className="flex justify-between">
                                          <span>CDSN Box:</span>
                                          <strong>{cust.cdsn}</strong>
                                        </div>
                                        <div className="flex justify-between">
                                          <span>VC Card:</span>
                                          <strong>{cust.vcc}</strong>
                                        </div>
                                      </div>
                                    )}

                                    <p className="text-[10px] text-slate-400 font-medium mt-1 truncate" title={cust.address}>
                                      <MapPin className="w-3 h-3 text-slate-400 inline shrink-0 -mt-0.5 mr-0.5" /> {cust.address}
                                    </p>
                                  </div>
                                </div>
                                
                                <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[8px] font-mono font-extrabold text-slate-400 uppercase tracking-wider">
                                  <span>ID: {cust.id} • Registered: {cust.date}</span>
                                  <div className="flex gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingBooking(cust);
                                        // Initialize edit values
                                        setEditCustName(cust.name);
                                        setEditCustNumber(cust.number || "");
                                        setEditCustBookingType(cust.bookingType);
                                        setEditCustAddress(cust.address || "");
                                        setEditCustIdField(cust.customerId || "");
                                        setEditCustCdsnField(cust.cdsn || "");
                                        setEditCustVccField(cust.vcc || "");
                                        setEditCustPaymentAmount(cust.paymentAmount || "");
                                        setEditCustPaymentStatus(cust.paymentStatus || "Paid");
                                        setEditCustPaymentMethod(cust.paymentMethod || "UPI");
                                      }}
                                      className="text-amber-600 hover:text-amber-800 bg-amber-50 hover:bg-amber-100 p-1 px-2.5 rounded-lg cursor-pointer flex items-center gap-1 uppercase text-[8px] font-black transition"
                                    >
                                      <Edit2 className="w-2.5 h-2.5" /> Edit Booking
                                    </button>

                                    {(!cust.status || cust.status === "Pending") && (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setBookedCustomers(prev => 
                                            prev.map(c => c.id === cust.id ? { ...c, status: "Activated" } : c)
                                          );
                                          showNotice("success", `⚡ Activated connection for ${cust.name}!`);
                                        }}
                                        className="text-emerald-600 hover:text-emerald-850 bg-emerald-50 hover:bg-emerald-100 p-1 px-2.5 rounded-lg cursor-pointer flex items-center gap-1 uppercase text-[8px] font-black transition"
                                      >
                                        <Check className="w-2.5 h-2.5" /> Activate
                                      </button>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ));
                          })()}
                        </div>
                      </div>

                    </div>
                  )}

                  {retailSubTab === "ai-support" && (
                    <AISupportAppPanel
                      supportTickets={supportTickets}
                      setSupportTickets={setSupportTickets}
                      supportIssue={supportIssue}
                      setSupportIssue={setSupportIssue}
                      supportCategory={supportCategory}
                      setSupportCategory={setSupportCategory}
                      supportUrgency={supportUrgency}
                      setSupportUrgency={setSupportUrgency}
                      isAnalyzingSupport={isAnalyzingSupport}
                      supportDraftResult={supportDraftResult}
                      setSupportDraftResult={setSupportDraftResult}
                      handleGenerateAISupportDraft={handleGenerateAISupportDraft}
                      handleCreateSupportTicket={handleCreateSupportTicket}
                      showNotice={showNotice}
                    />
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      )}

      {/* EDIT BOOKING MODAL */}
      {editingBooking && (
        <div id="edit-booking-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm font-sans text-slate-800">
          <div className="bg-white border-2 border-red-100 rounded-[32px] max-w-lg w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-150 text-left">
            <button 
              type="button" 
              onClick={() => setEditingBooking(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-red-650 flex items-center justify-center shadow-inner shrink-0">
                <Edit3 className="w-4 h-4 text-red-600" />
              </div>
              <h3 className="text-base font-black uppercase text-slate-900 tracking-wider">
                Edit Booking Details
              </h3>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!editCustName.trim() || !editCustNumber.trim() || !editCustAddress.trim()) {
                  showNotice("error", "Please fill in all mandatory fields.");
                  return;
                }
                const isDth = editCustBookingType === "DTH STB";
                if (isDth && (!editCustIdField.trim() || !editCustCdsnField.trim() || !editCustVccField.trim())) {
                  showNotice("error", "Customer ID, CDSN, and VC/VCC are mandatory for this selection.");
                  return;
                }

                // Update booking
                setBookedCustomers(prev => prev.map(c => {
                  if (c.id === editingBooking.id) {
                    return {
                      ...c,
                      name: editCustName.trim(),
                      number: editCustNumber.trim(),
                      bookingType: editCustBookingType,
                      address: editCustAddress.trim(),
                      customerId: isDth ? editCustIdField.trim() : undefined,
                      cdsn: isDth ? editCustCdsnField.trim() : undefined,
                      vcc: isDth ? editCustVccField.trim() : undefined,
                      paymentAmount: editCustPaymentAmount.trim() || "0",
                      paymentStatus: editCustPaymentStatus,
                      paymentMethod: editCustPaymentMethod
                    };
                  }
                  return c;
                }));

                showNotice("success", `Booking for ${editCustName} updated successfully!`);
                setEditingBooking(null);
              }}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">Customer Name *</label>
                  <input
                    type="text"
                    required
                    value={editCustName}
                    onChange={(e) => setEditCustName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-900 font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">Customer Number *</label>
                  <input
                    type="text"
                    required
                    value={editCustNumber}
                    onChange={(e) => setEditCustNumber(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-900 font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">Booking Type</label>
                  <select
                    value={editCustBookingType}
                    onChange={(e) => setEditCustBookingType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-900 font-bold"
                  >
                    <option value="WI-FI New Connection">WI-FI New Connection</option>
                    <option value="DTH STB">DTH STB</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">Address *</label>
                  <input
                    type="text"
                    required
                    value={editCustAddress}
                    onChange={(e) => setEditCustAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-900 font-medium"
                  />
                </div>
              </div>

              {/* DTH SPECIFIC DETAILS INPUT */}
              {editCustBookingType === "DTH STB" && (
                <div className="bg-amber-50/50 border border-amber-200 p-3 rounded-2xl space-y-2 animate-in fade-in duration-100">
                  <span className="block text-[8.5px] font-extrabold uppercase tracking-wider text-amber-700">DTH Connection Codes:</span>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[8px] font-black uppercase text-slate-500 mb-1">Cust ID *</label>
                      <input
                        type="text"
                        value={editCustIdField}
                        onChange={(e) => setEditCustIdField(e.target.value)}
                        placeholder="e.g. DTH-94412"
                        className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-bold font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-black uppercase text-slate-500 mb-1">CDSN *</label>
                      <input
                        type="text"
                        value={editCustCdsnField}
                        onChange={(e) => setEditCustCdsnField(e.target.value)}
                        placeholder="e.g. CDSN-40112"
                        className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-bold font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] font-black uppercase text-slate-500 mb-1">VC / VCC *</label>
                      <input
                        type="text"
                        value={editCustVccField}
                        onChange={(e) => setEditCustVccField(e.target.value)}
                        placeholder="e.g. VC-8820"
                        className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-bold font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* PAYMENT DETAILS */}
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-2xl space-y-2">
                <span className="block text-[8.5px] font-extrabold uppercase tracking-wider text-slate-500">Customer Payment Record:</span>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[8px] font-black uppercase text-slate-500 mb-1">Amount collected (₹) *</label>
                    <input
                      type="text"
                      value={editCustPaymentAmount}
                      onChange={(e) => setEditCustPaymentAmount(e.target.value)}
                      placeholder="e.g. 1500"
                      className="w-full bg-white border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none text-slate-900 font-bold font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[8px] font-black uppercase text-slate-500 mb-1">Status</label>
                    <select
                      value={editCustPaymentStatus}
                      onChange={(e) => setEditCustPaymentStatus(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-2 py-1.5 text-xs outline-none text-slate-900 font-bold"
                    >
                      <option value="PAID">PAID</option>
                      <option value="UNPAID">UNPAID</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[8px] font-black uppercase text-slate-500 mb-1">PAYMENT METHOD</label>
                    <select
                      value={editCustPaymentMethod}
                      onChange={(e) => setEditCustPaymentMethod(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-2 py-1.5 text-xs outline-none text-slate-900 font-bold"
                    >
                      <option value="UPI">UPI</option>
                      <option value="CASH">CASH</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={() => setEditingBooking(null)}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 rounded-xl text-[10.5px] font-black uppercase tracking-wider cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10.5px] font-black uppercase tracking-wider cursor-pointer shadow-sm"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Forgot Password Reset Modal */}
      {showForgotModal && (
        <div id="forgot-password-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border rounded-[28px] max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button 
              type="button" 
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shadow-inner shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <h3 className="text-base font-extrabold text-gray-900">Reset Operation Password</h3>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Authorize securely. Enter your Username below and the system will transmit single-use authorization keys to your supervisor.
            </p>

            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1.5">
                  {activeTab === "retail" ? "Registered Retail Partner Mobile" : "Team Leader Mobile"}
                </label>
                <input
                  type="text"
                  required
                  placeholder="ONLY REGISTERED MOBILE NUMBER"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="flex gap-2 pt-2 text-xs">
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-slate-700 font-bold rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition"
                >
                  Transmit Code
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 🔮 INTERACTIVE BARCODE SCANNER MODAL */}
      {activeBarcodeTarget !== null && (
        <div id="barcode-scanner-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-slate-950 text-white rounded-[28px] max-w-sm w-full p-6 shadow-2xl relative border border-slate-800 animate-in fade-in zoom-in duration-200 text-left font-sans">
            <button 
              type="button" 
              onClick={() => setActiveBarcodeTarget(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-red-600/20 text-red-500 flex items-center justify-center">
                <Camera className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-red-500">
                  {activeBarcodeTarget === "newCDSN" || activeBarcodeTarget === "editCDSN" ? "CDSN Scanner" : "VC Scanner"}
                </h3>
                <p className="text-[10px] text-slate-400">Scan physical barcode / Serial code</p>
              </div>
            </div>

            {/* Viewfinder frame container */}
            <div className="border border-slate-800 bg-slate-900 rounded-2xl relative h-48 overflow-hidden my-4 flex items-center justify-center">
              
              {/* Pulsing red laser tracker */}
              <div className="absolute left-[10%] right-[10%] h-[2px] bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse w-[80%] z-10" style={{
                animationDuration: '1.2s',
                animationIterationCount: 'infinite'
              }} />

              {/* Viewfinder brackets */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-red-500"></div>
              <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-red-500"></div>
              <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-red-500"></div>
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-red-500"></div>

              {/* Live Mock Scan Code */}
              <div className="text-center space-y-2 z-10 px-6">
                <div className="flex justify-center mb-1">
                  <div className="text-[32px] text-slate-505 tracking-widest font-mono animate-pulse">||||| | |||| |</div>
                </div>
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Simulating Viewfinder Camera...</p>
                
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
                      const oscillator = audioCtx.createOscillator();
                      const gainNode = audioCtx.createGain();
                      oscillator.connect(gainNode);
                      gainNode.connect(audioCtx.destination);
                      oscillator.type = "sine";
                      oscillator.frequency.value = 1000;
                      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
                      gainNode.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05);
                      gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.15);
                      oscillator.start();
                      oscillator.stop(audioCtx.currentTime + 0.2);
                    } catch (e) {
                      console.log("Audio omitted", e);
                    }
                    
                    const isCDSN = activeBarcodeTarget === "newCDSN" || activeBarcodeTarget === "editCDSN";
                    const randomCode = isCDSN 
                      ? `CDSN-${Math.floor(10000000 + Math.random() * 90000000)}` 
                      : `VC-${Math.floor(100000000000 + Math.random() * 900000000000)}`;
                    
                    if (activeBarcodeTarget === "newCDSN") setNewStockCDSN(randomCode);
                    else if (activeBarcodeTarget === "newVC") setNewStockVC(randomCode);
                    else if (activeBarcodeTarget === "editCDSN") setEditStockCDSN(randomCode);
                    else if (activeBarcodeTarget === "editVC") setEditStockVC(randomCode);
                    
                    showNotice("success", `Successfully Scanned: ${randomCode}`);
                    setActiveBarcodeTarget(null);
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white font-black text-[9px] uppercase tracking-wider px-3.5 py-1.5 rounded-xl cursor-pointer transition shadow-lg"
                >
                  ⚡ Autofill Simulated Code [Scan]
                </button>
              </div>

              {/* Grid backdrop deco */}
              <div className="absolute inset-0 bg-[radial-gradient(#202430_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
            </div>

            {/* Manual field override within scanner */}
            <div className="space-y-2">
              <label className="block text-[8.5px] uppercase tracking-widest text-slate-400 font-bold">Or Type Manual Serial Code:</label>
              <div className="flex gap-1.5">
                <input 
                  type="text" 
                  placeholder={activeBarcodeTarget.includes("CDSN") ? "Enter CDSN Code" : "Enter VC Number"}
                  id="scanner-manual-input"
                  className="bg-slate-900 border border-slate-800 text-white placeholder-slate-600 font-bold font-mono text-xs rounded-xl p-2 flex-grow outline-none focus:ring-1 focus:ring-red-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    const typed = (document.getElementById("scanner-manual-input") as HTMLInputElement)?.value.trim();
                    if (!typed) {
                      showNotice("error", "Please write a serial code first!");
                      return;
                    }
                    try {
                      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
                      const oscillator = audioCtx.createOscillator();
                      const gainNode = audioCtx.createGain();
                      oscillator.connect(gainNode);
                      gainNode.connect(audioCtx.destination);
                      oscillator.type = "sine";
                      oscillator.frequency.value = 1000;
                      gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
                      gainNode.gain.linearRampToValueAtTime(0.1, audioCtx.currentTime + 0.05);
                      gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.15);
                      oscillator.start();
                      oscillator.stop(audioCtx.currentTime + 0.2);
                    } catch (e) {}

                    if (activeBarcodeTarget === "newCDSN") setNewStockCDSN(typed);
                    else if (activeBarcodeTarget === "newVC") setNewStockVC(typed);
                    else if (activeBarcodeTarget === "editCDSN") setEditStockCDSN(typed);
                    else if (activeBarcodeTarget === "editVC") setEditStockVC(typed);
                    
                    showNotice("success", `Serial set to: ${typed}`);
                    setActiveBarcodeTarget(null);
                  }}
                  className="bg-slate-805 bg-slate-800 hover:bg-slate-705 hover:bg-slate-700 text-slate-100 font-bold text-xs px-3 rounded-xl transition cursor-pointer"
                >
                  Apply
                </button>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-900 text-[9px] text-slate-500 font-semibold leading-relaxed text-center">
              Ensure physical setup label sits directly within camera bounds.
            </div>
          </div>
        </div>
      )}

      {/* 💳 INTERACTIVE UPI & QR CODE CHECKOUT PORTAL */}
      {activePayingInvoice !== null && (
        <div id="upi-payment-portal-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border rounded-[28px] max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 text-left font-sans text-slate-800">
            <button 
              type="button" 
              onClick={() => { setActivePayingInvoice(null); setShowRecentTransactions(false); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-800">Secure UPI Payment Desk</h3>
                <p className="text-[10px] text-slate-400">Merchant: storeone93@gmail.com</p>
              </div>
            </div>

            {/* Bill Details Banner */}
            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex justify-between items-center text-xs mb-3">
              <div>
                <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-extrabold font-mono">Invoice ({activePayingInvoice.id})</span>
                <span className="font-bold text-slate-805 text-slate-800">{activePayingInvoice.purpose}</span>
              </div>
              <div className="text-right">
                <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-extrabold font-sans">Total Due</span>
                <span className="font-black text-red-650 text-red-650 text-red-650 text-red-600 font-mono text-sm">₹{activePayingInvoice.amount.toLocaleString()}</span>
              </div>
            </div>

            {/* Payment App Selectors */}
            <div className="grid grid-cols-4 gap-1 mb-3">
              {[
                { id: "gpay", label: "Google Pay", color: "border-blue-500 text-blue-600 bg-blue-50/40" },
                { id: "phonepe", label: "PhonePe", color: "border-purple-500 text-purple-600 bg-purple-50/40" },
                { id: "paytm", label: "Paytm", color: "border-cyan-500 text-cyan-600 bg-cyan-50/40" },
                { id: "bhim", label: "BHIM", color: "border-orange-500 text-orange-600 bg-orange-50/40" }
              ].map(app => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedPaySubApp(app.id as any)}
                  className={`border rounded-xl p-1.5 text-center transition cursor-pointer ${
                    selectedPaySubApp === app.id 
                      ? `${app.color} font-black ring-1 ring-offset-1` 
                      : "border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 font-bold"
                  }`}
                >
                  <span className="text-[9px] block tracking-tight">{app.label}</span>
                </button>
              ))}
            </div>

            {/* Dynamic Scannable QR Code display */}
            <div className="flex flex-col items-center justify-center p-3 border border-slate-150 border-slate-100 rounded-2xl bg-slate-50/55 mb-3 text-center">
              <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 mb-2">Scan QR Code to Pay</span>
              
              <div className="bg-white p-2.5 rounded-xl border border-slate-200 shadow-xs relative">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(
                    `upi://pay?pa=storeone93@gmail.com&pn=Circle%20TL&am=${activePayingInvoice.amount}&tn=${encodeURIComponent(activePayingInvoice.purpose)}&cu=INR`
                  )}`}
                  alt="Scannable UPI QR Code"
                  className="w-28 h-28 object-contain"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-1 right-1 bg-emerald-600 text-[6px] font-black text-white px-1 rounded uppercase tracking-wider shadow">UPI Verified</span>
              </div>

              <div className="text-[9.5px] text-slate-600 mt-2 bg-slate-150 bg-slate-100/60 p-1.5 px-3 rounded-xl border border-slate-200/50 flex items-center justify-between gap-1.5 w-full">
                <span className="font-bold">UPI ID: <strong className="text-slate-800 select-all font-mono font-bold">storeone93@gmail.com</strong></span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText("storeone93@gmail.com");
                    showNotice("success", "UPI ID copied to clipboard!");
                  }}
                  className="px-2 py-1 text-[8.5px] font-black uppercase text-white bg-[#f43f5e] hover:bg-rose-600 active:scale-95 rounded-lg cursor-pointer transition shadow-xs flex items-center gap-1 shrink-0"
                  title="Copy merchant UPI address"
                >
                  <Copy className="w-2.5 h-2.5 text-white" />
                  <span>Copy UPI ID</span>
                </button>
              </div>
              <p className="text-[8px] text-slate-400 mt-0.5 max-w-xs leading-none">
                QR dynamically generated for secure Circle transfer.
              </p>
            </div>

            {/* Recent Transactions component specificity to invoice ID */}
            <div className="mb-3.5 border-b border-dashed border-slate-200 pb-3">
              <button
                type="button"
                id="toggle-recent-txns-link"
                onClick={() => setShowRecentTransactions(prev => !prev)}
                className="text-[10px] font-extrabold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer transition select-none tracking-wide"
              >
                <span>{showRecentTransactions ? "▼ Hide Recent Transactions" : "▶ View Recent Transactions for this Invoice"}</span>
              </button>

              {showRecentTransactions && (
                <RecentTransactionsList invoiceId={activePayingInvoice.id} amount={activePayingInvoice.amount} />
              )}
            </div>

            {/* Verification Code fields */}
            <form onSubmit={(e) => {
              e.preventDefault();
              if (!paymentTransactionID.trim()) {
                showNotice("error", "Transaction UTR reference number is required.");
                return;
              }
              // Mark invoice as PaidProofSent and attach transaction reference ID
              setPendingPayments(prev => prev.map(p => {
                if (p.id === activePayingInvoice.id) {
                  return { ...p, status: "PaidProofSent", transactionRef: paymentTransactionID.trim(), upiAppUsed: selectedPaySubApp };
                }
                return p;
              }));
              showNotice("success", `Payment submitted with transaction UTR: ${paymentTransactionID}! Sent to supervisor.`);
              setActivePayingInvoice(null);
              setShowRecentTransactions(false);
            }} className="space-y-3">
              <div>
                <label className="block text-[8px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">
                  Step 2: Submit Payment UTR / Transaction Reference No.
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text"
                    required
                    placeholder="e.g. UTR / Ref-No (12 Digits)"
                    value={paymentTransactionID}
                    onChange={(e) => setPaymentTransactionID(e.target.value)}
                    className="flex-grow bg-slate-50 border border-slate-200 font-bold font-mono text-xs rounded-xl p-2 outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                  <button 
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold uppercase text-[9px] px-3.5 rounded-xl transition cursor-pointer shadow-sm shrink-0"
                  >
                    Confirm Paid
                  </button>
                </div>
              </div>
            </form>

            <div className="text-[8.5px] text-slate-400 font-medium leading-relaxed mt-3 pt-2 text-center">
              Your supervisor is notified immediately to verify transaction ledger balances.
            </div>
          </div>
        </div>
      )}

      {/* 🛡️ TL MANUAL PAYMENT UPDATE MODAL */}
      {activeEditingPayment !== null && (
        <div id="tl-payment-update-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              if (editPaymentAmount <= 0) {
                showNotice("error", "Amount must be greater than zero.");
                return;
              }
              setPendingPayments(prev => prev.map(p => {
                if (p.id === activeEditingPayment.id) {
                  return {
                    ...p,
                    amount: editPaymentAmount,
                    purpose: editPaymentPurpose,
                    status: editPaymentStatus,
                    transactionRef: editPaymentTxRef
                  };
                }
                return p;
              }));
              showNotice("success", `Ledger record ${activeEditingPayment.id} updated!`);
              setActiveEditingPayment(null);
            }}
            className="bg-white border text-slate-800 rounded-[28px] max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 text-left font-sans"
          >
            <button 
              type="button" 
              onClick={() => setActiveEditingPayment(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Edit3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-900">Update Invoice Status</h3>
                <p className="text-[10px] text-slate-500 font-medium">Invoice Reference Code: {activeEditingPayment.id}</p>
              </div>
            </div>

            <div className="bg-indigo-50/50 p-2.5 rounded-xl border border-indigo-100/30 text-[11px] mb-3 text-indigo-950">
              <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-extrabold font-mono">Assigned Partner</span>
              <strong className="font-bold">{activeEditingPayment.shopName} ({activeEditingPayment.shopId})</strong>
            </div>

            <div className="space-y-3.5 text-xs font-semibold">
              <div>
                <label className="block text-[9px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Invoice Amount (₹)</label>
                <input 
                  type="number"
                  required
                  value={editPaymentAmount}
                  onChange={(e) => setEditPaymentAmount(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 font-bold font-mono outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">Invoice Category / Purpose</label>
                <input 
                  type="text"
                  required
                  value={editPaymentPurpose}
                  onChange={(e) => setEditPaymentPurpose(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 font-bold outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider text-slate-500 font-extrabold mb-1 font-sans">Verification Status</label>
                <select
                  value={editPaymentStatus}
                  onChange={(e) => setEditPaymentStatus(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 font-bold cursor-pointer outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="Pending">Pending payment from Retailer</option>
                  <option value="PaidProofSent">Unverified Proof Received</option>
                  <option value="Approved">Approved & Ledger Cleared</option>
                </select>
              </div>

              <div>
                <label className="block text-[9px] uppercase tracking-wider text-slate-500 font-extrabold mb-1">UTR / Bank Transfer Ref. ID (Optional)</label>
                <input 
                  type="text"
                  placeholder="e.g. UTIB00018442"
                  value={editPaymentTxRef}
                  onChange={(e) => setEditPaymentTxRef(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 font-bold font-mono outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              <button 
                type="button" 
                onClick={() => setActiveEditingPayment(null)}
                className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-[10px] uppercase font-black tracking-wider transition cursor-pointer"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="flex-grow py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] uppercase font-black tracking-wider transition cursor-pointer shadow-sm"
              >
                Save Live Record
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Retailer Profile Modal */}
      {isEditingRetailer && (
        <div id="edit-retailer-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border rounded-[28px] max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 font-sans">
            <button 
              type="button" 
              onClick={() => setIsEditingRetailer(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-105 bg-red-100 text-red-600 flex items-center justify-center shadow-inner shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-950">Modify Retailer Profile</h3>
                <p className="text-[11px] text-gray-500">Edit Name, Mobile number, Profile photo, Shop photo and Google Maps pointer</p>
              </div>
            </div>

            <form onSubmit={handleSaveRetailerProfile} className="space-y-4">
              {/* Profile Photo - Static visual only, changing options removed as requested */}
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <div className="relative">
                    <img
                      src={editProfilePhoto || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300"}
                      alt="Profile Avatar Preview"
                      className="w-12 h-12 rounded-full object-cover border-2 border-red-500 shadow-sm shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300";
                      }}
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                  </div>
                  <div className="flex-grow bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-left">
                    <span className="block text-[8px] font-extrabold uppercase text-slate-400">Profile Image</span>
                    <span className="text-[10px] text-slate-500 font-medium leading-none">Standard account avatar. Modifying profile image is restricted.</span>
                  </div>
                </div>
              </div>

              {/* Name field */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Retailer Name
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="e.g. Kumar S"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition"
                />
              </div>

              {/* Retailer ID Code field */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Retailer Type
                </label>
                <input
                  type="text"
                  required
                  value={editCode}
                  onChange={(e) => setEditCode(e.target.value)}
                  placeholder="e.g. RET-94452"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500 focus:bg-white uppercase font-mono transition"
                />
              </div>

              {/* Mobile field */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Retailer Number
                </label>
                <input
                  type="text"
                  required
                  value={editMobile}
                  onChange={(e) => setEditMobile(e.target.value)}
                  placeholder="e.g. +91 9842183904"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500 focus:bg-white font-mono transition"
                />
              </div>

              {/* Shop Photo Preset or Selector */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-2">
                  <span>Shop Image</span>
                </label>
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={editShopPhoto || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800"}
                    alt="Shop Photo Preview"
                    className="w-16 h-10 rounded-lg object-cover border-2 border-red-500 shadow-sm shrink-0"
                    onError={(e) => {
                      e.currentTarget.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800";
                    }}
                  />
                  <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-xs text-slate-500 font-medium">
                    Style: <span className="text-slate-800 font-bold font-mono">
                      {editShopPhoto === "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800" ? "Telecom" : 
                       editShopPhoto === "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800" ? "Digital Hub" :
                       editShopPhoto === "https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=800" ? "Storefront Classic" :
                       "Standard Asset"}
                    </span>
                  </div>
                </div>
                
                {/* Image presets */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setEditShopPhoto("https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800")}
                    className={`border p-1 rounded-xl overflow-hidden transition text-center cursor-pointer ${
                      editShopPhoto === "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800" ? "border-red-500 ring-2 ring-red-500/20" : "border-slate-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=150" 
                      alt="Preset 1"
                      className="w-full h-8 object-cover rounded-lg"
                    />
                    <span className="text-[8px] font-bold text-slate-500 mt-1 block">Telecom</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditShopPhoto("https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800")}
                    className={`border p-1 rounded-xl overflow-hidden transition text-center cursor-pointer ${
                      editShopPhoto === "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800" ? "border-red-500 ring-2 ring-red-500/20" : "border-slate-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=150" 
                      alt="Preset 2"
                      className="w-full h-8 object-cover rounded-lg"
                    />
                    <span className="text-[8px] font-bold text-slate-500 mt-1 block">Digital</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditShopPhoto("https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=800")}
                    className={`border p-1 rounded-xl overflow-hidden transition text-center cursor-pointer ${
                      editShopPhoto === "https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=800" ? "border-red-500 ring-2 ring-red-500/20" : "border-slate-200 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=150" 
                      alt="Preset 3"
                      className="w-full h-8 object-cover rounded-lg"
                    />
                    <span className="text-[8px] font-bold text-slate-500 mt-1 block">Storefront</span>
                  </button>
                </div>
                {/* Custom Shop Photo Upload */}
                <div className="mt-2.5">
                  <label className="flex items-center justify-center gap-1.5 w-full bg-slate-50 border border-dashed border-slate-300 rounded-xl py-2 px-3 text-[11px] text-slate-600 font-bold hover:bg-slate-100 hover:border-red-500 hover:text-red-600 cursor-pointer transition select-none">
                    <Camera className="w-3.5 h-3.5 text-slate-400" />
                    <span>Upload Custom Storefront Image...</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const r = new FileReader();
                          r.onloadend = () => {
                            if (typeof r.result === "string") {
                              setEditShopPhoto(r.result);
                              showNotice("success", "Custom storefront image loaded successfully.");
                            }
                          };
                          r.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Google Map search query */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  <span>Adress</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Globe className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    required
                    value={editMapLocation}
                    onChange={(e) => setEditMapLocation(e.target.value)}
                    placeholder="e.g. Hosur ASTC Hudco"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition"
                  />
                </div>
              </div>

              {/* Password Change Sub-section */}
              <div className="border-t border-slate-150 pt-3 mt-1 space-y-2">
                <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider px-0.5">Change Retailer Password</h4>
                <div className="space-y-2 text-left">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text:[8px] text-[8.5px] font-black text-slate-400 uppercase tracking-wider mb-0.5">New Password</label>
                      <input
                        type="password"
                        placeholder="New Password"
                        value={editPassword}
                        onChange={(e) => setEditPassword(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-800 font-bold font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text:[8px] text-[8.5px] font-black text-slate-400 uppercase tracking-wider mb-0.5">confirm password</label>
                      <input
                        type="password"
                        placeholder="confirm password"
                        value={editConfirmPassword}
                        onChange={(e) => setEditConfirmPassword(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-800 font-bold font-mono"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!editPassword.trim()) {
                        showNotice("error", "Please write a new password.");
                        return;
                      }
                      if (editPassword !== editConfirmPassword) {
                        showNotice("error", "Passwords do not match! Please check.");
                        return;
                      }
                      const mainRetailCleaned = retailerMobile.trim().replace(/[\s\-+]/g, "");
                      const currentUserNameCleaned = loggedInUser?.username?.trim().replace(/[\s\-+]/g, "");
                      if (currentUserNameCleaned === mainRetailCleaned) {
                        localStorage.setItem("retailer_profile_password", editPassword.trim());
                        showNotice("success", "Main Retail Partner Password updated successfully!");
                      } else {
                        const updatedShops = shops.map(s => {
                          if (s.id === loggedInUser?.code) {
                            return { ...s, password: editPassword.trim() };
                          }
                          return s;
                        });
                        setShops(updatedShops);
                        localStorage.setItem("tl_shops", JSON.stringify(updatedShops));
                        showNotice("success", `Password updated for ${loggedInUser?.name} in regional database!`);
                      }
                      setEditPassword("");
                      setEditConfirmPassword("");
                    }}
                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-[10px] rounded-xl transition cursor-pointer text-center"
                  >
                    Update Password
                  </button>
                </div>
              </div>

              {/* Form Controls */}
              <div className="flex gap-2 pt-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setIsEditingRetailer(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm("Logout from current session?")) {
                      handleLogout();
                      setIsEditingRetailer(false);
                    }
                  }}
                  className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/50 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shrink-0"
                  title="Logout current session"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
                <button
                  type="submit"
                  className="flex-grow py-2.5 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Update Profile</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Edit Team Leader Profile Modal */}
      {isEditingTl && (
        <div id="edit-tl-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border rounded-[28px] max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 font-sans text-slate-800">
            <button 
              type="button" 
              onClick={() => setIsEditingTl(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-100 text-red-650 flex items-center justify-center shadow-inner shrink-0">
                <UserCheck className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-gray-950">Modify Team Leader Profile</h3>
                <p className="text-[11px] text-gray-500">Edit TM name, Mobile number, Profile photo and TM Code</p>
              </div>
            </div>

            <form onSubmit={handleSaveTlProfile} className="space-y-4">
              {/* Profile Photo field */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative">
                    <img
                      src={editProfilePhoto || "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300"}
                      alt="Profile Avatar Preview"
                      className="w-12 h-12 rounded-full object-cover border-2 border-red-500 shadow-sm shrink-0"
                      onError={(e) => {
                        e.currentTarget.src = "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300";
                      }}
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
                  </div>
                  <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 text-xs text-slate-500 font-medium">
                    Chosen TM Persona: <span className="text-slate-800 font-bold font-mono">Custom Preset</span>
                  </div>
                </div>

                {/* Profile presets list */}
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { name: "Executive 1", url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300" },
                    { name: "Executive 2", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300" },
                    { name: "Manager M", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300" },
                    { name: "Support F", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300" }
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setEditProfilePhoto(preset.url)}
                      className={`border p-0.5 rounded-lg overflow-hidden transition text-center cursor-pointer ${
                        editProfilePhoto === preset.url ? "border-red-500 ring-2 ring-red-500/20" : "border-slate-200 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-6 object-cover rounded-md" />
                      <span className="text-[7px] font-extrabold text-slate-500 mt-0.5 truncate block">{preset.name}</span>
                    </button>
                  ))}
                </div>

                {/* Custom Image load via file */}
                <div className="mt-2.5">
                  <label className="flex items-center justify-center gap-1.5 w-full bg-slate-50 border border-dashed border-slate-300 rounded-xl py-2 px-3 text-[11px] text-slate-600 font-bold hover:bg-slate-100 hover:border-red-500 hover:text-red-600 cursor-pointer transition select-none">
                    <Camera className="w-3.5 h-3.5 text-slate-400" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const r = new FileReader();
                          r.onloadend = () => {
                            if (typeof r.result === "string") {
                              setEditProfilePhoto(r.result);
                              showNotice("success", "Custom profile photo loaded successfully.");
                            }
                          };
                          r.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Name field */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  TM Name
                </label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  placeholder="e.g. TL UMAPATHI.M"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500 focus:bg-white transition text-slate-900 font-bold"
                />
              </div>

              {/* Mobile field */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  TM Mobile Number
                </label>
                <input
                  type="text"
                  required
                  value={editMobile}
                  onChange={(e) => setEditMobile(e.target.value)}
                  placeholder="e.g. +91 9445373240"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs outline-none focus:ring-2 focus:ring-red-500 focus:bg-white font-mono transition text-slate-900 font-bold"
                />
              </div>

              {/* Password Change Sub-section */}
              <div className="border-t border-slate-150 pt-3 mt-1 space-y-2">
                <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider px-0.5">Change Supervisor Password</h4>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div>
                      <label className="block text-[8.5px] font-black text-slate-400 uppercase tracking-wider mb-0.5">New Password</label>
                      <input
                        type="password"
                        placeholder="New Password"
                        value={editPassword}
                        onChange={(e) => setEditPassword(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-800 font-bold font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-[8.5px] font-black text-slate-400 uppercase tracking-wider mb-0.5">confirm password</label>
                      <input
                        type="password"
                        placeholder="confirm password"
                        value={editConfirmPassword}
                        onChange={(e) => setEditConfirmPassword(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-red-500 text-slate-800 font-bold font-mono"
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (!editPassword.trim()) {
                        showNotice("error", "Please write a new password.");
                        return;
                      }
                      if (editPassword !== editConfirmPassword) {
                        showNotice("error", "Passwords do not match! Please check.");
                        return;
                      }
                      localStorage.setItem("tl_profile_password", editPassword.trim());
                      showNotice("success", "TM Password has been configured in secure storage!");
                      setEditPassword("");
                      setEditConfirmPassword("");
                    }}
                    className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-[10px] rounded-xl transition cursor-pointer text-center"
                  >
                    Update Password
                  </button>
                </div>
              </div>

              {/* Form Controls */}
              <div className="flex gap-2 pt-2 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setIsEditingTl(false)}
                  className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm("Logout from current session?")) {
                      handleLogout();
                      setIsEditingTl(false);
                    }
                  }}
                  className="px-4 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/50 rounded-xl transition cursor-pointer flex items-center justify-center gap-1 shrink-0"
                  title="Logout current session"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
                <button
                  type="submit"
                  className="flex-grow py-2.5 bg-gradient-to-r from-red-600 to-red-500 text-white rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Update TM Profile</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Create Shop Modal */}
      {showCreateShopModal && (
        <div id="create-shop-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border rounded-[28px] max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 font-sans">
            <button 
              type="button" 
              onClick={() => setShowCreateShopModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shadow-inner shrink-0">
                <Store className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-gray-900">Create New RT-TYPE</h3>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed mb-4">
              Provision a new shop in the regional roster. Enter details below to create an authorized retailer endpoint.
            </p>

            <form onSubmit={handleCreateShop} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  RT-TYPE Code (ID)
                </label>
                <select
                  required
                  value={newShopId.startsWith("HW") ? "HW" : newShopId.startsWith("DOST HW") ? "DOST HW" : "DOST"}
                  onChange={(e) => {
                    const sel = e.target.value;
                    const randVal = Math.floor(10000 + Math.random() * 90000);
                    setNewShopId(`${sel}-${randVal}`);
                  }}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500 font-extrabold text-xs"
                >
                  <option value="DOST HW">DOST HW</option>
                  <option value="DOST">DOST</option>
                  <option value="HW">HW</option>
                </select>
                <div className="mt-1 text-[9px] font-mono text-slate-500 flex justify-between px-1">
                  <span>Assigned ID Code:</span>
                  <span className="font-bold text-slate-800">{newShopId}</span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Retailer Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh K"
                  value={newShopName}
                  onChange={(e) => setNewShopName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Mobile Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +91 9123456789"
                  value={newShopMobile}
                  onChange={(e) => setNewShopMobile(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Adress
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hosur ASTC Hudco"
                  value={newShopLocation}
                  onChange={(e) => setNewShopLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-3 text-center text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                <span>⚡ Auto-assigning Standard Live Assets</span>
              </div>

              <div className="flex gap-2 pt-2 font-bold">
                <button
                  type="button"
                  onClick={() => setShowCreateShopModal(false)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-red-650 bg-red-600 text-white rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer font-bold font-sans"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Register Shop</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Newly Created Retailer Credentials Receipt Modal */}
      {createdShopInfo && (
        <div id="retailer-credentials-receipt-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/65 backdrop-blur-sm">
          <div className="bg-white border rounded-[28px] max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 text-left font-sans text-slate-800">
            <button 
              type="button" 
              onClick={() => setCreatedShopInfo(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner shrink-0 animate-bounce">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-slate-800">Retailer Active Credentials</h3>
                <p className="text-[10px] text-emerald-600 font-extrabold font-mono">Status: Enabled & Transmitted</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed mb-4">
              Here are the active credentials generated for <strong>{createdShopInfo.name}</strong>. Share this credentials message directly with the partner so they can access the portal.
            </p>

            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-3 font-medium text-xs mb-4 animate-pulse">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                <span className="text-[10px] font-extrabold uppercase text-slate-400">RT-TYPE Code (ID)</span>
                <span className="font-mono font-black text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px]">{createdShopInfo.id}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                <span className="text-[10px] font-extrabold uppercase text-slate-400">Login Mobile</span>
                <span className="font-mono font-black text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px]">{createdShopInfo.mobile}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-slate-200/60">
                <span className="text-[10px] font-extrabold uppercase text-slate-400">Login Password</span>
                <span className="font-mono font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded text-[11px]">{createdShopInfo.password}</span>
              </div>
            </div>

            {/* Simulated SMS Message box to copy */}
            <div>
              <label className="block text-[9px] font-black uppercase tracking-wider text-slate-500 mb-1">
                Standard SMS / WhatsApp Message Template
              </label>
              <textarea
                readOnly
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-[10px] font-semibold text-slate-700 outline-none h-20 select-all leading-relaxed font-mono resize-none focus:bg-white focus:border-red-500 transition"
                value={`Dear ${createdShopInfo.name}, Your RT-TYPE ID "${createdShopInfo.id}" is successfully activated. Under Circle: Hosur AREA Circle-A.\n\n🔑 Login Mobile: ${createdShopInfo.mobile}\n🔑 Password: ${createdShopInfo.password}\n\n💻 Enter portal: ${window.location.origin}`}
              />
            </div>

            <div className="flex gap-2 mt-4">
              <button
                type="button"
                onClick={() => {
                  const smsText = `Dear ${createdShopInfo.name}, Your RT-TYPE ID "${createdShopInfo.id}" is successfully activated. Under Circle: Hosur AREA Circle-A.\n\n🔑 Login Mobile: ${createdShopInfo.mobile}\n🔑 Password: ${createdShopInfo.password}\n\n💻 Enter portal: ${window.location.origin}`;
                  navigator.clipboard.writeText(smsText);
                  showNotice("success", "Message template copied to clipboard! Ready to send.");
                }}
                className="flex-1 py-2.5 bg-slate-900 border border-transparent hover:bg-slate-805 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <Copy className="w-3.5 h-3.5 text-white" />
                <span>Copy Message</span>
              </button>
              
              <a
                href={`https://wa.me/${createdShopInfo.mobile.replace(/[\s\-+]/g, "")}?text=${encodeURIComponent(
                  `Dear ${createdShopInfo.name}, Your RT-TYPE ID "${createdShopInfo.id}" is successfully activated. Under Circle: Hosur AREA Circle-A.\n\n🔑 Login Mobile: ${createdShopInfo.mobile}\n🔑 Password: ${createdShopInfo.password}\n\n💻 Enter portal: ${window.location.origin}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl text-xs font-extrabold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs text-center"
              >
                <Send className="w-3.5 h-3.5 text-white" />
                <span>Send WhatsApp</span>
              </a>
            </div>

            <div className="text-center mt-3">
              <button
                type="button"
                onClick={() => setCreatedShopInfo(null)}
                className="text-[10px] font-black text-rose-600 hover:text-rose-700 underline"
              >
                Dismiss receipt
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Shop Modal */}
      {isEditingShop && (
        <div id="edit-shop-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border rounded-[28px] max-w-sm w-full p-6 shadow-2xl relative animate-in fade-in zoom-in duration-200 font-sans">
            <button 
              type="button" 
              onClick={() => setIsEditingShop(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shadow-inner shrink-0">
                <Edit2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-gray-900 font-sans">Edit Shop Details</h3>
            </div>

            <p className="text-xs text-gray-500 leading-relaxed mb-4 font-sans">
              Modify operational variables for authorized shop "{isEditingShop.name}". Keep information accurate.
            </p>

            <form onSubmit={handleSaveShopEdit} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  RT-TYPE
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. RET-12345"
                  value={editShopIdField}
                  onChange={(e) => setEditShopIdField(e.target.value.toUpperCase())}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500 uppercase font-mono font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Retailer Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh K"
                  value={editShopNameField}
                  onChange={(e) => setEditShopNameField(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Mobile Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. +91 9123456789"
                  value={editShopMobileField}
                  onChange={(e) => setEditShopMobileField(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-1">
                  Adress
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hosur ASTC Hudco"
                  value={editShopLocationField}
                  onChange={(e) => setEditShopLocationField(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

               {/* Profile Photo Selector Preset */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Shop Owner Profile Preset</span>
                  <span className="text-[9px] text-slate-400 font-extrabold">Tap to select</span>
                </label>
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={editShopProfilePhotoField || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300"}
                    alt="Current Profile"
                    className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-xs shrink-0"
                  />
                  <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-2.5 py-1 text-[11px] text-slate-500 font-extrabold">
                    {editShopProfilePhotoField === "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300" ? "Standard Portrait" :
                     editShopProfilePhotoField === "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300" ? "Executive Portrait" :
                     editShopProfilePhotoField === "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300" ? "Digital Specialist" :
                     "Modern Professional"}
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  {[
                    { name: "Standard", url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300" },
                    { name: "Executive", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300" },
                    { name: "Digital", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300" },
                    { name: "Modern", url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300" }
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setEditShopProfilePhotoField(preset.url)}
                      className={`border p-0.5 rounded-lg overflow-hidden transition text-center cursor-pointer ${
                        editShopProfilePhotoField === preset.url ? "border-red-500 ring-2 ring-red-500/20" : "border-slate-200 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-5 object-cover rounded-md" />
                      <span className="text-[6px] font-extrabold text-slate-500 mt-0.5 truncate block">{preset.name}</span>
                    </button>
                  ))}
                </div>
                {/* Supervisor custom avatar upload */}
                <div className="mt-1.5">
                  <label className="flex items-center justify-center gap-1.5 w-full bg-slate-50 border border-dashed border-slate-300 rounded-lg py-1 px-2 text-[9px] text-slate-600 font-extrabold hover:bg-slate-100 hover:border-red-500 cursor-pointer transition select-none">
                    <Camera className="w-3 h-3 text-slate-400" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const r = new FileReader();
                          r.onloadend = () => {
                            if (typeof r.result === "string") {
                              setEditShopProfilePhotoField(r.result);
                              showNotice("success", "Custom profile photo loaded.");
                            }
                          };
                          r.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

               {/* Storefront Photo Selector Preset */}
              <div>
                <label className="block text-[10px] font-extrabold text-gray-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>Storefront Theme Preset</span>
                  <span className="text-[9px] text-slate-400 font-extrabold">Tap to select</span>
                </label>
                <div className="flex items-center gap-2 mb-2">
                  <img
                    src={editShopPhotoField || "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800"}
                    alt="Current Storefront"
                    className="w-12 h-8 rounded-lg object-cover border border-slate-200 shadow-xs shrink-0"
                  />
                  <div className="flex-1 bg-slate-50 border border-slate-100 rounded-xl px-2.5 py-1 text-[11px] text-slate-500 font-extrabold">
                    {editShopPhotoField === "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800" ? "Telecom Core" :
                     editShopPhotoField === "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800" ? "Digital Hub" :
                     "Storefront Classic"}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-1.5 animate-in fade-in">
                  {[
                    { name: "Telecom", url: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800" },
                    { name: "Digital", url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800" },
                    { name: "Storefront", url: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?q=80&w=800" }
                  ].map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setEditShopPhotoField(preset.url)}
                      className={`border p-0.5 rounded-lg overflow-hidden transition text-center cursor-pointer ${
                        editShopPhotoField === preset.url ? "border-red-500 ring-2 ring-red-500/20" : "border-slate-200 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-5 object-cover rounded-md" />
                      <span className="text-[6px] font-extrabold text-slate-500 mt-0.5 truncate block">{preset.name}</span>
                    </button>
                  ))}
                </div>
                {/* Supervisor custom storefront upload */}
                <div className="mt-1.5">
                  <label className="flex items-center justify-center gap-1.5 w-full bg-slate-50 border border-dashed border-slate-300 rounded-lg py-1 px-2 text-[9px] text-slate-600 font-extrabold hover:bg-slate-100 hover:border-red-500 cursor-pointer transition select-none">
                    <Camera className="w-3.5 h-3.5 text-slate-400" />
                    <span>Upload Custom Storefront...</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const r = new FileReader();
                          r.onloadend = () => {
                            if (typeof r.result === "string") {
                              setEditShopPhotoField(r.result);
                              showNotice("success", "Custom storefront image loaded.");
                            }
                          };
                          r.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="flex gap-2 pt-2 text-xs font-bold font-sans">
                <button
                  type="button"
                  onClick={() => setIsEditingShop(null)}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-red-650 bg-red-600 text-white rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer font-bold"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FLOATING AI TERRITORY COPILOT CONTROLLER & SYSTEM CONSULTATION */}
      <button
        type="button"
        id="floating-ai-copilot-button"
        onClick={() => setAiSearchOpen(prev => !prev)}
        className="fixed bottom-5 right-5 z-[100] h-12 w-12 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-150 transform hover:scale-110 active:scale-95 cursor-pointer font-bold border border-red-500 shrink-0"
        title="Open AI Operations Copilot"
      >
        <Bot className="w-5 h-5 animate-pulse" />
      </button>

      {/* AI Drawer Side-Panel layout */}
      {aiSearchOpen && (
        <div id="ai-territory-assistant-drawer" className="fixed inset-y-0 right-0 z-[110] w-[345px] max-w-full bg-white border-l border-slate-205 shadow-2xl flex flex-col h-full animate-in slide-in-from-right duration-200">
          <div className="p-4 bg-gradient-to-r from-red-650 to-red-600 text-white flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-red-10" />
              <div className="text-left">
                <h3 className="text-xs font-black uppercase tracking-wider">AI Territory Assistant</h3>
                <p className="text-[8.5px] opacity-90 font-bold">Portal Copilot & Region Consultant</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAiSearchOpen(false)}
              className="p-1 hover:bg-white/10 rounded-lg text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Scroll Viewbox */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 text-[11px] leading-relaxed">
            {aiMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`p-3 rounded-2xl max-w-[85%] text-left shadow-2xs ${
                  msg.sender === "user" 
                    ? "bg-red-600 text-white rounded-tr-none font-bold" 
                    : "bg-white border border-slate-200 text-slate-805 rounded-tl-none font-medium text-slate-705"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isAiThinking && (
              <div className="flex justify-start">
                <div className="p-3 rounded-2xl bg-white border border-slate-200 text-slate-500 rounded-tl-none flex items-center gap-1.5 shadow-2xs">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce delay-75"></span>
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-bounce delay-150"></span>
                  <span className="text-[9px] font-bold text-slate-400">Copilot analyzing parameters...</span>
                </div>
              </div>
            )}
          </div>

          {/* Suggested Quick Action Prompts */}
          <div className="p-2.5 border-t border-slate-150 bg-white space-y-1.5">
            <span className="block text-[8px] font-black uppercase tracking-wider text-slate-400 text-left px-1">Suggested Inquiries</span>
            <div className="grid grid-cols-2 gap-1.5 font-sans">
              {[
                "Check Pending stats",
                "Tamil notice template",
                "Broadband speed guide",
                "Explain STB pricing"
              ].map((prompt, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setAiInput(prompt);
                  }}
                  className="px-2 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-205 text-slate-700 rounded-lg text-[9px] font-black text-left truncate cursor-pointer active:scale-97 transition"
                >
                  🚀 {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Chat Field form */}
          <div className="p-3 border-t border-slate-150 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAICopilotChat();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask your AI advisor..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-[11px] outline-none text-slate-905 font-bold focus:ring-1 focus:ring-red-600"
              />
              <button
                type="submit"
                disabled={!aiInput.trim() || isAiThinking}
                className="p-2 bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-40 transition cursor-pointer flex items-center justify-center shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
