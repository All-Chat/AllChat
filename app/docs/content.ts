/* Content for the /docs page. Each article is a list of blocks rendered by page.tsx. */

export type Block =
  | { type: "p"; text: string }
  | { type: "steps"; items: string[] }
  | { type: "cards"; items: [string, string][] }
  | { type: "list"; items: string[] }
  | { type: "chips"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "warn"; text: string }
  | { type: "h"; text: string }
  | { type: "code"; title: string; lang?: string; code: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type Article = {
  id: string;
  title: string;
  path?: string;
  isNew?: boolean;
  intro: string;
  blocks: Block[];
};

export type Group = { id: string; title: string; icon: string; articles: Article[] };

export const GROUPS: Group[] = [
  {
    id: "start",
    title: "Getting Started",
    icon: "rocket",
    articles: [
      {
        id: "overview",
        title: "Welcome to AllChat",
        intro:
          "AllChat is a WhatsApp Business platform for teams. It brings live chat, templates, campaigns, drip sequences, workflows, an AI agent, a WhatsApp shop, appointments, lead management, forms, Google Sheets and a developer API into one dashboard.",
        blocks: [
          {
            type: "cards",
            items: [
              ["Messaging", "Chat with customers in a shared inbox and send approved templates."],
              ["Campaigns & Drips", "Broadcast to audiences and run timed follow-up sequences."],
              ["Automation", "Build chatbots visually and switch on an AI agent."],
              ["Commerce", "Sell from a WhatsApp catalogue and collect payments."],
              ["Leads & Bookings", "Track a pipeline, follow-ups and appointments."],
              ["Integrations", "Connect Sheets, Razorpay, Zapier and your own software."],
            ],
          },
          { type: "tip", text: "New to AllChat? Follow the Quick Start below, then open the guide for any module from the sidebar." },
        ],
      },
      {
        id: "getting-started-guide",
        title: "Quick Start",
        intro: "Go from a new account to your first campaign in five steps.",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Settings** and connect your WhatsApp Business Account with **Meta Embedded Signup**.",
              "Go to **Messaging → Create Templates**, design a message and submit it to Meta for approval.",
              "When it is approved, open **Send Test Message** and send it to your own number.",
              "Open **Campaigns → Create Campaign**, pick the template and load your audience.",
              "Watch delivery, reads and replies in **Reports & Analytics**, then reply to customers in **Live Chat**.",
            ],
          },
          { type: "tip", text: "Always send a test message before launching a large campaign." },
        ],
      },
      {
        id: "dashboard",
        title: "Dashboard & Navigation",
        path: "Overview",
        intro: "The Overview page is your home screen: a snapshot of your WhatsApp number, balance, templates and recent campaign activity.",
        blocks: [
          {
            type: "cards",
            items: [
              ["WhatsApp number", "Connection and account status"],
              ["Billing overview", "Balance, recharges and spending"],
              ["Templates", "Recently created templates"],
              ["Campaigns", "Current campaign activity and stats"],
            ],
          },
          { type: "h", text: "Command palette" },
          { type: "p", text: "Press **Ctrl K** (Windows) or **⌘ K** (Mac) anywhere in the dashboard to search every page and jump straight to it." },
          { type: "h", text: "Sidebar" },
          { type: "p", text: "Pages are grouped into Messaging, Campaigns, Drip Campaigns, E-commerce, Automation, Contacts, Sheets, Leads, Appointments and Team. Transactions and Settings sit at the bottom." },
        ],
      },
      {
        id: "whatsapp-numbers",
        title: "Connect WhatsApp",
        path: "Settings",
        intro: "AllChat uses the official WhatsApp Business Platform (Cloud API). You connect your own WhatsApp Business Account, so the number, templates and data stay yours.",
        blocks: [
          {
            type: "cards",
            items: [
              ["Embedded Signup", "Connect through Meta's official sign-up window. No passwords are shared with AllChat."],
              ["Manual configuration", "Enter your WhatsApp account details manually where supported."],
            ],
          },
          { type: "steps", items: ["Open **Settings**.", "Click the Embedded Signup button and log in to Facebook.", "Choose or create your Business portfolio and WhatsApp Business Account.", "Verify your phone number and finish the flow.", "Your number appears in Settings and can be picked anywhere AllChat asks for a sender."] },
          { type: "tip", text: "Accounts on higher plans can connect more than one number. Pick the number in Live Chat, campaigns, drips and workflows." },
        ],
      },
    ],
  },
  {
    id: "messaging",
    title: "Messaging",
    icon: "message",
    articles: [
      {
        id: "live-chat",
        title: "Live Chat",
        path: "Messaging → Live Chat",
        intro: "Live Chat is where your team reads and answers WhatsApp conversations in real time.",
        blocks: [
          {
            type: "cards",
            items: [
              ["Find conversations", "Search customers by name or phone number."],
              ["Reply with media", "Send text, images, video, audio and documents."],
              ["Use templates", "Send an approved template when the 24-hour window has closed."],
              ["Contact history", "See past activity, tags and follow-ups for each contact."],
            ],
          },
          { type: "steps", items: ["Open **Messaging → Live Chat**.", "Choose the WhatsApp number you want to manage.", "Search for or select a conversation.", "Type your reply, attach media or pick a template, and send."] },
          { type: "warn", text: "WhatsApp only allows free-form replies within 24 hours of the customer's last message. After that, send an approved template to restart the conversation." },
        ],
      },
      {
        id: "chat-transfer",
        title: "Assignment & Transfer",
        path: "Live Chat · Team Inbox",
        isNew: true,
        intro: "Share the workload: assign conversations to team members, transfer them when needed and let AllChat assign new chats automatically.",
        blocks: [
          {
            type: "list",
            items: [
              "**Transfer a chat** to another team member from the conversation header.",
              "**Auto-assignment** spreads new conversations across your team in turn (round-robin).",
              "**Internal notes** stay inside AllChat and are never sent to the customer.",
              "Sub-users see their assigned chats in **Team → Team Inbox**.",
            ],
          },
        ],
      },
      {
        id: "create-template",
        title: "Create Templates",
        path: "Messaging → Create Templates",
        intro: "Templates are pre-approved WhatsApp messages used for campaigns, drips, notifications and any message sent outside the 24-hour window.",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Messaging → Create Templates**.",
              "Enter a name, choose the category (Marketing, Utility or Authentication) and the language.",
              "Add an optional header (text, image, video or document), the body, a footer and buttons.",
              "Use variables like `{{1}}` and `{{2}}` for details that change per customer, and add sample values.",
              "Check the live WhatsApp preview and submit it to Meta for approval.",
            ],
          },
          { type: "tip", text: "Approval usually takes minutes but can take longer. Only approved templates can be sent." },
        ],
      },
      {
        id: "view-templates",
        title: "View Templates",
        path: "Messaging → View Templates",
        intro: "See every template synced from your WhatsApp Business Account.",
        blocks: [{ type: "list", items: ["Search templates by name.", "Filter by approval status.", "See category and language.", "Preview the message.", "Sync to fetch the latest status from Meta.", "Edit or delete templates."] }],
      },
      {
        id: "send-test",
        title: "Send Test Message",
        path: "Messaging → Send Test Message",
        intro: "Send an approved template to a single number to check how it looks before using it at scale.",
        blocks: [{ type: "steps", items: ["Enter the recipient number with country code.", "Choose an approved template.", "Fill in the template variables and media.", "Send the message.", "Check the result in **Test Message Report**."] }],
      },
      {
        id: "test-report",
        title: "Test Message Report",
        path: "Messaging → Test Message Report",
        intro: "Track the status of every test message in one place.",
        blocks: [
          {
            type: "cards",
            items: [
              ["Sent", "Accepted by WhatsApp for delivery"],
              ["Delivered", "Reached the recipient's phone"],
              ["Read", "Opened by the recipient"],
              ["Failed", "Could not be delivered (reason shown)"],
            ],
          },
        ],
      },
    ],
  },
  {
    id: "campaigns",
    title: "Campaigns",
    icon: "megaphone",
    articles: [
      {
        id: "create-campaign",
        title: "Create a Campaign",
        path: "Campaigns → Create Campaign",
        intro: "Campaigns send an approved template to many contacts at once.",
        blocks: [
          {
            type: "steps",
            items: [
              "Enter a campaign name and choose the sending number.",
              "Select an approved template and fill in variables and header media.",
              "Load your audience: pick a **tag**, upload an **Excel/CSV** file or paste numbers.",
              "Review the imported contacts. Opted-out numbers are skipped automatically.",
              "Send now or schedule a date and time.",
            ],
          },
          { type: "tip", text: "Campaign messages are charged at Meta's rate for the template category and deducted from your balance." },
        ],
      },
      {
        id: "campaign-list",
        title: "Campaign List",
        path: "Campaigns → Campaign Lists",
        intro: "All your campaigns in one list with live counts.",
        blocks: [
          { type: "chips", items: ["Total", "Sent", "Delivered", "Read", "Replied", "Pending", "Failed"] },
          { type: "list", items: ["**Pause** a running campaign and **resume** it later.", "**Stop** a campaign permanently.", "**Edit** a scheduled campaign before it starts.", "Open any campaign's report."] },
        ],
      },
      {
        id: "campaign-report",
        title: "Reports & Analytics",
        path: "Campaigns → Reports & Analytics",
        intro: "Message-level results for every campaign.",
        blocks: [
          { type: "chips", items: ["Replied", "Read", "Delivered", "Sent", "Pending", "Failed", "Invalid", "Duplicate"] },
          { type: "p", text: "Use the include and exclude filters to narrow the report to exactly the statuses you need, see each customer's reply, and export or sync the results to Google Sheets." },
        ],
      },
    ],
  },
  {
    id: "drip",
    title: "Drip Campaigns",
    icon: "droplets",
    articles: [
      {
        id: "drip-campaigns",
        title: "Create a Drip Campaign",
        path: "Drip Campaigns → Create Drip Campaign",
        isNew: true,
        intro: "A drip campaign sends a sequence of messages over time to each enrolled contact, for example a welcome message today, a case study in two days and an offer on day five.",
        blocks: [
          {
            type: "steps",
            items: [
              "Name the drip and choose the sending number.",
              "Add steps. Each step is an approved **template** or a **text** message.",
              "Set each step's delay in **minutes, hours or days**. For day delays you can also set a send time (India time).",
              "Enrol contacts by **tag** or by uploading a spreadsheet. Use `{{name}}` and `{{phone}}` in variables.",
              "Activate the drip. You can pause, resume or stop it at any time.",
            ],
          },
          {
            type: "table",
            head: ["Status", "Meaning"],
            rows: [
              ["Draft", "Being set up, nothing is sent"],
              ["Active", "Sending steps on schedule"],
              ["Paused", "On hold, resumes where it stopped"],
              ["Stopped", "Ended early, no more steps sent"],
              ["Completed", "Every contact finished the sequence"],
            ],
          },
          { type: "tip", text: "Text steps only reach contacts who messaged you in the last 24 hours. Use templates for steps that may fall outside that window." },
        ],
      },
      {
        id: "drip-reports",
        title: "Drip Reports",
        path: "Drip Campaigns → Drip Reports",
        isNew: true,
        intro: "See how every step performs and who replied.",
        blocks: [{ type: "list", items: ["Sent, failed and skipped counts per step.", "Filter contacts by the button they tapped.", "Open a contact's chat history.", "Export the report or view it in a Google Sheet."] }],
      },
    ],
  },
  {
    id: "automation",
    title: "Automation",
    icon: "workflow",
    articles: [
      {
        id: "workflows",
        title: "Workflows",
        path: "Automation → Workflows",
        intro: "Workflows are chatbots you build on a visual canvas. They start when a customer sends a keyword and guide them with messages, buttons and actions.",
        blocks: [
          {
            type: "cards",
            items: [
              ["Message", "Send text or media, with reply buttons or a list"],
              ["URL Button", "Open a link"],
              ["Call Action", "Let the customer call you with one tap"],
              ["Delay", "Wait a number of seconds before continuing"],
              ["Inactivity", "Do something if the customer doesn't reply"],
              ["Tag Action", "Apply a tag to the contact"],
              ["Opt-out", "Save the number to the opt-out list"],
              ["Form Action", "Send a WhatsApp form"],
              ["Book Appointment", "Let the customer pick a date and slot"],
            ],
          },
        ],
      },
      {
        id: "create-workflow",
        title: "Build a Workflow",
        path: "Automation → Workflows",
        intro: "Create your first chatbot.",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Automation → Workflows** and create a workflow for a WhatsApp number.",
              "Add a trigger keyword and choose **exact** or **contains** matching.",
              "Pick a style: **Simple menu** (buttons and lists) or **Smart chat**.",
              "Drag blocks onto the canvas and connect them to draw the customer journey.",
              "Save, test from your own phone, then switch the workflow on.",
            ],
          },
          { type: "h", text: "Import & export" },
          { type: "p", text: "Export any workflow as a JSON file to back it up or copy it to another account, and import it again with one click." },
        ],
      },
      {
        id: "ai-agent",
        title: "AI Agent",
        path: "Automation → AI Agent",
        isNew: true,
        intro: "The AI Agent answers customer messages for you, using the business details you give it.",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Automation → AI Agent** and create an agent.",
              "Give it a name or title, for example “Alex from AllChat”.",
              "Choose the language: **English** or **Hindi**.",
              "Describe your business: products, prices, timings, policies and FAQs.",
              "Write a fallback message for questions it can't answer and add your support email. The `[email]` placeholder is replaced with it automatically.",
              "Activate the agent. Only one agent can be active at a time.",
            ],
          },
          { type: "tip", text: "The more specific your business details, the better the answers. Update them whenever prices or timings change." },
        ],
      },
      {
        id: "tags",
        title: "Tags",
        path: "Automation → Tags",
        intro: "Tags group contacts so you can target campaigns and drips and keep chats organised.",
        blocks: [
          { type: "chips", items: ["Interested", "VIP", "Follow Up", "Purchased", "Lead"] },
          { type: "p", text: "Create and manage tags in the Tags page, add them from Live Chat, apply them automatically with a workflow **Tag Action**, or send them through the API and inbound webhooks." },
        ],
      },
      {
        id: "optout",
        title: "Opted-Out Numbers",
        path: "Contacts → Opted-Out Numbers",
        intro: "Numbers that asked not to be contacted are stored here and skipped by campaigns and drips.",
        blocks: [{ type: "list", items: ["Add numbers manually.", "Collect them automatically with the workflow **Opt-out** block.", "Remove a number if the customer opts back in."] }],
      },
    ],
  },
  {
    id: "commerce",
    title: "E-commerce",
    icon: "bag",
    articles: [
      {
        id: "ecommerce",
        title: "E-commerce Overview",
        path: "E-commerce",
        isNew: true,
        intro: "Sell on WhatsApp: build a catalogue, let customers order in chat, collect the address and payment, and keep them updated until delivery.",
        blocks: [
          {
            type: "cards",
            items: [
              ["Products", "Name, price, images, stock and category"],
              ["Categories", "Group products for browsing"],
              ["Catalogues", "Collections that sync to Meta"],
              ["WhatsApp Shop", "Connect your Meta Commerce catalogue"],
              ["Templates", "Product and order message templates"],
              ["Orders", "Every order with status and payment"],
            ],
          },
        ],
      },
      {
        id: "products",
        title: "Products, Categories & Catalogues",
        path: "E-commerce → Products",
        isNew: true,
        intro: "Set up what you sell.",
        blocks: [
          { type: "steps", items: ["Create categories in **E-commerce → Categories**.", "Add products with name, description, price, images and stock.", "Group products into a catalogue in **E-commerce → Catalogues**.", "Sync the catalogue to Meta so it appears in WhatsApp."] },
          { type: "tip", text: "You can send any product straight from Live Chat as a product message." },
        ],
      },
      {
        id: "whatsapp-shop",
        title: "WhatsApp Shop",
        path: "E-commerce → WhatsApp Shop",
        isNew: true,
        intro: "Connect your Meta Commerce catalogue so customers can browse products and place orders inside WhatsApp.",
        blocks: [{ type: "steps", items: ["Open **E-commerce → WhatsApp Shop**.", "Connect your Meta Commerce catalogue.", "Sync your AllChat products to it.", "Share the catalogue from chats, templates or workflows."] }],
      },
      {
        id: "orders",
        title: "Orders & Payments",
        path: "E-commerce → Orders",
        isNew: true,
        intro: "Orders placed on WhatsApp appear here. AllChat asks for the address, collects payment and lets you move the order through its stages.",
        blocks: [
          {
            type: "table",
            head: ["Order status", "Payment status"],
            rows: [
              ["New", "Unpaid"],
              ["Confirmed", "Pending"],
              ["Shipped", "Paid"],
              ["Delivered", "Refunded"],
              ["Cancelled", "—"],
            ],
          },
          { type: "list", items: ["Customers pay **online** with a Razorpay link or choose **cash on delivery**.", "Paid Razorpay links mark the order paid automatically.", "Each order keeps a timeline: created, address, payment, status changes and notes.", "Set up Razorpay keys and order messages in **Orders → Settings**."] },
        ],
      },
    ],
  },
  {
    id: "leads",
    title: "Leads & Appointments",
    icon: "kanban",
    articles: [
      {
        id: "lead-pipeline",
        title: "Lead Pipeline",
        path: "Leads → Lead Pipeline",
        isNew: true,
        intro: "A board for every lead, from first message to closed deal.",
        blocks: [
          { type: "chips", items: ["✨ New", "🔥 Hot", "🌤️ Warm", "❄️ Cold", "❤️ Interested", "🎯 Qualified", "📞 Follow-up", "📅 Meeting", "📄 Proposal", "🏆 Won", "🚫 Lost", "🌱 Nurture", "🤝 Customer"] },
          { type: "list", items: ["Move leads between stages.", "Create your own lead types.", "Transfer a lead to another team member.", "Log follow-up activities: calls, meetings and notes.", "Export a report per lead type."] },
        ],
      },
      {
        id: "calendar",
        title: "Calendar & Reminders",
        path: "Leads → Calendar",
        isNew: true,
        intro: "See follow-ups and events on a calendar and never miss a call-back.",
        blocks: [{ type: "list", items: ["Add a follow-up reminder from a chat or lead.", "View all follow-ups and events in **Leads → Calendar**.", "Get reminders in the dashboard's Reminder Center."] }],
      },
      {
        id: "appointments",
        title: "Appointments",
        path: "Appointments",
        isNew: true,
        intro: "Customers book a date and slot inside WhatsApp, through a workflow's Book Appointment block or the AI Agent. AllChat sends reminders automatically.",
        blocks: [
          { type: "h", text: "Tabs" },
          { type: "cards", items: [["Calendar & busy days", "Block full days or hours when you're unavailable"], ["Appointments report", "Every booking with its status"], ["Birthdays", "Upcoming customer birthdays and wishes"], ["Settings", "Slots, reminders and message templates"]] },
          { type: "h", text: "Reminders" },
          { type: "p", text: "Add as many reminders as you like, each a number of minutes, hours or days **before** or **after** the appointment, with its own text or template. Quick presets include 1 day before, 2 hours before, 30 minutes before and a 1-day-after feedback message." },
          { type: "chips", items: ["Booked", "Completed", "Cancelled", "No-show"] },
        ],
      },
    ],
  },
  {
    id: "contacts",
    title: "Forms & Sheets",
    icon: "sheet",
    articles: [
      {
        id: "forms",
        title: "WhatsApp Forms",
        path: "Contacts → Create Form",
        intro: "Forms ask customers questions one at a time inside WhatsApp.",
        blocks: [
          { type: "steps", items: ["Name the form and add fields: text, email, number, long text, single choice or checkbox.", "Write the completion message shown after submission.", "Optionally set a reminder for customers who stop half-way.", "Send it with a workflow **Form Action**.", "Review answers in **Form Responses**."] },
        ],
      },
      {
        id: "form-responses",
        title: "Form Responses",
        path: "Contacts → Form Responses",
        intro: "Every submitted answer, grouped by form.",
        blocks: [{ type: "list", items: ["Review submissions per form.", "Use answers for follow-ups.", "Sync responses to Google Sheets."] }],
      },
      {
        id: "google-sheets",
        title: "Google Sheets",
        path: "Sheets → Sheet Sync Manager",
        intro: "Connect your Google account to run campaigns from a sheet and send reports back to it.",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Sheets → Sheet Sync Manager** and connect your Google account.",
              "Choose a spreadsheet and tab, then map the phone, name and variable columns.",
              "Save the configuration and set a sync timer to fetch new rows automatically.",
              "Create a sheet campaign in **Sheets → Create Campaign** using that configuration.",
              "Track results in **Sheets → Campaign List** and the synced report tab.",
            ],
          },
        ],
      },
      {
        id: "sheet-reports",
        title: "Sheet Reports",
        path: "Sheets",
        intro: "Campaign results can be written to Google Sheets for sharing and analysis.",
        blocks: [{ type: "list", items: ["Open the campaign's report sheet.", "Create or update report tabs.", "Keep campaign-level and message-level data in sync.", "Share the sheet with your team."] }],
      },
    ],
  },
  {
    id: "team",
    title: "Team",
    icon: "users",
    articles: [
      {
        id: "sub-users",
        title: "Users & Permissions",
        path: "Team → Users",
        isNew: true,
        intro: "Give each team member their own login and control what they can do.",
        blocks: [
          { type: "steps", items: ["Open **Team → Users** and create a sub-user with a name, email and password.", "Choose which modules they can use.", "Set usage limits for tags, workflows, templates, test messages, campaigns, opt-in numbers and forms.", "Limits can be per day, per month, per year, lifetime total or unlimited."] },
          { type: "p", text: "Open any user to see their login details, account overview and how much of each resource they have used." },
        ],
      },
      {
        id: "team-inbox",
        title: "Team Inbox",
        path: "Team → Team Inbox",
        intro: "Sub-users handle the conversations assigned to them from the Team Inbox, including media sent by customers.",
        blocks: [],
      },
    ],
  },
  {
    id: "developers",
    title: "Integrations & API",
    icon: "code",
    articles: [
      {
        id: "integrations",
        title: "Integrations",
        path: "Integrations",
        isNew: true,
        intro: "The Integrations page lists every app you can connect, with a live Connected badge.",
        blocks: [
          {
            type: "table",
            head: ["App", "What it does"],
            rows: [
              ["WhatsApp Business API", "Live chat, templates, campaigns and automation"],
              ["Meta Commerce Catalog", "WhatsApp Shop and orders"],
              ["Razorpay", "Payment links for orders, marked paid automatically"],
              ["Google Sheets", "Sheet campaigns and synced reports"],
              ["Excel / CSV", "Audience uploads"],
              ["AllChat Forms · Google Forms · Typeform · Jotform", "Turn submissions into contacts and messages"],
              ["Zapier · Make · Pabbly · n8n", "Connect thousands of apps without code"],
              ["Outgoing Webhooks", "Send AllChat events to your server"],
              ["AllChat REST API", "Send messages and manage contacts from your software"],
            ],
          },
          { type: "tip", text: "More channels and apps (Shopify, HubSpot, Instagram and others) are listed as coming soon. Ask for the ones you need from the Integrations page." },
        ],
      },
      {
        id: "rest-api",
        title: "REST API",
        path: "Integrations → AllChat REST API",
        isNew: true,
        intro: "Send WhatsApp messages and manage contacts from your own software.",
        blocks: [
          { type: "h", text: "Authentication" },
          { type: "p", text: "Create a key in **Integrations → AllChat REST API**. Keys start with `ac_live_`. Send it as `Authorization: Bearer <key>` (or the `X-API-Key` header). Keys are stored hashed and can be revoked at any time." },
          {
            type: "table",
            head: ["Method", "Endpoint", "Purpose"],
            rows: [
              ["POST", "/api/v1/messages", "Send a template or a text message"],
              ["GET", "/api/v1/contacts", "List contacts (tag, search, page, limit)"],
              ["POST", "/api/v1/contacts", "Create or update a contact"],
              ["GET", "/api/v1/templates", "List your templates"],
              ["GET", "/api/v1/me", "Check the key and account"],
            ],
          },
          {
            type: "code",
            title: "Send a template",
            lang: "bash",
            code: `curl -X POST https://app.allchat.in/api/v1/messages \\
  -H "Authorization: Bearer ac_live_xxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "919876543210",
    "name": "Riya",
    "template": {
      "name": "order_update",
      "language": "en",
      "variables": ["Riya", "#4082"]
    }
  }'`,
          },
          {
            type: "code",
            title: "Response",
            lang: "json",
            code: `{ "success": true, "messageId": "wamid.HBgM...", "to": "919876543210", "template": "order_update", "charged": 0.78 }`,
          },
          {
            type: "code",
            title: "Send a text (within 24 hours of the customer's last message)",
            lang: "json",
            code: `{ "to": "919876543210", "text": "Your order is out for delivery 🚚" }`,
          },
          {
            type: "code",
            title: "Create or update a contact",
            lang: "json",
            code: `POST /api/v1/contacts
{ "phone": "919876543210", "name": "Riya", "tags": ["VIP", "Website"] }`,
          },
          {
            type: "table",
            head: ["Status", "Meaning"],
            rows: [
              ["200 / 201", "Success"],
              ["400", "Bad request (missing text or template)"],
              ["401", "Missing or invalid API key"],
              ["402", "Not enough balance"],
              ["404", "Template not found or not approved"],
              ["422", "Phone number missing or invalid"],
            ],
          },
          { type: "tip", text: "Include the country code in every phone number. If you leave it out, 91 (India) is assumed; pass countryCode to change it." },
        ],
      },
      {
        id: "inbound-webhooks",
        title: "Inbound Webhooks (Zapier, Make, Forms)",
        path: "Integrations",
        isNew: true,
        intro: "Each connected app gets a private inbound URL. Post a lead to it and AllChat saves the contact and can send a welcome template automatically.",
        blocks: [
          { type: "steps", items: ["Open **Integrations** and choose Zapier, Make, Pabbly, n8n, Google Forms, Typeform or Jotform.", "Copy the inbound URL.", "Optionally set default tags, a lead type, a template to send and the sending number.", "Paste the URL into the other app as a webhook (POST) action."] },
          {
            type: "code",
            title: "Example body",
            lang: "json",
            code: `{
  "name": "Arjun Kumar",
  "phone": "+91 98765 43210",
  "email": "arjun@example.com",
  "tags": "Website,Hot",
  "templateName": "welcome_lead",
  "variables": ["Arjun"]
}`,
          },
          { type: "p", text: "AllChat recognises common field names such as `phone`, `mobile`, `whatsapp`, `name`, `first_name`, `last_name` and `email`, so most form tools work without mapping." },
        ],
      },
      {
        id: "outgoing-webhooks",
        title: "Outgoing Webhooks",
        path: "Integrations → Outgoing Webhooks",
        isNew: true,
        intro: "Get a POST request on your server whenever something happens in AllChat.",
        blocks: [
          {
            type: "table",
            head: ["Event", "When"],
            rows: [
              ["message.received", "A new WhatsApp message comes in"],
              ["message.status", "A message is delivered, read or failed"],
              ["order.created", "A new WhatsApp order is placed"],
              ["form.submitted", "A form response is submitted"],
              ["lead.received", "A lead arrives from a connected app"],
            ],
          },
          {
            type: "code",
            title: "Payload",
            lang: "json",
            code: `{
  "id": "evt_...",
  "event": "lead.received",
  "createdAt": "2026-12-05T10:24:00.000Z",
  "data": { "source": "Zapier", "phone": "919876543210", "name": "Arjun Kumar" }
}`,
          },
          { type: "p", text: "Each request carries `X-AllChat-Event` and `X-AllChat-Signature: sha256=<hmac>` headers. Verify the signature with your signing secret (HMAC-SHA256 of the raw body)." },
        ],
      },
    ],
  },
  {
    id: "account",
    title: "Account & Billing",
    icon: "wallet",
    articles: [
      {
        id: "billing",
        title: "Balance & Billing",
        path: "Transactions",
        intro: "WhatsApp messaging charges are deducted from your AllChat balance.",
        blocks: [
          { type: "cards", items: [["Available", "Your current usable balance"], ["Recharged", "Total amount added"], ["Spent", "Total amount used for messages"]] },
          { type: "p", text: "Charges depend on the template category and the destination country, following Meta's pricing." },
        ],
      },
      {
        id: "transactions",
        title: "Transactions",
        path: "Transactions",
        intro: "A full history of recharges and message spending, so you always know where your balance went.",
        blocks: [{ type: "list", items: ["See every recharge.", "See per-campaign and per-message deductions."] }],
      },
      {
        id: "settings",
        title: "Settings",
        path: "Settings",
        intro: "Manage your profile, WhatsApp numbers and account preferences.",
        blocks: [{ type: "list", items: ["Connect or reconnect WhatsApp numbers.", "Update your profile and business details.", "Manage which sidebar links are shown."] }],
      },
    ],
  },
];

export const ALL_ARTICLES = GROUPS.flatMap((g) => g.articles.map((a) => ({ ...a, group: g.title, groupId: g.id })));
