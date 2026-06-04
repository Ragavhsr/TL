import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI securely on the server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// 1. API route to generate / enhance custom SMS receipts using Gemini AI
app.post("/api/ai/sms-receipt-suggest", async (req, res) => {
  try {
    if (!ai) {
      return res.status(500).json({ 
        error: "Gemini API key is not configured. Please supply GEMINI_API_KEY in the Secrets panel." 
      });
    }

    const { customerName, customerNumber, bookingType, address, customerId, cdsn, vcc, amount, paymentStatus, paymentMethod, tone } = req.body;

    const connectionInfo = bookingType === "DTH STB" 
      ? `DTH Connection (Customer ID: ${customerId || "Pending"}, CDSN Box: ${cdsn || "Pending"}, VC Card: ${vcc || "Pending"})`
      : `WI-FI New Connection`;

    const prompt = `You are a professional Retail CRM assistant for a telecommunications and digital home partner. 
Generate a concise, clear, and highly professional SMS booking receipt that will be sent to the subscriber. 
It must fit in a regular SMS and look extremely clean.

Customer details:
- Name: ${customerName}
- Mobile: ${customerNumber}
- Service: ${bookingType} (${connectionInfo})
- Address: ${address}
- Amount: ₹${amount || "0"} (${paymentStatus || "UNPAID"} via ${paymentMethod || "UPI"})

Generate the SMS receipt content. Maintain a friendly and comforting tone style: "${tone || "Professional"}".
${tone === "Bilingual (Tamil & English)" ? "Ensure the message is neatly bilingual with appropriate greetings in both Tamil (தமிழ்) and English so the subscriber feels warm and respected." : ""}
Include essential dispatch details, installation timing promises (like "within 24-48 hours"), and support helpline contact. Keep it concise (under 280 characters if possible) for standard SMS compatibility.
Do not wrap it in quotes. Return ONLY the final SMS body text.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error generating SMS receipt preview:", error);
    res.status(500).json({ error: error.message || "Failed to process AI SMS receipt request." });
  }
});

// 2. API route for general AI Copilot interaction
app.post("/api/ai/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(500).json({ 
        error: "Gemini API key is not configured. Please supply GEMINI_API_KEY in performance secrets." 
      });
    }

    const { message, history, context } = req.body;

    const systemInstruction = `You are the premium AI Partner Territory Copilot (an expert AI operations assistant integrated directly inside the Retail Partner Portal). 
Your target users are Retail Territory Team Leaders and Connection Agents who manage customer bookings, STB hardware, outstanding invoices, and territory shop mapping.

Context from the dashboard:
- Active Retailers / Shops: ${context?.shopsCount || 5}
- Pending Customer Bookings: ${context?.pendingBookingsCount || 0}
- Payments Due: ₹${context?.totalDue || 0}
- Active Stock Categories: HD Box, DTH STB, Compression Connectors, Wifi routers.

Guidebook & Operational Rules:
1. WI-FI Bookings are standard ₹1500 (inclusive of router). DTH STB Bookings are ₹2200 (mandatory Customer ID, CDSN number and Voice Card code).
2. Balance stock audits must be transmitted daily back to the Team Leader for approval.
3. Keep answers exceptionally professional, compact, human, and encouraging.
4. If a user asks about local codes or setup (Tamil Nadu, Hosur ASTC Hudco), respond with helpful regional context.
5. Provide actionable guidance to boost connection activations or coordinate payment collections.`;

    const chatHistory = (history || []).map((h: any) => ({
      role: h.role === "user" ? "user" : "model",
      parts: [{ text: h.text }]
    }));

    // Add current user prompt
    chatHistory.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatHistory,
      config: {
        systemInstruction,
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("AI Copilot Chat Error:", error);
    res.status(500).json({ error: error.message || "Failed to fetch AI Copilot guidance." });
  }
});

// --- IN-MEMORY DATABASE BACKEND FOR ADDED FULL-STACK INTEGRATIONS ---

// Pre-seeded physical store layout photos in database
let databaseShopsPhotos: Record<string, { url: string; caption: string; uploadedAt: string }[]> = {
  "RET-94452": [
    { 
      url: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80", 
      caption: "Main Store Front Facade and Branding Board", 
      uploadedAt: "2026-05-27 11:30" 
    },
    { 
      url: "https://images.unsplash.com/photo-1601597111158-2fceff270190?w=800&auto=format&fit=crop&q=80", 
      caption: "Billing Counter and Customer Inquiry Desk", 
      uploadedAt: "2026-05-27 14:15" 
    },
    { 
      url: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80", 
      caption: "Broadband Connection Demonstration Corner", 
      uploadedAt: "2026-05-28 09:00" 
    }
  ],
  "RET-88421": [
    { 
      url: "https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&auto=format&fit=crop&q=80", 
      caption: "Front Entrance & LED Display Panel", 
      uploadedAt: "2026-05-26 10:00" 
    },
    { 
      url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80", 
      caption: "STB Hardware Display & Cable Storage Layout", 
      uploadedAt: "2026-05-26 12:00" 
    }
  ],
  "RET-72101": [
    { 
      url: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&auto=format&fit=crop&q=80", 
      caption: "Primary Customer Experience & Demo Hub", 
      uploadedAt: "2026-05-27 15:00" 
    }
  ]
};

// In-Memory notification unread alerts
let databaseNotifications = [
  {
    id: "notif-1",
    title: "Overdue payment warning",
    message: "Sarah Stores (RET-88421) has an invoice of ₹9,800 outstanding circle balance overdue since 6 days.",
    type: "warning",
    unread: true,
    timestamp: "2 hours ago",
    refTab: "payments"
  },
  {
    id: "notif-2",
    title: "New support ticket submitted",
    message: "Velu Mobiles (RET-72101) launched a Priority 1 technician dispatch request for dual-port LMB feeds.",
    type: "ticket",
    unread: true,
    timestamp: "5 hours ago",
    refTab: "stock"
  },
  {
    id: "notif-3",
    title: "Heavy OTA refresh spike",
    message: "A sudden rise in satellite E16 reset authorizations occurred in the Denkanikottai territory hub.",
    type: "info",
    unread: true,
    timestamp: "1 day ago",
    refTab: "bookings"
  },
  {
    id: "notif-4",
    title: "Monthly goals unlocked",
    message: "Congratulations! Hosur circle exceeded the base activation target threshold for May.",
    type: "success",
    unread: false,
    timestamp: "2 days ago",
    refTab: "shops"
  }
];

// High-fidelity analytics data representing activations and total revenue generated across all retail shops
let databaseAnalytics = [
  { month: "Jan 2026", activations: 35, revenue: 84000, shopsContributing: 2 },
  { month: "Feb 2026", activations: 52, revenue: 121000, shopsContributing: 2 },
  { month: "Mar 2026", activations: 74, revenue: 178000, shopsContributing: 3 },
  { month: "Apr 2026", activations: 98, revenue: 234000, shopsContributing: 3 },
  { month: "May 2026", activations: 125, revenue: 312000, shopsContributing: 3 },
  { month: "Jun 2026", activations: 154, revenue: 418000, shopsContributing: 3 }
];

// BACKEND REST API ENDPOINTS

// 3. GET /api/shops/photos: Get physical store layout photos
app.get("/api/shops/:shopId/photos", (req, res) => {
  const { shopId } = req.params;
  const photos = databaseShopsPhotos[shopId] || [];
  res.json({ shopId, photos });
});

// 4. POST /api/shops/photos: Upload photo to physical layout gallery
app.post("/api/shops/:shopId/photos", (req, res) => {
  const { shopId } = req.params;
  const { url, caption } = req.body;

  if (!url || !caption) {
    return res.status(400).json({ error: "Image URL and details are mandatory." });
  }

  const newPhoto = {
    url,
    caption,
    uploadedAt: new Date().toISOString().replace("T", " ").substring(0, 16)
  };

  if (!databaseShopsPhotos[shopId]) {
    databaseShopsPhotos[shopId] = [];
  }

  databaseShopsPhotos[shopId].unshift(newPhoto);
  res.status(201).json({ success: true, newPhoto });
});

// 5. GET /api/notifications: Fetch notifications with counters
app.get("/api/notifications", (req, res) => {
  res.json({
    notifications: databaseNotifications,
    unreadCount: databaseNotifications.filter(n => n.unread).length
  });
});

// 6. POST /api/notifications/:id/read: Mark single alert read
app.post("/api/notifications/:id/read", (req, res) => {
  const { id } = req.params;
  const notif = databaseNotifications.find(n => n.id === id);
  if (notif) {
    notif.unread = false;
    res.json({ success: true, updated: notif });
  } else {
    res.status(404).json({ error: "Alert notification not found." });
  }
});

// 7. POST /api/notifications/read-all: Mark all unread alerts read
app.post("/api/notifications/read-all", (req, res) => {
  databaseNotifications.forEach(n => { n.unread = false; });
  res.json({ success: true });
});

// 8. GET /api/analytics: Fetch monthly activations and revenues for Recharts
app.get("/api/analytics", (req, res) => {
  res.json({ metrics: databaseAnalytics });
});

// Setup dev vs production environments
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development server with Vite Dev Middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express application serving correctly on http://0.0.0.0:${PORT}`);
  });
}

startServer();
