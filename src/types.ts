export type NavigationSection =
  | 'welcome'
  | 'auth'
  | 'builder'
  | 'branding-video'
  | 'preview-3d'
  | 'publishing'
  | 'projects'
  | 'recent-chats'
  | 'deposit'
  | 'updates'
  | 'sell'
  | 'buy'
  | 'connectors'
  | 'caly-assistant';

export type PlatformType = 'web' | 'mobile' | 'hybrid';

export interface ProjectTheme {
  primary: string;
  accent: string;
  background: string;
  text: string;
  fontFamily: string;
}

export interface ProjectScreen {
  name: string;
  icon: string;
  description: string;
}

export interface ProjectBranding {
  logoConcept?: string;
  suggestedIcon?: string;
  customLogoSvg?: string;
  customLogoUrl?: string;
  brandColors?: string[];
  videoGenerated?: boolean;
  videoTitle?: string;
  videoDurationSeconds?: number;
  videoScenes?: VideoScene[];
}

export interface VideoScene {
  id: string;
  timestamp: string;
  title: string;
  script: string;
  visualCue: string;
  graphicStyle: string;
}

export interface ProjectDeployment {
  subdomain?: string;
  customDomain?: string;
  isDeployedWeb?: boolean;
  deployedWebUrl?: string;
  appStoreStatus?: 'not_submitted' | 'processing' | 'ready_for_review' | 'live';
  playStoreStatus?: 'not_submitted' | 'processing' | 'in_testing' | 'live';
  parallelPublishActive?: boolean;
  apkDownloadUrl?: string;
  ipaDownloadUrl?: string;
  desktopDmgUrl?: string;
  desktopExeUrl?: string;
  version: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  platform: PlatformType;
  prompt: string;
  promptHistory: { role: 'user' | 'assistant'; content: string; timestamp: number }[];
  theme: ProjectTheme;
  features: string[];
  screens: ProjectScreen[];
  previewHtml: string;
  reactCode: string;
  branding: ProjectBranding;
  deployment: ProjectDeployment;
  createdAt: number;
  updatedAt: number;
  isDirty?: boolean;
  forSale?: {
    isListed: boolean;
    price: number;
    recipientEmail?: string;
    marketplaceId?: string;
  };
}

export interface ChatSession {
  id: string;
  projectId?: string;
  projectTitle: string;
  initialPrompt: string;
  lastMessage: string;
  timestamp: number;
  messageCount: number;
  platform: PlatformType;
}

export interface DepositAccount {
  balance: number;
  pendingBalance: number;
  currency: string;
  paypalEmail: string;
  bankDetails: {
    accountHolder: string;
    bankName: string;
    accountNumber: string;
    swiftBic: string;
    country: string;
  };
  transactions: DepositTransaction[];
}

export interface DepositTransaction {
  id: string;
  type: 'sale_payout' | 'withdrawal' | 'marketplace_royalty';
  amount: number;
  title: string;
  buyerEmail?: string;
  status: 'completed' | 'processing' | 'pending';
  date: string;
  method: 'PayPal' | 'Direct Bank Transfer' | 'Wise/SWIFT';
}

export type ExternalConnector = {
  id: string;
  name: string;
  category: 'AI API' | 'Database' | 'Payments' | 'Auth' | 'DevOps' | 'Custom Link';
  url: string;
  apiKey?: string;
  status: 'connected' | 'disconnected' | 'testing';
  lastPing?: string;
  icon: string;
};

export type ConnectorItem = ExternalConnector;

export type AppUpdateNotification = {
  id: string;
  projectId: string;
  projectTitle: string;
  appName?: string;
  platform: 'iOS App Store' | 'Google Play' | 'Web Edge' | 'All';
  type: 'compliance_warning' | 'framework_upgrade' | 'security_patch' | 'os_compatibility';
  severity: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  deadline?: string;
  daysRemaining: number;
  suggestedPrompt: string;
  suggestedPromptFix?: string;
  status: 'pending' | 'resolved';
};

export type AppUpdateItem = AppUpdateNotification;

export interface MarketplaceListing {
  id: string;
  projectId: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  platform: PlatformType;
  price: number;
  author?: string;
  sellerName?: string;
  sellerEmail?: string;
  rating: number;
  salesCount?: number;
  downloadsCount?: number;
  featured?: boolean;
  thumbnail?: string;
  previewThumbnail?: string;
  features?: string[];
  tags: string[];
  previewHtml?: string;
  projectData?: Project;
}

export interface CalySettings {
  enabled: boolean;
  wakeWordEnabled: boolean;
  voiceName: 'Kore' | 'Zephyr' | 'Puck' | 'Fenrir';
  speechSpeed: number;
  autoSpeakResponse: boolean;
  micPermissionGranted: boolean;
}

export interface UserAuth {
  isAuthenticated: boolean;
  user: {
    id: string;
    name: string;
    email: string;
    avatar: string;
    provider: 'google' | 'apple' | 'github' | 'microsoft' | 'facebook' | 'guest' | 'email';
    antiTamperToken: string;
    isVerified: boolean;
  } | null;
}
