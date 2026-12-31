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
          "AllChat is a WhatsApp Business platform for teams. It brings live chat, templates, campaigns, drip sequences, workflows, an AI agent, a WhatsApp shop, appointments, lead management, tickets, WhatsApp flows, Facebook, Instagram and Telegram, Meta ads, Google Sheets and a developer API into one dashboard.",
        blocks: [
          {
            type: "cards",
            items: [
              ["Messaging", "Chat with customers in a shared inbox and send approved templates."],
              ["Campaigns & Drips", "Broadcast to audiences and run timed follow-up sequences."],
              ["Automation", "Build chatbots visually and switch on an AI agent."],
              ["Commerce", "Sell from a WhatsApp catalogue and collect payments."],
              ["Leads & Bookings", "Track a pipeline, follow-ups and appointments."],
              ["Customer support", "Tickets, WhatsApp calls, away messages and chat ratings."],
              ["Social & Ads", "Facebook, Instagram and Telegram in one place, with Meta ads."],
              ["Integrations", "Connect Shopify, Sheets, Razorpay, Zapier and your own software."],
            ],
          },
          { type: "tip", text: "New to AllChat? Follow the Quick Start below, then open the guide for any module from the sidebar." },
        ],
      },
      {
        id: "sign-up",
        title: "Create an Account",
        path: "Sign up",
        isNew: true,
        intro: "Open an AllChat account yourself, without waiting for anyone.",
        blocks: [
          { type: "steps", items: ["Open the sign-up page and continue with **Google** to confirm your email address.", "Choose a username and a password.", "Choose a plan. If a free trial is offered, it starts now.", "Connect your WhatsApp number and add balance for your messages."] },
          { type: "tip", text: "In the free days you can look at every page and use what the Basic plan has. Messages to your customers are paid from the balance you add." },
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
              "Go to **Templates → Create Templates**, design a message and submit it to Meta for approval.",
              "When it is approved, open **Chats → Send Test Message** and send it to your own number.",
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
          { type: "p", text: "The menu has a few headings: **Talk to customers**, **Send and automate**, **Your customers**, **Sell**, **Social Accounts** and **Your team**. Click a section to open its pages. Integrations, Transactions and Settings sit at the bottom." },
          { type: "h", text: "Dark theme" },
          { type: "p", text: "Click the moon in the top bar to switch between the light and the dark look." },
          { type: "h", text: "Help assistant" },
          { type: "p", text: "The robot in the corner answers questions about every page. To hide it, point at it and click the small x. It comes back when you refresh the page." },
          { type: "tip", text: "Don't see a page? It is not part of your plan, or your admin has turned it off for you." },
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
          { type: "p", text: "After connecting, AllChat sets the number up by itself in about a minute. If the number has a two-step PIN in WhatsApp, you are asked for its 6 digits." },
          { type: "tip", text: "Want our team to set it up? Send your details with the form at **app.allchat.in/onboarding**. Your website, privacy policy page and terms page are needed." },
        ],
      },
      {
        id: "one-number",
        title: "Keep the WhatsApp Business App",
        path: "Settings",
        isNew: true,
        intro: "Use the same number in the WhatsApp Business app on your phone and in AllChat.",
        blocks: [
          { type: "steps", items: ["Open **Settings** in AllChat and start the connection with Meta.", "In Meta's window, choose to connect your existing **WhatsApp Business app** number and follow the steps on your phone.", "Keep the app open on your phone while your contacts and old chats are brought over. This can take some minutes."] },
          { type: "h", text: "What works together" },
          { type: "list", items: ["Messages you type on the phone also appear in Live Chat.", "Messages that are edited or deleted change in Live Chat too.", "After you answer from the phone, the AI Agent stays quiet in that chat for 1 hour.", "You get an alert if the number is disconnected in the phone app."] },
          { type: "warn", text: "WhatsApp only allows contacts and old chats to be brought over in the first 24 hours after connecting." },
          { type: "tip", text: "To try again later, open the WhatsApp Business app, go to **Settings → Account → Business Platform**, disconnect, and connect the number in AllChat again." },
        ],
      },
      {
        id: "phone-app",
        title: "Phone App",
        path: "Customer Support → Phone App",
        isNew: true,
        intro: "Use AllChat as an app on your phone or computer, with alerts also when it is closed.",
        blocks: [
          { type: "steps", items: ["Open **Customer Support → Phone App** on the device.", "Follow the steps there to install the app.", "Open the app, sign in and switch the alerts on."] },
          { type: "warn", text: "On an iPhone, alerts only work in the installed app. Add it to the home screen first and open it from there." },
        ],
      },
    ],
  },
  {
    id: "messaging",
    title: "Chats & Support",
    icon: "message",
    articles: [
      {
        id: "live-chat",
        title: "Live Chat",
        path: "Chats → Live Chat",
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
          { type: "steps", items: ["Open **Chats → Live Chat**.", "Choose the WhatsApp number you want to manage.", "Search for or select a conversation.", "Type your reply, attach media or pick a template, and send."] },
          { type: "warn", text: "WhatsApp only allows free-form replies within 24 hours of the customer's last message. After that, send an approved template to restart the conversation." },
          { type: "h", text: "Inside a conversation" },
          { type: "list", items: ["**Reply to, react to or star** a single message, and search in the chat.", "Send buttons, products, a form, your location, a contact card or a template.", "Send a **payment link** or a **quotation**.", "Write a message now and send it **later**, at a time you choose.", "Save **quick replies** for answers you send often.", "Write a **private note** that only your team sees."] },
          { type: "h", text: "AI help while you write" },
          { type: "list", items: ["Let AI write a reply for you to check. It is never sent by itself.", "Correct your text, or make it friendlier or shorter.", "Get a short summary of a long chat.", "Stop the AI Agent in one chat and take over."] },
          { type: "p", text: "This help uses your **AI tokens**." },
          { type: "h", text: "Keep your list tidy" },
          { type: "list", items: ["**Pin** a chat, mark it as **Done** or as unread.", "Get **reminded later** about a chat.", "Make a **ticket** from it, give it to a team member, or block the customer."] },
        ],
      },
      {
        id: "chat-transfer",
        title: "Assignment & Transfer",
        path: "Live Chat · Chat Settings",
        intro: "Share the workload: assign conversations to team members, transfer them when needed and let AllChat assign new chats automatically.",
        blocks: [
          {
            type: "list",
            items: [
              "**Transfer a chat** to another team member from the conversation header.",
              "**Auto-assignment** spreads new conversations across your team in turn (round-robin).",
              "**Internal notes** stay inside AllChat and are never sent to the customer.",
            ],
          },
          { type: "p", text: "Switch automatic sharing on under **Customer Support → Chat Settings**. New chats go to the next person in turn or to the person with the fewest open chats. You can share only among people who have AllChat open." },
        ],
      },
      {
        id: "chat-settings",
        title: "Chat Settings",
        path: "Customer Support → Chat Settings",
        isNew: true,
        intro: "Decide how your team works with chats, tickets and offers. Only the main account can change these settings.",
        blocks: [
          { type: "cards", items: [["Share new chats", "Give every new chat to a team member by itself"], ["Blue ticks and typing", "Show customers that you read and write"], ["Late tickets", "Warn the team when a ticket is open for too long"], ["Offer limit", "Limit how many offers one customer gets"], ["Daily summary", "Get your day in one WhatsApp message"]] },
        ],
      },
      {
        id: "tickets",
        title: "Tickets",
        path: "Customer Support → Tickets",
        isNew: true,
        intro: "Tickets are customer requests that stay on the list until they are solved.",
        blocks: [
          { type: "steps", items: ["Make a ticket in Live Chat from the menu with three dots, or let a workflow ask the customer.", "Choose who takes care of it and add a note for your team.", "When it is solved, close it. You can tell the customer on WhatsApp."] },
        ],
      },
      {
        id: "whatsapp-calls",
        title: "WhatsApp Calls",
        path: "Customer Support → WhatsApp Calls",
        isNew: true,
        intro: "Take WhatsApp calls from your customers in the browser, and call them back.",
        blocks: [
          { type: "steps", items: ["Open **Customer Support → WhatsApp Calls** and switch calls on for your number.", "Allow the microphone in your browser.", "Keep AllChat open. Incoming calls ring there."] },
          { type: "warn", text: "Your number must be allowed to use calling by Meta. Calling customers yourself is charged by the minute, so your admin has to allow it." },
        ],
      },
      {
        id: "away-message",
        title: "Away Message",
        path: "Customer Support → Away Message",
        isNew: true,
        intro: "Customers get an answer at once when you are closed.",
        blocks: [
          { type: "list", items: ["Set your open hours for each day, and a holiday if you like.", "Write your own text.", "It is only sent when no workflow and no AI Agent answers, and at most once in 8 hours to each customer."] },
        ],
      },
      {
        id: "chat-ratings",
        title: "Chat Ratings",
        path: "Customer Support → Chat Ratings",
        isNew: true,
        intro: "Customers rate a chat with 1 to 5 stars.",
        blocks: [
          { type: "list", items: ["The question can be sent when a chat is marked as Done, or by hand from the chat.", "After 4 or 5 stars you can send your review link, for example to Google.", "After 1 or 2 stars the chat opens again, so you can help quickly."] },
        ],
      },
      {
        id: "chat-widget",
        title: "Website Chat Widget",
        path: "Chats → Website Chat Widget",
        isNew: true,
        intro: "A floating WhatsApp button for your website. Visitors tap it, and the chat lands in Live Chat.",
        blocks: [
          { type: "steps", items: ["Pick your WhatsApp number, the text, the colour and a greeting.", "Copy the one line of code.", "Paste it on your website. It works with WordPress, Shopify, Wix or any site."] },
        ],
      },
      {
        id: "send-test",
        title: "Send Test Message",
        path: "Chats → Send Test Message",
        intro: "Send an approved template to a single number to check how it looks before using it at scale.",
        blocks: [{ type: "steps", items: ["Enter the recipient number with country code.", "Choose an approved template.", "Fill in the template variables and media.", "Send the message.", "Check the result in **Test Message Report**."] }],
      },
      {
        id: "test-report",
        title: "Test Message Report",
        path: "Chats → Test Message Report",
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
    id: "templates",
    title: "Templates & Flows",
    icon: "template",
    articles: [
      {
        id: "create-template",
        title: "Create Templates",
        path: "Templates → Create Templates",
        intro: "Templates are pre-approved WhatsApp messages used for campaigns, drips, notifications and any message sent outside the 24-hour window.",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Templates → Create Templates**.",
              "Enter a name, choose the category (Marketing, Utility or Authentication) and the language.",
              "Add an optional header (text, image, video or document), the body, a footer and buttons.",
              "Use variables like `{{1}}` and `{{2}}` for details that change per customer, and add sample values.",
              "Check the live WhatsApp preview and submit it to Meta for approval.",
            ],
          },
          { type: "tip", text: "Approval usually takes minutes but can take longer. Only approved templates can be sent." },
          { type: "h", text: "Create one template in several languages" },
          { type: "p", text: "Choose more than one language and write the text for each. Every language is sent to Meta under the same template name." },
        ],
      },
      {
        id: "template-types",
        title: "Template Types",
        path: "Templates → Create Templates",
        isNew: true,
        intro: "AllChat has all the template types of Meta. Choose the category first, then the type.",
        blocks: [
          { type: "table", head: ["Category", "Types"], rows: [["Marketing", "Default, Catalogue, Carousel, Flows, Order details, Calling permission"], ["Utility", "Default, Flows, Order status, Order details, Calling permission"], ["Authentication", "Login codes (OTP): copy code, one-tap auto-fill, zero-tap auto-fill"]] },
          { type: "tip", text: "One-tap and zero-tap fill the code into your own Android app. For a website, choose copy code." },
        ],
      },
      {
        id: "template-buttons",
        title: "Template Buttons",
        path: "Templates → Create Templates",
        isNew: true,
        intro: "Buttons let customers answer or act with one tap. A template can have up to 10 buttons.",
        blocks: [
          { type: "table", head: ["Button", "What it does"], rows: [["Custom reply", "The customer answers with your text"], ["Visit website", "Opens a link"], ["Call on WhatsApp", "Starts a WhatsApp call"], ["Call phone number", "Opens the phone"], ["Complete flow", "Opens your WhatsApp flow"], ["Copy offer code", "Copies your code"], ["Request payment", "Opens the payment"], ["Share contact info", "The customer sends you their contact details"]] },
        ],
      },
      {
        id: "view-templates",
        title: "View Templates",
        path: "Templates → View Templates",
        intro: "See every template synced from your WhatsApp Business Account.",
        blocks: [{ type: "list", items: ["Search templates by name.", "Filter by approval status.", "See category and language.", "Preview the message.", "Sync to fetch the latest status from Meta.", "Edit or delete templates."] }],
      },
      {
        id: "template-library",
        title: "Template Library",
        path: "Templates → Template Library",
        isNew: true,
        intro: "Ready-made templates written by Meta, with a preview.",
        blocks: [
          { type: "steps", items: ["Search for a template, for example for a payment reminder.", "Look at the preview.", "Give it a name and add it to your templates. You can also use the text to write your own."] },
        ],
      },
      {
        id: "carousel-template",
        title: "Carousel Template",
        path: "Templates → Carousel Template",
        isNew: true,
        intro: "One message with up to 10 photo or video cards to swipe. You don't need products or an online shop for it.",
        blocks: [
          { type: "steps", items: ["Write the text above the cards.", "Add your cards, each with a photo or video, a text and buttons.", "Send it to Meta for approval, then use it in a campaign."] },
          { type: "tip", text: "The campaign report shows **which card** a customer tapped, also when all cards have the same button." },
          { type: "p", text: "To show products from your shop, use **E-commerce → WhatsApp Templates** instead." },
        ],
      },
      {
        id: "template-groups",
        title: "Template Groups",
        path: "Templates → Template Groups",
        isNew: true,
        intro: "Put templates together, like all Diwali offers, and see their results as one.",
        blocks: [
          { type: "steps", items: ["Create a group with a name and a description.", "Choose the templates.", "Open the group to see its results."] },
        ],
      },
      {
        id: "limited-time-offer",
        title: "Limited-time Offer",
        path: "Campaign Tools → Limited-time Offer",
        isNew: true,
        intro: "A template with a countdown, a code to copy and a link.",
        blocks: [
          { type: "steps", items: ["Add a photo or video if you like, then the text.", "Set the offer code and the link.", "Send it to Meta for approval. When you send the offer, choose when it ends."] },
        ],
      },
      {
        id: "flows",
        title: "WhatsApp Flows",
        path: "Flows & Forms → Flows",
        isNew: true,
        intro: "Flows are screens with questions that open inside WhatsApp, for sign-ups, surveys and bookings.",
        blocks: [
          { type: "steps", items: ["Create a flow and add your screens and questions.", "Save it as a draft and look at the preview.", "Publish it.", "Create a template with the button **Complete flow** and send it."] },
          { type: "warn", text: "A published flow can't be changed any more. You can copy it and publish the copy." },
        ],
      },
      {
        id: "flow-responses",
        title: "Flow Responses",
        path: "Flows & Forms → Flow Responses",
        isNew: true,
        intro: "Everything your customers answered in your flows.",
        blocks: [
          { type: "list", items: ["See the answers for each day and which flows get the most.", "Search by phone number or by answer.", "Download the answers."] },
        ],
      },
    ],
  },
  {
    id: "campaigns",
    title: "Campaigns & Drips",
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
              "Load your audience: pick a **tag** or a **segment**, upload an **Excel/CSV** file or paste numbers.",
              "Review the imported contacts. Opted-out numbers are skipped automatically.",
              "Send now or schedule a date and time.",
            ],
          },
          { type: "tip", text: "Campaign messages are charged at Meta's rate for the template category and deducted from your balance." },
          { type: "tip", text: "You can also leave out contacts with a certain tag, and choose to count who clicks your links." },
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
          { type: "list", items: ["**Copy** a campaign to use it again.", "**Send again** to people who did not get, read or answer it."] },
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
          { type: "list", items: ["**Lifetime** and date filters for your results.", "**Button filter**: see who tapped which button.", "**Tapped cards**: see which card of a carousel each person tapped.", "**Link clicks**: see who opened your link, and make a group of them."] },
          { type: "p", text: "Delivered, read and reply times are the real times from WhatsApp. When WhatsApp sent no time, the field stays empty." },
        ],
      },
      {
        id: "repeating-campaigns",
        title: "Repeating Campaigns",
        path: "Campaign Tools → Repeating Campaigns",
        isNew: true,
        intro: "Send a campaign again every day, week or month by itself.",
        blocks: [
          { type: "steps", items: ["Choose a saved campaign.", "Choose how often and at what time it repeats, and a last day if you like.", "Switch it off at any time."] },
          { type: "tip", text: "It goes to the same people each time. Who wrote STOP is left out." },
        ],
      },
      {
        id: "ab-test",
        title: "Campaign Test (A/B)",
        path: "Campaign Tools → Campaign Test (A/B)",
        isNew: true,
        intro: "Send two versions to a few people. The better one goes to everyone else by itself.",
        blocks: [
          { type: "steps", items: ["Save two campaigns with the same people, one for each version.", "Choose both, and how many people are in the test.", "Choose what counts: most people **read** it, **answer** it or **click** the link.", "AllChat sends the better version to the rest."] },
          { type: "tip", text: "A test needs at least 20 people." },
        ],
      },
      {
        id: "link-shortener",
        title: "Link Shortener",
        path: "Campaign Tools → Link Shortener",
        isNew: true,
        intro: "Make a long link short and see how many people open it.",
        blocks: [
          { type: "list", items: ["Choose your own ending if you like.", "See all clicks and the clicks of the last 7 days."] },
        ],
      },
      {
        id: "drip-campaigns",
        title: "Create a Drip Campaign",
        path: "Drip Campaigns → Create Drip Campaign",
        intro: "A drip campaign sends a sequence of messages over time to each enrolled contact, for example a welcome message today, a case study in two days and an offer on day five.",
        blocks: [
          {
            type: "steps",
            items: [
              "Name the drip and choose the sending number.",
              "Add steps. Each step is an approved **template** or a **text** message.",
              "Set each step's delay in **minutes, hours or days**. For day delays you can also set a send time (India time).",
              "Enrol contacts by **tag** or by uploading a spreadsheet. Use `{{name}}` and `{{phone}}` in variables.",
              "Activate the drip. You can pause, resume or stop it at any time in **Drip Campaigns → Drip Campaign List**.",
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
          { type: "p", text: "Contacts can also come from a **Google Sheet** link. New rows can be added to the drip by themselves." },
        ],
      },
      {
        id: "drip-reports",
        title: "Drip Reports",
        path: "Drip Campaigns → Drip Reports",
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
        isNew: true,
        intro: "Workflows are chatbots you build on a visual canvas. They start when a customer writes, or comments on your Facebook or Instagram post, and guide them with messages, buttons and actions.",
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
              ["Condition", "Check the contact, then follow Yes or No"],
              ["Business Hours", "One way when you are open, another when closed"],
              ["Random Split", "Send people down path A or B"],
              ["Go To", "Jump to another step or workflow"],
              ["Send Template", "Works outside the 24-hour window too"],
              ["Drip Campaign", "Start or stop a drip for this contact"],
              ["Remove Tag", "Take a tag off"],
              ["Add to Pipeline", "Save the contact as a lead"],
              ["Google Sheet", "Add a row to your sheet"],
              ["Webhook / API", "Call your own software and use its answer"],
              ["Raise a Ticket", "Ask the customer, then make a ticket"],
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
              "Save, try it in the test panel, then switch the workflow on.",
            ],
          },
          { type: "h", text: "Import & export" },
          { type: "p", text: "Export any workflow as a JSON file to back it up or copy it to another account, and import it again with one click." },
          { type: "h", text: "Test panel" },
          { type: "p", text: "Click **Test this workflow** and write like a customer. Nothing is sent to WhatsApp and nothing is charged. You can also act as if you are closed, or as if the customer does not answer." },
        ],
      },
      {
        id: "comment-to-message",
        title: "Comments & Messages on Facebook and Instagram",
        path: "Automation → Workflows",
        isNew: true,
        intro: "Start a workflow when someone comments on your post or sends you a message.",
        blocks: [
          { type: "steps", items: ["Create a workflow and choose the Facebook or Instagram trigger.", "Choose the posts and the words it listens for.", "Write an answer under the comment if you like. Everyone can see it.", "Add the private message and the next steps."] },
          { type: "warn", text: "Meta allows one private message for each comment. The next steps go out after the person answers, so end the first message with a question or a button." },
        ],
      },
      {
        id: "ai-agent",
        title: "AI Agent",
        path: "Automation → AI Agent",
        isNew: true,
        intro: "The AI Agent answers customer messages for you, day and night, using only the business information you give it.",
        blocks: [
          {
            type: "steps",
            items: [
              "Open **Automation → AI Agent** and create an agent.",
              "Give it a name, for example “Riya from Sharma Dental”, and choose the language and how it writes: **Professional**, **Friendly** or **Formal**.",
              "Fill in the business profile: name, support email, phone, website, opening hours and address.",
              "Write the knowledge base: products, prices, policies and common questions. **Use example structure** gives you a start.",
              "Choose where it answers, and write a welcome message and a fallback message. `[email]` in the fallback message is replaced with your support email.",
              "Save it, try it in the test chat, then activate it. Only one agent can be active at a time.",
            ],
          },
          { type: "tip", text: "The AI Agent needs **AI tokens**. Without tokens it does not answer. See the next guide." },
          { type: "h", text: "Language" },
          { type: "p", text: "With **English**, the agent answers in the language and letters the customer uses, so a question in Hinglish gets a Hinglish answer. With **Hindi**, it always answers in Hindi." },
          { type: "h", text: "Your own prompt" },
          { type: "p", text: "Tell the agent in your own words how to behave, in up to 3,000 letters. This is optional, and a longer prompt uses more tokens with every answer." },
          { type: "h", text: "Teach it with a PDF or your website" },
          { type: "list", items: ["Save the agent first. Then upload a **PDF** of up to 15 MB, for example your price list.", "Add your **website**. The agent reads up to 15 pages.", "Write **Q:** and **A:** on separate lines for questions that need an exact answer.", "Leave a blank line between topics, so the agent finds the right part."] },
          { type: "p", text: "When the answer is not found at first in a big PDF or website, the agent reads more of it once and tries again." },
          { type: "h", text: "Where it answers" },
          { type: "p", text: "The agent can answer on **WhatsApp, Instagram and Facebook Messenger**. It answers messages that no workflow handles. Connect Instagram and Facebook first in **Social Media → Connected Accounts**." },
          { type: "h", text: "Voice notes" },
          { type: "p", text: "Turn on **Listen to voice notes**, and the agent writes down what the customer said and answers it. Listening counts 3 times in AI tokens." },
          { type: "h", text: "When a person should take over" },
          { type: "list", items: ["If the answer is not in your information, the agent sends your fallback message. It does not make up prices or policies.", "Stop the agent in one chat from **Live Chat** and answer yourself.", "To let customers book a slot, use the **Book Appointment** block in a workflow. The AI Agent does not book by itself."] },
        ],
      },
      {
        id: "ai-tokens",
        title: "AI Tokens",
        path: "Settings → Billing → AI tokens",
        isNew: true,
        intro: "AI tokens pay for the AI in AllChat. You buy them from your balance and need no AI key of your own.",
        blocks: [
          { type: "cards", items: [["Input tokens", "What the AI reads: the question and your information"], ["Output tokens", "What the AI writes: its answers"]] },
          { type: "h", text: "Buy tokens" },
          { type: "steps", items: ["Open **Settings → Billing** and go to **AI tokens**.", "Enter an amount of **₹500** or more. It is taken from your balance.", "Check how many tokens you get and about how many replies they are enough for, then click **Buy tokens**."] },
          { type: "table", head: ["Amount", "Input tokens", "Output tokens", "Enough for about"], rows: [["₹500", "45 lakh", "5 lakh", "2,400 to 6,400 text replies"], ["₹1,000", "90 lakh", "10 lakh", "4,900 to 12,800 text replies"]] },
          { type: "p", text: "The number of replies is an estimate. Long business information, long answers and Hindi use more tokens." },
          { type: "warn", text: "Tokens can't be changed back into balance." },
          { type: "h", text: "What uses tokens" },
          { type: "list", items: ["Answers of the AI Agent, also in the test chat.", "The AI help while you write in Live Chat.", "Voice notes: listening counts 3 times.", "Reading more of a big PDF or website: about 3 to 4 times more for that answer."] },
          { type: "h", text: "When tokens run out" },
          { type: "p", text: "The AI stops as soon as the input or the output tokens are finished, and starts again when you buy more. You get an alert when they are low and when they are finished. The tokens you have left are shown in the top bar and on the AI Agent page." },
          { type: "tip", text: "Can't buy tokens? Ask the owner of the main account." },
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
        path: "Customers → Opted-Out Numbers",
        intro: "Numbers that asked not to be contacted are stored here and skipped by campaigns and drips.",
        blocks: [{ type: "list", items: ["Add numbers manually.", "Customers who write **STOP** are added by themselves.", "Collect them automatically with the workflow **Opt-out** block.", "Remove a number if the customer opts back in."] }],
      },
    ],
  },
  {
    id: "commerce",
    title: "E-commerce & Sales",
    icon: "bag",
    articles: [
      {
        id: "ecommerce",
        title: "E-commerce Overview",
        path: "E-commerce",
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
        intro: "Connect your Meta Commerce catalogue so customers can browse products and place orders inside WhatsApp.",
        blocks: [{ type: "steps", items: ["Open **E-commerce → WhatsApp Shop**.", "Connect your Meta Commerce catalogue.", "Sync your AllChat products to it.", "Share the catalogue from chats, templates or workflows."] }],
      },
      {
        id: "orders",
        title: "Orders & Payments",
        path: "E-commerce → Orders",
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
      {
        id: "online-stores",
        title: "Shopify & WooCommerce",
        path: "E-commerce → Online Stores",
        isNew: true,
        intro: "Connect your online store and send order messages on WhatsApp by themselves.",
        blocks: [
          { type: "cards", items: [["Order confirmation", "Sent when an order comes in"], ["Cash on delivery check", "The customer confirms or cancels with a button"], ["Shipping updates", "Sent when you ship the order"], ["Cart reminder", "Sent when someone leaves without buying"]] },
          { type: "steps", items: ["Open **E-commerce → Online Stores** and connect Shopify or WooCommerce.", "Choose an approved template for each message.", "Send a test to your own number, then switch it on."] },
          { type: "tip", text: "Each message is charged from your balance like any template message. Customers who opted out are skipped." },
        ],
      },
      {
        id: "quotations",
        title: "Quotations",
        path: "Sales & Reviews → Quotations",
        isNew: true,
        intro: "Send prices that the customer can accept and pay in the chat.",
        blocks: [
          { type: "steps", items: ["In Live Chat, click **Quotation** and add the items and prices.", "The customer accepts it in the chat and gets a payment link.", "See all quotations under **Sales & Reviews → Quotations**."] },
        ],
      },
      {
        id: "loyalty-points",
        title: "Loyalty Points",
        path: "Sales & Reviews → Loyalty Points",
        isNew: true,
        intro: "Customers collect points when they buy, and use them for money off.",
        blocks: [
          { type: "list", items: ["Set how many points a customer gets and what they are worth.", "Give points by themselves for paid orders and payment links, or by hand."] },
        ],
      },
      {
        id: "qr-generator",
        title: "QR Generator",
        path: "QR Codes → QR Generator",
        isNew: true,
        intro: "Make QR codes with your own colours, logo and frame.",
        blocks: [
          { type: "chips", items: ["Links", "WhatsApp", "UPI payment", "Wi-Fi", "Contact card", "Many codes at once"] },
        ],
      },
      {
        id: "smart-qr",
        title: "Smart QR & Stamp Cards",
        path: "QR Codes → Create Smart QR",
        isNew: true,
        intro: "One QR code for your shop that opens a page with all your links. You can change the page later, and the printed QR stays the same.",
        blocks: [
          { type: "list", items: ["Add WhatsApp, Instagram, Google reviews, your menu, UPI and more.", "Turn on a **stamp card** with a reward, to bring customers back.", "Add a **gift wheel** that customers can spin.", "See scans, customers and stamps under **QR Codes → Smart QR List**."] },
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
        intro: "See follow-ups and events on a calendar and never miss a call-back.",
        blocks: [{ type: "list", items: ["Add a follow-up reminder from a chat or lead.", "View all follow-ups and events in **Leads → Calendar**.", "Get reminders in the dashboard's Reminder Center."] }],
      },
      {
        id: "appointments",
        title: "Appointments",
        path: "Appointments",
        intro: "Customers book a date and slot inside WhatsApp, through a workflow's Book Appointment block. AllChat sends reminders automatically.",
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
    title: "Customers, Forms & Sheets",
    icon: "sheet",
    articles: [
      {
        id: "all-contacts",
        title: "All Contacts",
        path: "Customers → All Contacts",
        isNew: true,
        intro: "Everyone who has messaged you or was added by you.",
        blocks: [
          { type: "list", items: ["Import an Excel or CSV file with Name, Phone, Email, Tags and your own fields.", "Add **custom fields**, like City or Budget, and use them in messages.", "**Merge duplicates** when the same number was saved in different ways.", "Edit, tag and export your contacts."] },
        ],
      },
      {
        id: "segments",
        title: "Segments",
        path: "Segments → Create Segment",
        isNew: true,
        intro: "Groups of contacts made with conditions, like everyone who replied in the last 7 days but has no order. They update by themselves.",
        blocks: [
          { type: "steps", items: ["Choose who to start with: all contacts, a file or other segments.", "Add your conditions.", "Save it, then pick it in a campaign under **Load from segment**. All your groups are in **Segments → Segment List**."] },
        ],
      },
      {
        id: "forms",
        title: "WhatsApp Forms",
        path: "Flows & Forms → Create Form",
        intro: "Forms ask customers questions in the chat, one at a time or all at once.",
        blocks: [
          { type: "steps", items: ["Name the form and add fields: text, email, number, long text, single choice or checkbox.", "Write the completion message shown after submission.", "Optionally set a reminder for customers who stop half-way.", "Send it with a workflow **Form Action**.", "Review answers in **Form Responses**."] },
          { type: "tip", text: "Switch on **Open as a real form inside WhatsApp** and the customer fills in everything at once, with up to 20 questions. Your WhatsApp account must be verified by Meta for this." },
        ],
      },
      {
        id: "form-responses",
        title: "Form Responses",
        path: "Flows & Forms → Form Responses",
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
              "Save the configuration and set a sync timer to fetch new rows automatically. Your saved settings are in **Sheets → Sheet Configurations**.",
              "Create a sheet campaign in **Sheets → Create Campaign** using that configuration.",
              "Track results in **Sheets → Campaign List** and the synced report tab.",
            ],
          },
        ],
      },
      {
        id: "sheet-reports",
        title: "Sheet Reports",
        path: "Sheets → Sheet Reports",
        intro: "Campaign results can be written to Google Sheets for sharing and analysis.",
        blocks: [{ type: "list", items: ["Open the campaign's report sheet.", "Create or update report tabs.", "Keep campaign-level and message-level data in sync.", "Share the sheet with your team."] }],
      },
    ],
  },
  {
    id: "social",
    title: "Social Media & Ads",
    icon: "share",
    articles: [
      {
        id: "connected-accounts",
        title: "Connect Facebook & Instagram",
        path: "Social Media → Connected Accounts",
        isNew: true,
        intro: "Connect your Facebook Pages, Instagram accounts and ad accounts.",
        blocks: [
          { type: "steps", items: ["Open **Social Media → Connected Accounts** and log in with Facebook.", "Choose your Pages and Instagram accounts.", "Choose what your team members may do."] },
          { type: "tip", text: "Only the account owner can connect. The Facebook login lasts 60 days. After that, connect again to keep your ads working here." },
        ],
      },
      {
        id: "social-posts",
        title: "Posts & Content Calendar",
        path: "Social Media → Create Post",
        isNew: true,
        intro: "Write once and publish on Facebook and Instagram, now or later.",
        blocks: [
          { type: "chips", items: ["Photo", "Carousel", "Video", "Reel", "Story"] },
          { type: "list", items: ["Save hashtag sets and add a first comment.", "See scheduled posts, published posts and drafts in **Social Media → Content Calendar**.", "Show a good post to more people as an ad."] },
        ],
      },
      {
        id: "social-inbox",
        title: "Social Inbox & Comments",
        path: "Social Media → Social Inbox",
        isNew: true,
        intro: "Messenger and Instagram direct messages from all your accounts, in one place.",
        blocks: [
          { type: "list", items: ["Read and answer private messages in **Social Inbox**.", "Read, answer, hide or delete comments in **Social Media → Comments**.", "Send a person one private message for their comment, within 7 days."] },
        ],
      },
      {
        id: "social-insights",
        title: "Social Insights",
        path: "Social Media → Social Insights",
        isNew: true,
        intro: "See how your Pages and Instagram accounts are growing, and which posts worked best.",
        blocks: [
          { type: "list", items: ["Choose an account and a time.", "Compare your posts by likes, comments and shares."] },
        ],
      },
      {
        id: "telegram",
        title: "Telegram Inbox",
        path: "Telegram → Bot Settings",
        isNew: true,
        intro: "Answer your Telegram customers in AllChat.",
        blocks: [
          { type: "steps", items: ["In Telegram, open **@BotFather** and create a bot. Its username must end in “bot”.", "Copy the token and paste it in **Telegram → Bot Settings**.", "Write a welcome message and share your bot link or QR code.", "Answer the chats in **Telegram → Telegram Inbox**."] },
        ],
      },
      {
        id: "telegram-broadcasts",
        title: "Telegram Broadcasts",
        path: "Telegram → Telegram Broadcasts",
        isNew: true,
        intro: "Send one message to everyone who has started your bot.",
        blocks: [
          { type: "list", items: ["Save drafts, schedule a message and add buttons.", "Change a message after it was sent.", "See who got it and who replied in **Telegram → Broadcast Reports**."] },
        ],
      },
      {
        id: "meta-ads",
        title: "Meta Ads",
        path: "Meta Ads → Create Ad Campaign",
        isNew: true,
        intro: "Make and follow Facebook and Instagram ads.",
        blocks: [
          { type: "steps", items: ["Choose a goal: visits, leads, messages, likes and comments, or reach.", "Choose the places, the people and the budget.", "Add your photo or video and the text.", "Check it and turn it on."] },
          { type: "tip", text: "A new campaign is created **paused**. Nothing is spent until you turn it on. Meta charges your own ad account, not your AllChat balance." },
          { type: "list", items: ["Turn ads on or off and change budgets in **Meta Ads → Ad Campaigns**.", "See spending, reach and results in **Ad Performance**.", "Set a spending limit in **Meta Ads → Billing & Payments**."] },
        ],
      },
      {
        id: "ad-to-sale",
        title: "Ad to Sale",
        path: "Meta Ads → Ad to Sale",
        isNew: true,
        intro: "See which Facebook or Instagram ad brought each WhatsApp chat, lead and order.",
        blocks: [
          { type: "p", text: "Run an ad that opens WhatsApp. When someone taps it and sends the first message, the chat appears here with its leads and orders." },
        ],
      },
      {
        id: "lead-ads",
        title: "Lead Ads",
        path: "Lead Ads → Lead Submissions",
        isNew: true,
        intro: "Everyone who filled in your Facebook or Instagram lead form, in one list.",
        blocks: [
          { type: "steps", items: ["Choose in **Lead Ads → Lead Forms** which pipeline stage each form uses.", "In **Lead Sync Settings**, choose what happens with a new lead: save it, tag it or share it in the team.", "Switch on the WhatsApp message to answer every new lead within seconds."] },
          { type: "tip", text: "You can also download leads that are already in Meta." },
        ],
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
        intro: "Give each team member their own login and control what they can do.",
        blocks: [
          { type: "steps", items: ["Open **Team → Users** and create a sub-user with a name, email and password.", "Choose which modules they can use.", "Set usage limits for tags, workflows, templates, test messages, campaigns, opt-in numbers and forms.", "Limits can be per day, per month, per year, lifetime total or unlimited."] },
          { type: "p", text: "Open any user to see their login details, account overview and how much of each resource they have used." },
          { type: "h", text: "WhatsApp numbers of your team" },
          { type: "p", text: "Choose whether your users connect their own number or only use the numbers you give them. You can also open the dashboard of a user without logging in as them." },
        ],
      },
      {
        id: "team-inbox",
        title: "Team Inbox",
        path: "Team → Team Inbox",
        intro: "An internal chat between you and your team. Customers never see it. Write to the whole team or to one person, and attach files.",
        blocks: [],
      },
      {
        id: "team-report",
        title: "Team Report",
        path: "Team → Team Report",
        isNew: true,
        intro: "See how many chats each person handles and how fast they answer.",
        blocks: [
          { type: "tip", text: "Only WhatsApp replies from Live Chat are counted, not campaigns, workflows or the AI Agent." },
        ],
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
              ["Shopify · WooCommerce", "Order messages, cash on delivery checks and cart reminders"],
              ["Google Calendar · Outlook · Google Meet · Zoom", "Appointments in your calendar, with a meeting link"],
              ["Google Contacts · Google Drive", "Your contacts and files"],
              ["Google Ads Lead Forms", "Leads from your Google ads"],
              ["Slack · Microsoft Teams", "Alerts for your team"],
              ["Excel / CSV", "Audience uploads"],
              ["AllChat Forms · Google Forms · Typeform · Jotform", "Turn submissions into contacts and messages"],
              ["Zapier · Make · Pabbly · n8n", "Connect thousands of apps without code"],
              ["Outgoing Webhooks", "Send AllChat events to your server"],
              ["AllChat REST API", "Use AllChat from your own software (switched on by our team)"],
            ],
          },
          { type: "tip", text: "Facebook and Instagram are connected under **Social Media → Connected Accounts**. Apps that are not ready yet are shown under **Coming soon**, and you can ask for them there." },
        ],
      },
      {
        id: "rest-api",
        title: "REST API",
        path: "Integrations → AllChat REST API",
        isNew: true,
        intro: "Use AllChat from your own software: messages, templates, flows, campaigns, contacts, the shop, social media, ads and more, with one key.",
        blocks: [
          { type: "h", text: "Get access" },
          { type: "p", text: "The REST API is switched on for each account by the AllChat team. Please contact us to get it. After that you find it in **Integrations → AllChat REST API**, with the full list of addresses." },
          { type: "h", text: "Your key" },
          { type: "p", text: "Keys start with `ac_live_`. Send yours as `Authorization: Bearer <key>` or in the `X-API-Key` header. You choose a password when you make a key, and with it you can see the key again later. A key works from **every IP address**, so keep it on your server and never in a website or an app. You can turn a key off at any time." },
          { type: "h", text: "Main addresses" },
          {
            type: "table",
            head: ["Method", "Endpoint", "Purpose"],
            rows: [
              ["POST", "/api/v1/messages", "Send a template or a text message"],
              ["GET", "/api/v1/contacts", "List contacts (tag, search, page, limit)"],
              ["POST", "/api/v1/contacts", "Create or update a contact"],
              ["GET", "/api/v1/templates", "List your templates"],
              ["GET", "/api/v1/me", "Check the key and see your numbers"],
              ["POST", "/api/v1/connect-link", "Get a link to connect a WhatsApp number with Meta"],
              ["POST", "/api/v1/media", "Upload a photo, video, audio or file"],
              ["POST", "/api/v1/templates", "Send a new template to Meta"],
              ["POST", "/api/v1/flows", "Make a WhatsApp flow"],
              ["POST", "/api/v1/campaigns", "Save or schedule a campaign"],
              ["POST", "/api/v1/customers", "Add your own customer"],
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
              ["403", "Not part of your plan, or this key may not use it"],
              ["402", "Not enough balance"],
              ["404", "Template not found or not approved"],
              ["422", "Phone number missing or invalid"],
            ],
          },
          { type: "tip", text: "Include the country code in every phone number. If you leave it out, 91 (India) is assumed; pass countryCode to change it." },
        ],
      },
      {
        id: "api-connect-meta",
        title: "API: Connect with Meta",
        path: "REST API",
        isNew: true,
        intro: "Let someone connect their WhatsApp number without an AllChat login.",
        blocks: [
          { type: "steps", items: ["Call `POST /api/v1/connect-link`. The answer has a link that works for 7 days.", "Open the link, or put it behind a button in your own dashboard.", "The person clicks **Connect with Meta** and chooses their number.", "AllChat sets the number up. `GET /api/v1/numbers` then shows it."] },
          { type: "code", title: "Get the link", lang: "bash", code: "curl -X POST https://app.allchat.in/api/v1/connect-link \\\n  -H \"Authorization: Bearer ac_live_xxxxxxxx\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{ \"back\": \"https://your-site.com/whatsapp-done\" }'" },
          { type: "p", text: "`back` is where the person goes afterwards. You can leave it out." },
        ],
      },
      {
        id: "api-customers",
        title: "API: Your Own Customers",
        path: "REST API",
        isNew: true,
        intro: "Build your own dashboard on top of AllChat and manage many customers with one key.",
        blocks: [
          { type: "p", text: "Ask us for a key that may have its own customers. With it you can add customers and set their balance, prices, limits and plan under `/api/v1/customers`." },
          { type: "code", title: "Add a customer", lang: "bash", code: "curl -X POST https://app.allchat.in/api/v1/customers \\\n  -H \"Authorization: Bearer ac_live_xxxxxxxx\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{ \"name\": \"asha-traders\", \"password\": \"at least 8 letters\" }'" },
          { type: "p", text: "To do something for one customer, send the same calls as always and add the header `X-Customer-Id`." },
          { type: "code", title: "Send a message for a customer", lang: "bash", code: "curl -X POST https://app.allchat.in/api/v1/messages \\\n  -H \"Authorization: Bearer ac_live_xxxxxxxx\" \\\n  -H \"X-Customer-Id: CUSTOMER_ID\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{ \"to\": \"919876543210\", \"text\": \"Your order is ready\" }'" },
          { type: "tip", text: "Each customer connects their own number with the connect link above. Send `X-Customer-Id` with that call too." },
        ],
      },
      {
        id: "inbound-webhooks",
        title: "Inbound Webhooks (Zapier, Make, Forms)",
        path: "Integrations",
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
        intro: "WhatsApp messaging charges are deducted from your AllChat balance. You also buy AI tokens from it.",
        blocks: [
          { type: "cards", items: [["Available", "Your current usable balance"], ["Recharged", "Total amount added"], ["Spent", "Total amount used for messages"]] },
          { type: "p", text: "Charges depend on the template category and the destination country, following Meta's pricing." },
        ],
      },
      {
        id: "add-balance",
        title: "Add Balance",
        path: "Settings → Billing",
        isNew: true,
        intro: "Pay by UPI, card or net banking. The balance is added at once.",
        blocks: [
          { type: "steps", items: ["Open **Settings → Billing** and type the amount.", "Add a coupon code if you have one.", "Fill in the name and state for the bill, then pay.", "Download your GST bill on the same page."] },
          { type: "tip", text: "If a payment is still being checked by the bank, please do not pay again. The balance is added by itself in a few minutes." },
        ],
      },
      {
        id: "plan",
        title: "Plan & Auto-pay",
        path: "Settings → Plan",
        isNew: true,
        intro: "See your plan, renew it or change it.",
        blocks: [
          { type: "list", items: ["Unused days of your plan are counted when you change it.", "Turn on **auto-pay** to renew by itself, and turn it off again at any time.", "You get a reminder 15, 7, 3 and 1 days before the plan ends."] },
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
        blocks: [{ type: "list", items: ["Connect or reconnect WhatsApp numbers.", "Update your business details.", "See your plan, add balance and download bills.", "Choose your alerts.", "Change your password and read the terms."] }],
      },
      {
        id: "alerts",
        title: "Alerts",
        path: "Settings → Alerts",
        isNew: true,
        intro: "Choose what you want to be told about.",
        blocks: [
          { type: "list", items: ["A customer writes: sound and pop-up on the website, and alerts in the phone app.", "Your balance is low.", "Your AI tokens are low or finished.", "Your WhatsApp number or a template has a problem.", "Your plan ends soon."] },
          { type: "p", text: "Balance, problem and plan alerts can also be sent to your WhatsApp." },
        ],
      },
      {
        id: "security",
        title: "Password & Two-Factor Login",
        path: "Settings → Security",
        isNew: true,
        intro: "Keep your account safe.",
        blocks: [
          { type: "list", items: ["Change your password. You log in again on every device.", "Add the **email address** of your login. If you forget your password, a code is sent to it.", "Turn on **two-factor authentication** with an authenticator app, and keep the recovery codes in a safe place."] },
        ],
      },
      {
        id: "delete-account",
        title: "Delete Your Account",
        path: "Settings → Security",
        isNew: true,
        intro: "You can delete your own account at any time.",
        blocks: [
          { type: "steps", items: ["Open **Settings → Security → Delete account**.", "Read what happens: campaigns, planned messages and auto-pay stop, and your API keys stop working.", "Type your account name to confirm."] },
          { type: "tip", text: "Your saved data is not erased at once. Contact support if you want all of it erased, or if you deleted the account by mistake." },
        ],
      },
    ],
  },
];
