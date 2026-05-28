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
