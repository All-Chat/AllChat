import {
  Send,
  Bot,
  MessagesSquare,
  Workflow,
  FileText,
  LineChart,
  Link as LinkIcon,
  Upload,
  LayoutDashboard,
  type LucideIcon,
} from 'lucide-react';

export const WHATSAPP_NUMBER_URL = 'https://wa.me/919896052535';

export const WHATSAPP_PATH =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.608.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';

export interface FAQItem {
  q: string;
  a: string;
}

export const faqItems: FAQItem[] = [
  {
    q: 'Is AllChat an official WhatsApp API provider?',
    a: 'Yes. AllChat works with the official Meta WhatsApp Business Platform.',
  },
  {
    q: 'Can I use my existing WhatsApp Business number?',
    a: 'Yes, in most cases your existing business number can be migrated to the API.',
  },
  {
    q: 'Does AllChat support multiple team members?',
    a: 'Yes. Multiple agents can manage customer conversations simultaneously.',
  },
  {
    q: 'Can I automate replies?',
    a: 'Absolutely. Build AI-powered workflows, welcome messages, lead qualification and support automation.',
  },
];

export interface Highlight {
  icon: LucideIcon;
  tag: string;
  title: string;
  desc: string;
  tone: 'dark' | 'light' | 'green';
}

export const highlights: Highlight[] = [
  { icon: Send, tag: 'Campaigns', title: 'Bulk Messaging', desc: 'Send personalized campaigns with images, videos, PDFs and buttons.', tone: 'dark' },
  { icon: Bot, tag: 'AI', title: 'AI WhatsApp Bot', desc: 'Automate FAQs, lead qualification and customer support 24×7.', tone: 'green' },
  { icon: MessagesSquare, tag: 'Team', title: 'Multi-Agent Live Chat', desc: 'Assign conversations to team members and collaborate efficiently.', tone: 'light' },
  { icon: Workflow, tag: 'Automation', title: 'Automation Workflows', desc: 'Trigger messages from forms, CRM, websites and Google Sheets.', tone: 'dark' },
  { icon: FileText, tag: 'Templates', title: 'Template Management', desc: 'Create and manage Meta-approved WhatsApp templates easily.', tone: 'light' },
  { icon: LineChart, tag: 'Analytics', title: 'Campaign Reports', desc: 'Track delivery, read rate, click rate and customer responses in real time.', tone: 'green' },
];

export interface Step {
  num: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  tags: string[];
}

export const steps: Step[] = [
  { num: '01', title: 'Connect', desc: 'Link your WhatsApp Business account using Meta Embedded Signup.', icon: LinkIcon, tags: ['Meta Embedded Signup'] },
  { num: '02', title: 'Import', desc: 'Add contacts from Excel, Google Sheets, CRM or APIs.', icon: Upload, tags: ['Excel', 'Google Sheets', 'CRM', 'APIs'] },
  { num: '03', title: 'Engage', desc: 'Send campaigns, automate replies and manage conversations from one dashboard.', icon: LayoutDashboard, tags: ['One Unified Dashboard'] },
];

export const testimonials = [
  {
    name: 'Sameer Sir',
    role: 'Berkeley Motors',
    message:
      "Ever since we implemented AllChat at Berkeley Motors, our customer response time has dropped to seconds. The AI bot schedules test drives at 2 AM while we sleep. It's like having a night shift sales team without the overhead.",
  },
  {
    name: 'Vikas ji',
    role: 'Tata Motors',
    message:
      "At Tata Motors, handling bulk inquiries during new launches used to crash our standard WhatsApp. AllChat's official API setup meant we handled over 5,000 messages on launch day without a single delivery failure.",
  },
  {
    name: 'Rajesh Sharma',
    role: 'Jawa Ambala',
    message:
      "For a premium brand like Jawa, customer experience is everything. AllChat's shared inbox lets our floor managers and service team stay on the same page. Automated service reminders have reduced our no-shows by 60%.",
  },
  {
    name: 'Rohit Jindal',
    role: 'Automobile Dealer',
    message:
      'Managing walk-in follow-ups was a mess of spreadsheets. Now, AllChat automatically follows up with showroom visitors after 3 days. We saw a 25% bump in conversion rates in the first quarter itself.',
  },
  {
    name: 'Prince Tripathi',
    role: 'Multi-Branch Dealer',
    message:
      "I run multiple dealerships and keeping track of leads across locations was tough. The CRM integration automatically routes WhatsApp leads to the nearest branch manager instantly. It's completely changed how we operate.",
  },
];

export interface Plan {
  name: string;
  price: string;
  period: string;
  alt?: string;
  tagline: string;
  intro?: string;
  features: string[];
  bestFor: string;
  notes: string[];
  featured?: boolean;
}

export const plans: Plan[] = [
  {
    name: 'Basic',
    price: '₹5,999',
    period: '/year',
    tagline: 'For businesses getting started',
    features: [
      'WhatsApp Business API setup',
      '1 WhatsApp number',
      'WhatsApp live chat',
      'WhatsApp templates',
      'Basic campaign sending',
      'Prepaid WhatsApp wallet',
      'Delivery / Read / Reply tracking',
      'Email support',
    ],
    bestFor: 'Small businesses & testing',
    notes: ['Meta WhatsApp messaging charges are applicable separately.'],
  },
  {
    name: 'Growth',
    price: '₹12,000',
    period: '/year',
    alt: '₹7,200 / 6 months · ₹4,500 / quarter',
    tagline: 'For businesses ready to generate leads',
    intro: 'Everything in Basic, plus:',
    features: [
      '1 WhatsApp number',
      'Bulk WhatsApp Campaigns',
      'Campaign scheduling',
      '5 Tags',
      '5 Automation flows',
      'Campaign reports',
      'Higher campaign speed',
      'Exportable reports',
      'Priority support',
    ],
    bestFor: 'Dealers, D2C brands, agencies & growing businesses',
    notes: [],
    featured: true,
  },
  {
    name: 'Pro',
    price: '₹30,000',
    period: '/year',
    alt: '₹16,800 / 6 months · ₹9,000 / quarter',
    tagline: 'For teams that want complete WhatsApp automation',
    intro: 'Everything in Growth, plus:',
    features: [
      '5 Members',
      'Advanced workflows',
      'Worker/queue based campaign processing',
      'High-volume campaigns',
      'Advanced campaign analytics',
      'Advanced reports',
      'Role-based team access',
      'Priority support on call',
      'Google Sheets integration',
      'Campaigns with live data in Google Sheets',
      'Chat transfer to another user',
    ],
    bestFor: 'Automobile dealers, education, real estate, D2C, enterprises & marketing agencies',
    notes: ['Extra WhatsApp number: ₹1,000 per number'],
  },
];

export const comparisonFeatures: string[] = [
  'Official WhatsApp API',
  'AI Chatbot',
  'Bulk Campaigns',
  'Shared Team Inbox',
  'Automation Flows',
  'CRM Integration',
  'Live Analytics',
  'Meta Embedded Signup',
];
