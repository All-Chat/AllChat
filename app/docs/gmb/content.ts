/* Guides for AllChat GMB, shown on /docs/gmb. Same blocks as ../content.ts */
import type { Group } from "../content";

export const GMB_GROUPS: Group[] = [
  {
    id: "gmb-start",
    title: "Getting started",
    icon: "rocket",
    articles: [
      {
        id: "gmb-overview",
        title: "Welcome to AllChat GMB",
        intro: "AllChat GMB manages your Google Business Profile: the box with your name, stars and photos on Google Search and Google Maps. It is a separate dashboard from AllChat, at gmb.allchat.in.",
        blocks: [
          { type: "cards", items: [
            ["This business", "Details, reviews, posts, photos and products."],
            ["Customers", "Inbox, bookings, payments and feedback."],
            ["Grow", "Workflows, review poster, ads help and reports."],
            ["Be found", "Numbers, ranking, competitors and citations."],
          ] },
          { type: "tip", text: "Not sure how your business looks today? Use the free check on the **AllChat GMB** page. You need no account for it." },
        ],
      },
      {
        id: "gmb-quick-start",
        title: "Quick start",
        intro: "From a new account to your first answered review.",
        blocks: [
          { type: "steps", items: [
            "Open **gmb.allchat.in/signup**, choose a plan and make your account.",
            "Go to **Google accounts** and click the button to connect with Google.",
            "Choose which businesses you want to manage here.",
            "Open **Edit details** and check your phone number, address and opening hours.",
            "Open **Reviews** and answer the ones without an answer.",
          ] },
        ],
      },
      {
        id: "connect-google",
        title: "Connect Google",
        path: "Google accounts",
        intro: "You sign in on Google's own page. AllChat GMB never sees your Google password.",
        blocks: [
          { type: "steps", items: [
            "Open **Google accounts** and start the connection.",
            "Sign in with the Google account that manages your business.",
            "Tick the box that lets the app manage your business, and continue.",
            "Choose the businesses that should come to this site.",
          ] },
          { type: "warn", text: "If you forget to tick the box on Google's page, the connection works but no business can be managed. Connect again and tick it." },
        ],
      },
      {
        id: "add-business",
        title: "Add or remove a business",
        path: "My businesses",
        intro: "Add a business that is already on Google, or make a new one.",
        blocks: [
          { type: "list", items: [
            "**Already on Google:** choose it from your connected Google account.",
            "**New on Google:** fill in name, kind of business and address. Google then asks you to confirm that it is yours.",
            "**Remove only from this site:** your business stays on Google, and you can bring it back here.",
            "**Remove from Google:** this is for good, and works only when nobody else manages the business.",
          ] },
        ],
      },
    ],
  },
  {
    id: "gmb-business",
    title: "Your business",
    icon: "store",
    articles: [
      {
        id: "edit-details",
        title: "Edit details",
        path: "This business → Edit details",
        intro: "Change what people see on Google. Every part has its own save button.",
        blocks: [
          { type: "list", items: [
            "Name, address, phone numbers and website.",
            "Opening hours, holidays and other special days.",
            "Description, category and the areas you serve.",
            "Social media links, WhatsApp button and a map for your website.",
            "A food menu, when Google allows it for your kind of business.",
          ] },
          { type: "warn", text: "After a new name or address, Google may check or ask you to confirm the business again. It can take some days until people see the change." },
        ],
      },
      {
        id: "reviews",
        title: "Reviews",
        path: "This business → Reviews",
        intro: "Read and answer all your Google reviews. New ones show up at the bell.",
        blocks: [
          { type: "steps", items: ["Open **Reviews** and show the ones without an answer.", "Use a **ready answer**, let AI write one, or write your own.", "Check the text and send it to Google."] },
          { type: "list", items: ["AI answers need your own Gemini or OpenAI key in **Settings → AI**.", "**Staff names** shows who is mentioned in your reviews.", "**Other sites** shows your stars outside Google, when Google finds them.", "Turn a good review into a picture for your social media."] },
          { type: "tip", text: "Answer unhappy customers first. Say sorry, offer to make it right, and never share private details." },
        ],
      },
      {
        id: "posts",
        title: "Posts and photos",
        path: "This business → Posts",
        intro: "Tell people about news and offers right on Google.",
        blocks: [
          { type: "list", items: ["Write a post with a photo and a button.", "Offers can have a first day, a last day and rules.", "Choose **Send later**, and see all posts in the **Calendar**.", "Add real photos of your place, team and work in **Photos**."] },
        ],
      },
      {
        id: "gmb-products",
        title: "Products and services",
        path: "This business → Products and services",
        intro: "Show what you offer and what it costs.",
        blocks: [{ type: "list", items: ["**Services** go straight to your Google profile.", "**Products** are kept in AllChat GMB and can go out as posts, because Google lets no other app change its product list."] }],
      },
      {
        id: "change-alarm",
        title: "Change alarm, people and many at once",
        path: "This business",
        intro: "Keep control of your details, for one shop or many.",
        blocks: [
          { type: "cards", items: [
            ["Change alarm", "Looks once an hour, and tells you when another person or Google changed your details."],
            ["People", "See and choose who may manage the business on Google."],
            ["Change many at once", "Set the same holiday or details for several businesses."],
          ] },
        ],
      },
    ],
  },
  {
    id: "gmb-customers",
    title: "Your customers",
    icon: "users",
    articles: [
      {
        id: "gmb-inbox",
        title: "Inbox, customers and feedback",
        path: "Customers",
        intro: "Messages from your feedback form, your bookings and other apps come together with reviews that wait for an answer.",
        blocks: [
          { type: "list", items: ["**Customers** keeps names, phone numbers, notes and tags. People can be added by themselves when they book, pay or write.", "**Feedback form** is a page where people write to you. It shows everybody the way to a Google review."] },
          { type: "warn", text: "Google does not allow asking only happy customers for reviews. Ask everybody the same way, and never give a gift for a review." },
        ],
      },
      {
        id: "gmb-bookings",
        title: "Bookings and reminders",
        path: "Customers → Bookings",
        intro: "Use the booking page of AllChat GMB or your own link, and add the Book button to your Google profile.",
        blocks: [
          { type: "steps", items: ["Open **Bookings** and choose the kind: appointment, online appointment or restaurant table.", "Set your days, times, days off and how many people can book the same time.", "Choose if people pay when they book.", "Switch it on and share your page."] },
          { type: "tip", text: "Reminders go out by WhatsApp or email, between 1 and 48 hours before. WhatsApp needs your AllChat key in **Integrations**." },
        ],
      },
      {
        id: "gmb-payments",
        title: "Payments",
        path: "Customers → Payments",
        intro: "Send payment links, and take money when people book.",
        blocks: [{ type: "p", text: "Connect your own Razorpay account in **Integrations**. The money goes straight to you, not through AllChat." }],
      },
    ],
  },
  {
    id: "gmb-grow",
    title: "Grow",
    icon: "workflow",
    articles: [
      {
        id: "gmb-workflows",
        title: "Workflows",
        path: "Grow → Workflows",
        intro: "Let the routine work run by itself. Drag the steps into the picture and connect them.",
        blocks: [
          { type: "table", head: ["It can start when", "Example"], rows: [
            ["A new review comes in", "Every review with 4 or 5 stars"],
            ["A review has no answer", "After 2 days"],
            ["On a day and time", "Every Monday at 10:00"],
            ["Your rating falls", "When it goes under 4"],
            ["No post for some days", "After 10 days without a post"],
          ] },
          { type: "h", text: "Steps you can use" },
          { type: "chips", items: ["Answer the review", "Alert me", "Post on Google", "Wait", "Yes or no", "Send to another app"] },
          { type: "tip", text: "**Test** shows what would happen without sending anything. A workflow only counts reviews that come after you switch it on." },
        ],
      },
      {
        id: "more-reviews",
        title: "Get more reviews",
        path: "Grow",
        intro: "Make it easy for every customer to write a review.",
        blocks: [
          { type: "cards", items: [
            ["Improve my rating", "A list of what to do first, with messages to copy."],
            ["Review poster", "A QR code to print as a poster or as small cards."],
            ["Reviews on my website", "A code that shows your reviews on your own site."],
            ["Monthly report", "One page for each business and month, to print or save as PDF. Numbers that went up are green, numbers that went down are red."],
          ] },
        ],
      },
      {
        id: "advertise",
        title: "Advertise",
        path: "Grow → Advertise",
        intro: "Get ready texts and search words for a Google ad.",
        blocks: [
          { type: "list", items: ["Choose what the ad is for: your **website**, your **listing**, **calls**, or listing and calls together.", "Choose the search words, the area around your business and the amount for one day."] },
          { type: "p", text: "Copy them into your own Google Ads account. Where the direct connection is switched on, AllChat GMB can also make the ad for you. It is always made stopped, so nothing runs before you start it." },
          { type: "warn", text: "You pay Google directly for clicks on your ads. This is not part of your AllChat GMB plan." },
        ],
      },
    ],
  },
  {
    id: "gmb-found",
    title: "Be found",
    icon: "map",
    articles: [
      {
        id: "gmb-numbers",
        title: "Numbers",
        path: "Be found → Numbers",
        intro: "See how many people saw your business, called, asked for directions, opened your website or wrote to you.",
        blocks: [],
      },
      {
        id: "ranking",
        title: "Ranking and competitors",
        path: "Be found → Ranking",
        intro: "The map shows your place on Google Maps at different points around your business, for the words you choose.",
        blocks: [
          { type: "list", items: ["Add the words your customers use, for example “haircut near me”. Tap the ideas made for your kind of business, or paste up to 50 at once.", "Tap the map to open it in full page, and tap a point to see who is first there.", "Watch competitors, and get an alert when their reviews or stars change clearly.", "**Compare nearby** puts you next to similar businesses around you."] },
          { type: "warn", text: "Ranking, Compare nearby and citation checks share one monthly number of Google Maps searches. A map with 9 points uses 9 of them." },
        ],
      },
      {
        id: "citations",
        title: "Citations, website and AI search",
        path: "Be found",
        intro: "Check the other places where people and search engines find you.",
        blocks: [
          { type: "cards", items: [
            ["Citations", "Other sites that should list you. Use exactly the same name, address and phone everywhere. Details that differ are named, with what to fix."],
            ["Website check", "Opens your website like a visitor, and looks if Google can understand it."],
            ["AI search", "Asks an AI like a new customer would, and looks if your business is named. Needs your own AI key."],
          ] },
        ],
      },
    ],
  },
  {
    id: "gmb-account",
    title: "Account",
    icon: "wallet",
    articles: [
      {
        id: "gmb-integrations",
        title: "Integrations",
        path: "Account → Integrations",
        intro: "Connect the tools you already use.",
        blocks: [
          { type: "cards", items: [
            ["Razorpay", "Payment links and paid bookings, on your own account."],
            ["AllChat", "Reminders and answers on WhatsApp, with your AllChat key."],
            ["Other apps", "Bring messages from a website form, n8n or Zapier into the inbox."],
          ] },
        ],
      },
      {
        id: "gmb-billing",
        title: "Team, plans and billing",
        path: "Account → Settings",
        intro: "Add your team, choose a plan and find your bills.",
        blocks: [
          { type: "list", items: ["Add people in **Team**.", "Buy a plan or credits and download bills in **Settings → Billing**.", "When a plan or the free days end, only the plans page opens. Your data stays, and everything works again after you pay.", "You can install the app on your phone or computer from the menu at the top right.", "You can delete your account in **Settings → Details**."] },
          { type: "warn", text: "Workflows, booking pages and forms also stop when your plan ends." },
          { type: "tip", text: "Forgot your password? Write to us on the contact page, and we set a new one." },
        ],
      },
    ],
  },
];
