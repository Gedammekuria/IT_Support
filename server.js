import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Helper to escape HTML special characters for Telegram
const escapeHTML = (str) => {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
};

app.post('/api/contact', async (req, res) => {
    const { firstName, lastName, email, organization, location, service, otherService, message } = req.body;
    console.log(`[Contact] Request from: ${email} for service: ${service}`);

    if (!firstName || !email || !message) {
        return res.status(400).json({ success: false, message: "Required fields are missing." });
    }

    const cleanFirstName = escapeHTML(firstName);
    const cleanLastName = escapeHTML(lastName);
    const cleanEmail = escapeHTML(email);
    const cleanOrg = escapeHTML(organization);
    const cleanLoc = escapeHTML(location);
    const cleanMsg = escapeHTML(message);
    const selectedService = service === 'Other' ? `Other (${escapeHTML(otherService)})` : escapeHTML(service);

    const htmlMessage = `
<b>📬 New Contact Form Submission</b>

<b>From:</b> ${cleanFirstName} ${cleanLastName}
<b>Email:</b> ${cleanEmail}
<b>Organization:</b> ${cleanOrg || 'Individual'}
<b>Location:</b> ${cleanLoc || 'Not Specified'}
<b>Service:</b> ${selectedService || 'Not Specified'}

<b>Message:</b>
<i>${cleanMsg}</i>
    `;

    try {
        if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
            console.warn("[Contact] Telegram credentials missing in .env");
            return res.status(200).json({ success: true, message: "Message received (Server only, Telegram not configured)" });
        }

        const response = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: process.env.TELEGRAM_CHAT_ID,
                text: htmlMessage,
                parse_mode: 'HTML'
            })
        });

        const data = await response.json();

        if (data.ok) {
            console.log("[Contact] Successfully notified Telegram");
            return res.status(200).json({ success: true, message: "Message sent successfully!" });
        } else {
            console.error("[Contact] Telegram API Error:", data.description);
            return res.status(502).json({ success: false, message: `Telegram Error: ${data.description}` });
        }
    } catch (error) {
        console.error("[Contact] Internal Error:", error.message);
        return res.status(500).json({ success: false, message: "Failed to process your request." });
    }
});

// Knowledge Base for NewScope Support AI
const KNOWLEDGE_BASE = {
    company: {
        name: "NewScope IT Support",
        location: "Addis Ababa, Ethiopia",
        experience: "8+ years of industry experience",
        mission: "To provide high-quality, reliable, and innovative IT and electrical support services that empower clients through technology and safety.",
        team: "A multidisciplinary team of 15+ certified engineers and creative professionals."
    },
    services: [
        {
            id: "cctv",
            keywords: ["cctv", "camera", "security", "surveillance", "monitor"],
            response: "We offer professional CCTV solutions including analog, IP, and wireless systems with 4K resolution and mobile viewing setup. Would you like a site survey for your security needs?"
        },
        {
            id: "networking",
            keywords: ["network", "wifi", "internet", "router", "fiber", "cabling"],
            response: "Our networking team handles structured cabling (Cat6/7), high-speed fiber optics, Wi-Fi optimization, and server management. We can build a robust infrastructure for your office or home."
        },
        {
            id: "biometric",
            keywords: ["attendance", "biometric", "fingerprint", "face", "facial", "rfid"],
            response: "We install advanced fingerprint and facial recognition attendance systems that integrate seamlessly with your HR and payroll software."
        },
        {
            id: "alarm",
            keywords: ["alarm", "fire", "smoke", "door", "access control", "safety", "sensor"],
            response: "Secure your assets with our smart fire detection and door alarm systems, featuring smoke detectors, heat sensors, and NFC/biometric access control."
        },
        {
            id: "web",
            keywords: ["website", "web", "dev", "react", "nextjs", "online"],
            response: "We build stunning, responsive, and SEO-friendly websites using modern technologies like React and Node.js. Are you looking for a corporate site or an e-commerce platform?"
        },
        {
            id: "graphics",
            keywords: ["logo", "design", "video", "editing", "branding", "graphics", "commercial"],
            response: "Our creative team offers professional video editing (color grading, motion graphics) and unique brand identity design, including logos that make your business stand out."
        },
        {
            id: "electrical",
            keywords: ["electrical", "wiring", "power", "circuit", "installation", "maintenance"],
            response: "Our certified electricians handle full building wiring, lighting design, and emergency repairs for residential and commercial projects."
        },
        {
            id: "ai",
            keywords: ["ai", "chatbot", "automation", "intelligence", "bot", "workflow"],
            response: "We offer custom AI solutions including intelligent support chatbots and workflow automation tools. We can help integrate AI into your technical processes to increase efficiency. Interested in an AI audit for your business?"
        }
    ],
    pricing: "Our pricing is very competitive and depends on the specific project requirements. For a detailed quote, please use our contact form or let me know your email!",
    contact: {
        phone: "+251 934 955 099",
        email: "gedu0194@gmail.com",
        telegram: "@GedamITsupportbot"
    }
};

// AI Chat endpoint
app.post('/api/chat', async (req, res) => {
    const { message, history } = req.body;
    console.log(`[Chat] Incoming: ${message}`);

    if (!message) return res.status(400).json({ error: "Empty message" });

    const q = message.toLowerCase();
    let reply = "";

    // 1. Check for Greetings
    if (q.match(/^(hi|hello|hey|greetings)/)) {
        reply = "Hello! I'm the NewScope Support AI. How can I assist you with our IT or Electrical services today?";
    }
    // 2. Search Knowledge Base for Services
    else {
        const matchedService = KNOWLEDGE_BASE.services.find(s =>
            s.keywords.some(k => q.includes(k))
        );

        if (matchedService) {
            reply = matchedService.response;
        } else if (q.includes("price") || q.includes("cost") || q.includes("how much") || q.includes("quote")) {
            // Check history for context
            const lastBotMsg = history?.slice().reverse().find(m => m.isBot);
            if (lastBotMsg && lastBotMsg.text.toLowerCase().includes("cctv")) {
                reply = "Our CCTV packages start at very competitive rates including installation and 1 year support. Would you like a precise quote?";
            } else if (lastBotMsg && lastBotMsg.text.toLowerCase().includes("website")) {
                reply = "Website pricing depends on features (e.g., e-commerce vs landing page). Shall we discuss your project requirements?";
            } else {
                reply = KNOWLEDGE_BASE.pricing;
            }
        } else if (q.includes("where") || q.includes("location") || q.includes("address")) {
            reply = `We are based in ${KNOWLEDGE_BASE.company.location}. We serve clients across the region with both remote and on-site support.`;
        } else if (q.includes("contact") || q.includes("call") || q.includes("email") || q.includes("phone")) {
            reply = `You can reach us at ${KNOWLEDGE_BASE.contact.phone} or ${KNOWLEDGE_BASE.contact.email}. You can also find us on Telegram: ${KNOWLEDGE_BASE.contact.telegram}`;
        } else if (q.includes("who") || q.includes("about") || q.includes("newscope")) {
            reply = `${KNOWLEDGE_BASE.company.mission} We have ${KNOWLEDGE_BASE.company.experience} and a team of ${KNOWLEDGE_BASE.company.team}`;
        } else {
            reply = "That's a great question! While I'm specialized in IT and Electrical support, I might need more details to help you perfectly. Could you tell me more, or would you like to speak with one of our human experts?";
        }
    }

    // Add a slight artificial delay for "professionalism"
    setTimeout(() => {
        res.json({ reply });
    }, 600);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
