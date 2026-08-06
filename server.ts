import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory + file persistent lead store
const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface LeadData {
  LEAD_ID: string;
  TIMESTAMP: string;
  REF_CODE?: string;
  BUYER_TYPE: string;
  PRIMARY_GOAL: string;
  FLOW_ID?: string;
  CHILD_NAME?: string;
  CHILD_AGE: string;
  EATING_GROWTH_ISSUES?: string;
  ADULT_STATUS: string;
  MILK_TYPE: string;
  BRAND: string;
  PREFERENCE_NOTE: string;
  MILK_REJECT: string;
  PREVIOUS_TRY_NOTE: string;
  NIGHT_FEED: string;
  BOTTLES_PER_DAY: string;
  OTHER_SYMPTOMS: string;
  ADULT_ISSUE_DETAIL: string;
  CONTACT_NAME: string;
  CONTACT_PHONE: string;
  CONSENT_CONTACT: string;
  ACTION_TYPE: string;
  NOTES: string;
  SOURCE: string;
  STATUS: string;
  BOT_REPLY_SENT: string;
}

function getLeads(): LeadData[] {
  try {
    if (fs.existsSync(LEADS_FILE)) {
      const data = fs.readFileSync(LEADS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading leads file:", err);
  }
  return [];
}

function saveLeads(leads: LeadData[]) {
  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing leads file:", err);
  }
}

function formatPhoneNumber(phone: string): string {
  if (!phone) return "-";
  let cleaned = phone.replace(/\D/g, "");
  if (!cleaned) return phone;
  if (cleaned.startsWith("0")) {
    cleaned = "60" + cleaned.slice(1);
  } else if (cleaned.startsWith("1")) {
    cleaned = "60" + cleaned;
  }
  return cleaned;
}

const DEFAULT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbyfLQJ7KWfawxb8ESxHq5Nm-i4Xg3VgaX7eiSOqYT6Px0wOe-_4PvDLARsHL_kngezScg/exec";

function getSettings(): { webhookUrl: string } {
  try {
    if (fs.existsSync(SETTINGS_FILE)) {
      const data = fs.readFileSync(SETTINGS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading settings file:", err);
  }
  return { webhookUrl: process.env.GOOGLE_SHEET_WEBHOOK_URL || DEFAULT_WEBHOOK_URL };
}

function saveSettings(settings: { webhookUrl: string }) {
  try {
    fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing settings file:", err);
  }
}

// API Routes
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "Puremil Questionnaire" });
});

app.get("/api/settings", (_req, res) => {
  res.json(getSettings());
});

app.post("/api/settings", (req, res) => {
  const { webhookUrl } = req.body;
  const settings = { webhookUrl: webhookUrl || "" };
  saveSettings(settings);
  res.json({ success: true, settings });
});

app.get("/api/leads", (_req, res) => {
  const leads = getLeads();
  res.json({ success: true, count: leads.length, leads });
});

app.post("/api/leads", async (req, res) => {
  try {
    const rawData = req.body;
    const now = new Date();
    
    // Generate unique Lead ID (e.g. PM-20260726-8912)
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const leadId = `PM-${dateStr}-${randomSuffix}`;
    
    // Format timestamp nicely for Malaysia locale
    const formattedTimestamp = now.toLocaleString("ms-MY", {
      timeZone: "Asia/Kuala_Lumpur",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const lead: LeadData = {
      LEAD_ID: leadId,
      TIMESTAMP: formattedTimestamp,
      REF_CODE: rawData.REF_CODE || rawData.ref || rawData.aff || "-",
      BUYER_TYPE: rawData.BUYER_TYPE || "-",
      PRIMARY_GOAL: rawData.PRIMARY_GOAL || "-",
      FLOW_ID: rawData.FLOW_ID || rawData.PRIMARY_GOAL || "-",
      CHILD_NAME: rawData.CHILD_NAME || "-",
      CHILD_AGE: rawData.CHILD_AGE || "-",
      EATING_GROWTH_ISSUES: Array.isArray(rawData.EATING_GROWTH_ISSUES)
        ? rawData.EATING_GROWTH_ISSUES.join(", ")
        : rawData.EATING_GROWTH_ISSUES || "-",
      ADULT_STATUS: rawData.ADULT_STATUS || "-",
      MILK_TYPE: Array.isArray(rawData.MILK_TYPE)
        ? rawData.MILK_TYPE.join(", ")
        : rawData.MILK_TYPE || "-",
      BRAND: rawData.BRAND || "-",
      PREFERENCE_NOTE: rawData.PREFERENCE_NOTE || "-",
      MILK_REJECT: rawData.MILK_REJECT || "-",
      PREVIOUS_TRY_NOTE: rawData.PREVIOUS_TRY_NOTE || "-",
      NIGHT_FEED: rawData.NIGHT_FEED || "-",
      BOTTLES_PER_DAY: rawData.BOTTLES_PER_DAY || "-",
      OTHER_SYMPTOMS: Array.isArray(rawData.OTHER_SYMPTOMS)
        ? rawData.OTHER_SYMPTOMS.join(", ")
        : rawData.OTHER_SYMPTOMS || "-",
      ADULT_ISSUE_DETAIL: rawData.ADULT_ISSUE_DETAIL || "-",
      CONTACT_NAME: rawData.CONTACT_NAME || "-",
      CONTACT_PHONE: formatPhoneNumber(rawData.CONTACT_PHONE || ""),
      CONSENT_CONTACT: rawData.CONSENT_CONTACT ? "Ya" : "Tidak",
      ACTION_TYPE: rawData.ACTION_TYPE || "Soal Selidik Puremil",
      NOTES: rawData.NOTES || "-",
      SOURCE: "Puremil Web App",
      STATUS: "Baharu",
      BOT_REPLY_SENT: "Tidak",
    };

    // Save to local persistence
    const existingLeads = getLeads();
    existingLeads.unshift(lead);
    saveLeads(existingLeads);

    // Forward to Google Sheet Webhook if URL is configured
    const settings = getSettings();
    let webhookSent = false;
    let webhookError = null;

    if (settings.webhookUrl && settings.webhookUrl.trim().length > 0) {
      try {
        const response = await fetch(settings.webhookUrl.trim(), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(lead),
        });
        webhookSent = response.ok;
      } catch (err: any) {
        console.error("Webhook submission error:", err.message);
        webhookError = err.message;
      }
    }

    res.json({
      success: true,
      leadId,
      lead,
      webhookSent,
      webhookError,
      message: "Maklum balas berjaya disimpan",
    });
  } catch (error: any) {
    console.error("Failed to submit lead:", error);
    res.status(500).json({ success: false, error: "Gagal menyimpan maklum balas" });
  }
});

// CSV Export Endpoint
app.get("/api/leads/export", (_req, res) => {
  const leads = getLeads();
  const headers = [
    "LEAD_ID",
    "TIMESTAMP",
    "REF_CODE",
    "BUYER_TYPE",
    "PRIMARY_GOAL",
    "FLOW_ID",
    "CHILD_NAME",
    "CHILD_AGE",
    "ADULT_STATUS",
    "MILK_TYPE",
    "BRAND",
    "PREFERENCE_NOTE",
    "MILK_REJECT",
    "PREVIOUS_TRY_NOTE",
    "NIGHT_FEED",
    "BOTTLES_PER_DAY",
    "OTHER_SYMPTOMS",
    "ADULT_ISSUE_DETAIL",
    "CONTACT_NAME",
    "CONTACT_PHONE",
    "CONSENT_CONTACT",
    "ACTION_TYPE",
    "NOTES",
    "SOURCE",
    "STATUS",
    "BOT_REPLY_SENT",
  ];

  const csvRows = [headers.join(",")];

  for (const lead of leads) {
    const row = headers.map((header) => {
      const val = (lead as any)[header] || "";
      const escaped = ("" + val).replace(/"/g, '""');
      return `"${escaped}"`;
    });
    csvRows.push(row.join(","));
  }

  const csvContent = csvRows.join("\n");
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="Puremil_Leads.csv"');
  res.send(csvContent);
});

// Vite middleware / Production static server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server Puremil running on http://localhost:${PORT}`);
  });
}

startServer();
