import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import {
  NavigationSection,
  Project,
  ChatSession,
  DepositAccount,
  AppUpdateNotification,
  MarketplaceListing,
  ExternalConnector,
  CalySettings,
  UserAuth,
  PlatformType,
} from '../types';
import {
  INITIAL_PROJECTS,
  INITIAL_MARKETPLACE,
  INITIAL_UPDATES,
  INITIAL_CONNECTORS,
  INITIAL_RECENT_CHATS,
} from '../mockData';
import { generateAppWithAI, askCalyAssistant } from '../services/api';
import { studioAudio, selectBestClearVoice } from '../services/soundEffects';
import confetti from 'canvas-confetti';
import JSZip from 'jszip';

interface AppContextType {
  // Navigation & Routing
  activeSection: NavigationSection;
  setActiveSection: (section: NavigationSection) => void;
  navigateWithSaveCheck: (targetSection: NavigationSection) => void;

  // Save Dialog
  showSaveConfirmModal: boolean;
  setShowSaveConfirmModal: (show: boolean) => void;
  pendingNavigationTarget: NavigationSection | null;
  confirmSaveAndNavigate: () => void;
  discardAndNavigate: () => void;
  cancelNavigation: () => void;

  // Active Project & Projects
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (proj: Project | null) => void;
  createNewProject: (prompt?: string, platform?: PlatformType) => Promise<Project>;
  updateActiveProject: (updates: Partial<Project>) => void;
  saveActiveProject: () => void;
  deleteProject: (id: string) => void;
  duplicateProject: (id: string) => void;
  autoSaveStatus: 'saved' | 'saving' | 'dirty';

  // Creation Workflow Navigation
  workflowStep: number;
  setWorkflowStep: (step: number) => void;
  goToNextWorkflowStep: () => void;
  goToPrevWorkflowStep: () => void;

  // AI Prompt & Building
  isGeneratingApp: boolean;
  generateAppFromPrompt: (prompt: string, platform?: PlatformType) => Promise<void>;
  iterateProjectPrompt: (iterationPrompt: string) => Promise<void>;

  // Recent Chats (24h)
  recentChats: ChatSession[];
  addChatSession: (session: Omit<ChatSession, 'id' | 'timestamp'>) => void;
  deleteChatSession: (id: string) => void;

  // Deposit & Finance
  depositAccount: DepositAccount;
  requestWithdrawal: (amount: number, method: 'PayPal' | 'Direct Bank Transfer' | 'Wise/SWIFT') => boolean;
  updateBankDetails: (details: DepositAccount['bankDetails']) => void;
  updatePayPalEmail: (email: string) => void;

  // Updates & Maintenance
  appUpdates: AppUpdateNotification[];
  resolveAppUpdate: (updateId: string, customPrompt?: string) => void;

  // Marketplace Buy & Sell
  marketplace: MarketplaceListing[];
  marketplaceListings: MarketplaceListing[];
  sellProjectDirectly: (projectId: string, buyerEmail: string, price: number) => boolean;
  sellDirectToEmail: (projectId: string, buyerEmail: string, price: number) => boolean;
  listProjectOnMarketplace: (projectId: string, price: number, listingTitle?: string) => boolean;
  listProjectInMarketplace: (projectId: string, price: number, category?: string) => boolean;
  purchaseMarketplaceItem: (listingId: string) => boolean;
  buyMarketplaceListing: (listingId: string) => boolean;
  deployAppUpdate: (updateId: string) => void;
  requestPayout: (amount: number, method: 'paypal' | 'bank_transfer') => boolean;

  // External Connectors & Floating Drawer
  connectors: ExternalConnector[];
  addConnector: (conn: Omit<ExternalConnector, 'id'>) => void;
  toggleConnectorStatus: (id: string) => void;
  removeConnector: (id: string) => void;
  isConnectorDrawerOpen: boolean;
  setIsConnectorDrawerOpen: (open: boolean) => void;

  // Caly Voice Assistant
  calySettings: CalySettings;
  updateCalySettings: (updates: Partial<CalySettings>) => void;
  isCalyListening: boolean;
  setIsCalyListening: (listening: boolean) => void;
  calyTranscript: string;
  calyLastResponse: string;
  speakWithCaly: (text: string) => void;
  triggerCalyPrompt: (userSpeech: string) => Promise<void>;

  // Auth & Security & Access Guard
  auth: UserAuth;
  loginWithProvider: (provider: 'google' | 'apple' | 'github' | 'microsoft' | 'facebook') => void;
  loginWithCredentials: (email: string, password?: string) => Promise<boolean>;
  signUpWithCredentials: (name: string, email: string, password?: string) => Promise<boolean>;
  loginAsGuest: () => void;
  logout: () => void;
  authRedirectReason: string | null;
  setAuthRedirectReason: (reason: string | null) => void;
  pendingPrompt: { prompt: string; platform: PlatformType } | null;
  setPendingPrompt: (p: { prompt: string; platform: PlatformType } | null) => void;

  // Export Tools
  exportProjectZip: (project: Project) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEYS = {
  PROJECTS: 'nino_projects_v4',
  ACTIVE_PROJECT_ID: 'nino_active_proj_id_v4',
  DEPOSIT: 'nino_deposit_v4',
  RECENT_CHATS: 'nino_chats_v4',
  MARKETPLACE: 'nino_marketplace_v4',
  CONNECTORS: 'nino_connectors_v4',
  CALY_SETTINGS: 'nino_caly_v4',
  AUTH: 'nino_auth_v4',
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation
  const [activeSection, setActiveSection] = useState<NavigationSection>('welcome');
  const [pendingNavigationTarget, setPendingNavigationTarget] = useState<NavigationSection | null>(null);
  const [showSaveConfirmModal, setShowSaveConfirmModal] = useState(false);
  const [workflowStep, setWorkflowStep] = useState(1);

  // Projects - Zero mock data
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Storage parse error:', e);
    }
    return [];
  });

  const [activeProjectId, setActiveProjectId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_PROJECT_ID) || null;
    } catch (e) {
      return null;
    }
  });

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0] || null;

  const [autoSaveStatus, setAutoSaveStatus] = useState<'saved' | 'saving' | 'dirty'>('saved');
  const [isGeneratingApp, setIsGeneratingApp] = useState(false);

  // Recent Chats (24h)
  const [recentChats, setRecentChats] = useState<ChatSession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.RECENT_CHATS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  // Deposit Account
  const [depositAccount, setDepositAccount] = useState<DepositAccount>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DEPOSIT);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      balance: 0.0,
      pendingBalance: 0.0,
      currency: 'USD',
      paypalEmail: 'studioemark@gmail.com',
      bankDetails: {
        accountHolder: 'Studio Emark',
        bankName: 'Direct Bank Wire',
        accountNumber: '',
        swiftBic: '',
        country: 'United States',
      },
      transactions: [],
    };
  });

  // Updates & Notifications
  const [appUpdates, setAppUpdates] = useState<AppUpdateNotification[]>(() => {
    try {
      const saved = localStorage.getItem('nino_updates_v4');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  // Marketplace
  const [marketplace, setMarketplace] = useState<MarketplaceListing[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MARKETPLACE);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });

  // Connectors
  const [connectors, setConnectors] = useState<ExternalConnector[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CONNECTORS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return [];
  });
  const [isConnectorDrawerOpen, setIsConnectorDrawerOpen] = useState(false);

  // Caly Voice Assistant
  const [calySettings, setCalySettings] = useState<CalySettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CALY_SETTINGS);
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return {
      enabled: true,
      wakeWordEnabled: true,
      voiceName: 'Zephyr',
      speechSpeed: 1.0,
      autoSpeakResponse: true,
      micPermissionGranted: false,
    };
  });
  const [isCalyListening, setIsCalyListening] = useState(false);
  const [calyTranscript, setCalyTranscript] = useState('');
  const [calyLastResponse, setCalyLastResponse] = useState(
    'Hello! I am Caly, your Vision Bots AI assistant. What would you like to build today?'
  );

  // User Auth & Session Gate
  const [auth, setAuth] = useState<UserAuth>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.AUTH);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.isAuthenticated === 'boolean') {
          return parsed;
        }
      }
    } catch (e) {}
    return {
      isAuthenticated: false,
      user: null,
    };
  });

  const [authRedirectReason, setAuthRedirectReason] = useState<string | null>(null);
  const [pendingPrompt, setPendingPrompt] = useState<{ prompt: string; platform: PlatformType } | null>(null);

  // Persistence to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    if (activeProjectId) {
      localStorage.setItem(STORAGE_KEYS.ACTIVE_PROJECT_ID, activeProjectId);
    }
  }, [activeProjectId]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DEPOSIT, JSON.stringify(depositAccount));
  }, [depositAccount]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.RECENT_CHATS, JSON.stringify(recentChats));
  }, [recentChats]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MARKETPLACE, JSON.stringify(marketplace));
  }, [marketplace]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CONNECTORS, JSON.stringify(connectors));
  }, [connectors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CALY_SETTINGS, JSON.stringify(calySettings));
  }, [calySettings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(auth));
  }, [auth]);

  // Auto-save logic before browser unload
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (activeProject?.isDirty) {
        localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
        e.preventDefault();
        e.returnValue = 'You have unsaved changes in your active project. Nino has auto-saved them locally.';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [activeProject, projects]);

  // Save Guard & Mandatory Auth Navigation
  const navigateWithSaveCheck = useCallback(
    (targetSection: NavigationSection) => {
      if (activeSection === targetSection) return;

      // Force authentication check: If user is not authenticated and attempts to leave Welcome/Auth
      if (!auth.isAuthenticated && targetSection !== 'welcome' && targetSection !== 'auth') {
        const friendlySectionNames: Record<string, string> = {
          builder: 'Interactive App Builder',
          'branding-video': 'Branding Video & Logo Studio',
          'preview-3d': '3D Device Preview',
          publishing: 'Publish & Live Deploy',
          projects: 'Projects Library',
          'recent-chats': 'Recent Prompt Chats',
          deposit: 'Deposit & Financial Payouts',
          updates: 'App Store Updates & Compliance',
          sell: 'Sell Apps & Transfer',
          buy: 'Marketplace Catalog',
          connectors: 'External APIs & Connectors',
          'caly-assistant': 'Caly AI Voice Assistant',
        };
        const sectionName = friendlySectionNames[targetSection] || targetSection;
        setAuthRedirectReason(`Authentication Required: Please sign in or create an account to access ${sectionName}.`);
        setActiveSection('auth');
        return;
      }

      // If active project has unsaved edits and we're leaving the builder/branding/preview workflow
      if (
        activeProject?.isDirty &&
        ['builder', 'branding-video', 'preview-3d'].includes(activeSection) &&
        !['builder', 'branding-video', 'preview-3d', 'publishing'].includes(targetSection)
      ) {
        setPendingNavigationTarget(targetSection);
        setShowSaveConfirmModal(true);
      } else {
        setActiveSection(targetSection);
      }
    },
    [activeSection, activeProject, auth.isAuthenticated]
  );

  const confirmSaveAndNavigate = () => {
    if (activeProject) {
      saveActiveProject();
    }
    setShowSaveConfirmModal(false);
    if (pendingNavigationTarget) {
      setActiveSection(pendingNavigationTarget);
      setPendingNavigationTarget(null);
    }
  };

  const discardAndNavigate = () => {
    setShowSaveConfirmModal(false);
    if (pendingNavigationTarget) {
      setActiveSection(pendingNavigationTarget);
      setPendingNavigationTarget(null);
    }
  };

  const cancelNavigation = () => {
    setShowSaveConfirmModal(false);
    setPendingNavigationTarget(null);
  };

  // Workflow steps (1-6)
  const setStepFromSection = (sec: NavigationSection) => {
    const map: Record<string, number> = {
      welcome: 1,
      auth: 2,
      builder: 3,
      'branding-video': 4,
      'preview-3d': 5,
      publishing: 6,
    };
    if (map[sec]) setWorkflowStep(map[sec]);
  };

  const setSectionAndStep = (sec: NavigationSection) => {
    setActiveSection(sec);
    setStepFromSection(sec);
  };

  const goToNextWorkflowStep = () => {
    const flow: NavigationSection[] = ['welcome', 'auth', 'builder', 'branding-video', 'preview-3d', 'publishing'];
    const currIndex = flow.indexOf(activeSection as any);
    if (currIndex >= 0 && currIndex < flow.length - 1) {
      const nextSec = flow[currIndex + 1];
      setSectionAndStep(nextSec);
    }
  };

  const goToPrevWorkflowStep = () => {
    const flow: NavigationSection[] = ['welcome', 'auth', 'builder', 'branding-video', 'preview-3d', 'publishing'];
    const currIndex = flow.indexOf(activeSection as any);
    if (currIndex > 0) {
      const prevSec = flow[currIndex - 1];
      setSectionAndStep(prevSec);
    }
  };

  // Update active project
  const updateActiveProject = (updates: Partial<Project>) => {
    if (!activeProject) return;
    setAutoSaveStatus('dirty');
    setProjects((prev) =>
      prev.map((p) =>
        p.id === activeProject.id
          ? {
              ...p,
              ...updates,
              isDirty: true,
              updatedAt: Date.now(),
            }
          : p
      )
    );

    // Debounced auto-save effect
    setTimeout(() => {
      setAutoSaveStatus('saving');
      setTimeout(() => {
        setAutoSaveStatus('saved');
      }, 400);
    }, 1200);
  };

  const saveActiveProject = () => {
    if (!activeProject) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === activeProject.id
          ? {
              ...p,
              isDirty: false,
              updatedAt: Date.now(),
            }
          : p
      )
    );
    setAutoSaveStatus('saved');
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => {
      const filtered = prev.filter((p) => p.id !== id);
      if (activeProjectId === id && filtered.length > 0) {
        setActiveProjectId(filtered[0].id);
      }
      return filtered;
    });
  };

  const duplicateProject = (id: string) => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    const newProj: Project = {
      ...target,
      id: 'proj_' + Date.now().toString(36),
      title: target.title + ' (Copy)',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDirty: false,
    };
    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newProj.id);
  };

  const createNewProject = async (promptText = 'A modern responsive multi-platform web & mobile app', platform: PlatformType = 'hybrid') => {
    const newId = 'proj_' + Date.now().toString(36);
    const newProj: Project = {
      id: newId,
      title: 'New ' + (platform === 'mobile' ? 'Mobile App' : platform === 'web' ? 'Web App' : 'Hybrid App'),
      tagline: 'Draft created in Nino',
      description: promptText,
      category: 'Productivity',
      platform,
      prompt: promptText,
      promptHistory: [{ role: 'user', content: promptText, timestamp: Date.now() }],
      theme: {
        primary: '#4F46E5',
        accent: '#06B6D4',
        background: '#0F172A',
        text: '#F8FAFC',
        fontFamily: 'Plus Jakarta Sans',
      },
      features: ['Real-time reactivity', 'Cloud sync', 'Responsive layout', 'Cross-platform native controls'],
      screens: [
        { name: 'Home', icon: 'home', description: 'Hero overview and active workspace' },
        { name: 'Explore', icon: 'compass', description: 'Search and categories' },
        { name: 'Settings', icon: 'settings', description: 'User preferences' },
      ],
      previewHtml: `<!DOCTYPE html><html><body class="p-8 bg-slate-900 text-white font-sans"><h1 class="text-2xl font-bold text-indigo-400">Draft Project</h1><p class="text-slate-400 mt-2">Enter prompts to generate full UI.</p></body></html>`,
      reactCode: `// Nino React Template\nexport default function App() {\n  return <div className="p-6">Ready</div>;\n}`,
      branding: {
        suggestedIcon: 'sparkles',
      },
      deployment: {
        subdomain: `app-${newId.slice(-6)}.nino.visionbots.app`,
        version: '1.0.0',
      },
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDirty: true,
    };

    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newId);
    setSectionAndStep('builder');

    // Also add to recent chats
    addChatSession({
      projectId: newId,
      projectTitle: newProj.title,
      initialPrompt: promptText,
      lastMessage: 'Session started. Generating full application structure.',
      messageCount: 1,
      platform,
    });

    return newProj;
  };

  const generateAppFromPrompt = async (prompt: string, platform: PlatformType = 'hybrid') => {
    setIsGeneratingApp(true);
    try {
      const generated = await generateAppWithAI(prompt, platform, activeProject || undefined);
      const updatedData: Partial<Project> = {
        title: generated.title || activeProject?.title || 'Generated App',
        tagline: generated.tagline || activeProject?.tagline || '',
        description: generated.description || activeProject?.description || '',
        category: generated.category || activeProject?.category || 'Productivity',
        platform: (generated.platform as PlatformType) || platform,
        theme: generated.theme || activeProject?.theme,
        features: generated.features || activeProject?.features || [],
        screens: generated.screens || activeProject?.screens || [],
        previewHtml: generated.previewHtml || activeProject?.previewHtml || '',
        reactCode: generated.reactCode || activeProject?.reactCode || '',
        branding: {
          ...activeProject?.branding,
          ...generated.branding,
          videoScenes: [
            {
              id: 'sc1',
              timestamp: '0:00 - 0:20',
              title: 'Introduction to ' + (generated.title || 'App'),
              script: `Welcome to ${generated.title || 'your new application'}, built seamlessly with Nino by Vision Bots. ${generated.tagline || ''}`,
              visualCue: 'Dynamic 3D perspective hero presentation with vibrant color scheme',
              graphicStyle: '3D High Precision',
            },
            {
              id: 'sc2',
              timestamp: '0:20 - 0:50',
              title: 'Key Capabilities & Features',
              script: `Explore ${(generated.features || []).slice(0, 3).join(', ')} with real-time responsive interaction on all screen sizes.`,
              visualCue: 'Interactive screencast of user clicks and live data state updates',
              graphicStyle: 'Live Screencast',
            },
            {
              id: 'sc3',
              timestamp: '0:50 - 1:20',
              title: 'Instant Multi-Platform Deployment',
              script: `Publish instantly to iOS App Store, Google Play, or deploy to your free ultra-fast web subdomain in parallel.`,
              visualCue: 'Parallel deployment badges and scannable installation QR code',
              graphicStyle: 'App Store Badges & 4K Render',
            },
          ],
        },
        promptHistory: [
          ...(activeProject?.promptHistory || []),
          { role: 'user', content: prompt, timestamp: Date.now() },
          { role: 'assistant', content: `Synthesized ${generated.title} with full interactive preview and component layout.`, timestamp: Date.now() + 500 },
        ],
      };

      updateActiveProject(updatedData);

      // Audio feedback & confetti on successful generation
      studioAudio.playChime('magic');
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
      });

      // Add or update recent chats
      addChatSession({
        projectId: activeProject?.id,
        projectTitle: generated.title || 'App Build',
        initialPrompt: prompt,
        lastMessage: `Generated ${generated.title} (${generated.category}) with live preview.`,
        messageCount: (activeProject?.promptHistory?.length || 0) + 2,
        platform,
      });
    } catch (err) {
      console.error('Generation failed:', err);
    } finally {
      setIsGeneratingApp(false);
    }
  };

  const iterateProjectPrompt = async (iterationPrompt: string) => {
    if (!activeProject) return;
    setIsGeneratingApp(true);
    try {
      const generated = await generateAppWithAI(
        `Update and refine this application: "${iterationPrompt}". Current app: ${activeProject.title}, category: ${activeProject.category}.`,
        activeProject.platform,
        activeProject
      );

      const updatedHistory = [
        ...activeProject.promptHistory,
        { role: 'user' as const, content: iterationPrompt, timestamp: Date.now() },
        { role: 'assistant' as const, content: `Applied updates: ${iterationPrompt}`, timestamp: Date.now() + 500 },
      ];

      updateActiveProject({
        title: generated.title || activeProject.title,
        tagline: generated.tagline || activeProject.tagline,
        description: generated.description || activeProject.description,
        previewHtml: generated.previewHtml || activeProject.previewHtml,
        reactCode: generated.reactCode || activeProject.reactCode,
        features: generated.features || activeProject.features,
        promptHistory: updatedHistory,
      });

      confetti({ particleCount: 40, spread: 50 });
    } catch (err) {
      console.error('Iteration failed:', err);
    } finally {
      setIsGeneratingApp(false);
    }
  };

  // Chat sessions
  const addChatSession = (session: Omit<ChatSession, 'id' | 'timestamp'>) => {
    const newSession: ChatSession = {
      ...session,
      id: 'chat_' + Date.now().toString(36),
      timestamp: Date.now(),
    };
    setRecentChats((prev) => [newSession, ...prev.slice(0, 19)]);
  };

  const deleteChatSession = (id: string) => {
    setRecentChats((prev) => prev.filter((c) => c.id !== id));
  };

  // Deposit actions
  const requestWithdrawal = (amount: number, method: 'PayPal' | 'Direct Bank Transfer' | 'Wise/SWIFT') => {
    if (amount <= 0 || amount > depositAccount.balance) return false;

    setDepositAccount((prev) => ({
      ...prev,
      balance: prev.balance - amount,
      transactions: [
        {
          id: 'tx_' + Math.floor(Math.random() * 90000 + 10000),
          type: 'withdrawal',
          amount: -amount,
          title: `Payout Withdrawal via ${method}`,
          status: 'processing',
          date: new Date().toLocaleDateString(),
          method,
        },
        ...prev.transactions,
      ],
    }));

    confetti({ particleCount: 50, spread: 60 });
    return true;
  };

  const updateBankDetails = (details: DepositAccount['bankDetails']) => {
    setDepositAccount((prev) => ({ ...prev, bankDetails: details }));
  };

  const updatePayPalEmail = (email: string) => {
    setDepositAccount((prev) => ({ ...prev, paypalEmail: email }));
  };

  // Updates resolution
  const resolveAppUpdate = (updateId: string, customPrompt?: string) => {
    setAppUpdates((prev) =>
      prev.map((u) => (u.id === updateId ? { ...u, status: 'resolved' as const } : u))
    );

    const update = appUpdates.find((u) => u.id === updateId);
    if (update && update.projectId) {
      // iterate or trigger prompt
      iterateProjectPrompt(customPrompt || update.suggestedPrompt);
    }
  };

  // Marketplace & Selling
  const sellProjectDirectly = (projectId: string, buyerEmail: string, price: number) => {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return false;

    // Credit seller deposit account directly
    setDepositAccount((prev) => ({
      ...prev,
      balance: prev.balance + price,
      transactions: [
        {
          id: 'tx_' + Math.floor(Math.random() * 90000 + 10000),
          type: 'sale_payout',
          amount: price,
          title: `Direct Sale: ${proj.title} to ${buyerEmail}`,
          buyerEmail,
          status: 'completed',
          date: new Date().toLocaleDateString(),
          method: 'PayPal',
        },
        ...prev.transactions,
      ],
    }));

    // Update project state
    updateActiveProject({
      forSale: {
        isListed: false,
        price,
        recipientEmail: buyerEmail,
      },
    });

    confetti({ particleCount: 100, spread: 70 });
    return true;
  };

  const listProjectOnMarketplace = (projectId: string, price: number, listingTitle?: string) => {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return false;

    const newListing: MarketplaceListing = {
      id: 'mkt_' + Date.now().toString(36),
      projectId: proj.id,
      title: listingTitle || proj.title,
      tagline: proj.tagline,
      description: proj.description,
      category: proj.category,
      platform: proj.platform,
      price,
      sellerName: auth.user?.name || 'Creator',
      sellerEmail: auth.user?.email || 'creator@visionbots.io',
      rating: 5.0,
      salesCount: 0,
      featured: false,
      previewThumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
      tags: [proj.category, proj.platform, 'Nino Built'],
      projectData: proj,
    };

    setMarketplace((prev) => [newListing, ...prev]);

    updateActiveProject({
      forSale: {
        isListed: true,
        price,
        marketplaceId: newListing.id,
      },
    });

    confetti({ particleCount: 70, spread: 60 });
    return true;
  };

  const purchaseMarketplaceItem = (listingId: string) => {
    const item = marketplace.find((m) => m.id === listingId);
    if (!item) return false;

    // Add copy to current user's projects
    const purchasedProj: Project = {
      ...item.projectData,
      id: 'proj_' + Date.now().toString(36),
      title: item.title + ' (Purchased)',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDirty: false,
      forSale: undefined,
    };

    setProjects((prev) => [purchasedProj, ...prev]);
    setActiveProjectId(purchasedProj.id);

    // Automatically remove sold item from Public Marketplace as specified
    setMarketplace((prev) => prev.filter((m) => m.id !== listingId));

    confetti({ particleCount: 120, spread: 80 });
    return true;
  };

  // Connectors
  const addConnector = (conn: Omit<ExternalConnector, 'id'>) => {
    const newConn: ExternalConnector = {
      ...conn,
      id: 'conn_' + Date.now().toString(36),
      lastPing: 'Just connected',
    };
    setConnectors((prev) => [...prev, newConn]);
  };

  const toggleConnectorStatus = (id: string) => {
    setConnectors((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: c.status === 'connected' ? 'disconnected' : 'connected',
              lastPing: c.status === 'connected' ? undefined : 'Just now',
            }
          : c
      )
    );
  };

  const removeConnector = (id: string) => {
    setConnectors((prev) => prev.filter((c) => c.id !== id));
  };

  // Caly Voice Assistant & Speech Synthesis
  const updateCalySettings = (updates: Partial<CalySettings>) => {
    setCalySettings((prev) => ({ ...prev, ...updates }));
  };

  const speakWithCaly = (text: string) => {
    if (!calySettings.enabled || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();

      // Play soft high-tech acoustic chime
      studioAudio.playChime('wake');

      // Strip markdown symbols and hashtags for crisp natural speech
      const cleanText = text
        .replace(/[*#_`~[\]]/g, '')
        .replace(/https?:\/\/\S+/g, 'link')
        .trim();

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = calySettings.speechSpeed || 1.02;
      utterance.pitch = 1.02;
      utterance.volume = 1.0;

      const pickVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          const crispVoice = selectBestClearVoice(voices, calySettings.voiceName);
          if (crispVoice) {
            utterance.voice = crispVoice;
          }
        }
      };

      pickVoice();
      if (!utterance.voice && window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = pickVoice;
      }

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  };

  const triggerCalyPrompt = async (userSpeech: string) => {
    setCalyTranscript(userSpeech);
    const answer = await askCalyAssistant(userSpeech, {
      activeProjectTitle: activeProject?.title,
      category: activeProject?.category,
      platform: activeProject?.platform,
    });
    setCalyLastResponse(answer);

    if (calySettings.autoSpeakResponse) {
      speakWithCaly(answer);
    }

    // Check if voice command contains actionable build prompt
    const lower = userSpeech.toLowerCase();
    if (lower.startsWith('build ') || lower.startsWith('create ') || lower.startsWith('make a ')) {
      generateAppFromPrompt(userSpeech, activeProject?.platform || 'hybrid');
    }
  };

  // Web Speech Wake Word Detection ("Hey Caly" & "Caly Stop")
  useEffect(() => {
    if (!calySettings.enabled || !calySettings.wakeWordEnabled) return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    let recognition: any = null;
    try {
      recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const lastResult = event.results[event.results.length - 1];
        const text = lastResult[0].transcript.trim().toLowerCase();

        // Wake word trigger: "Hey Caly"
        if (text.includes('hey caly') || text.includes('cali') || text.includes('hey callie')) {
          setIsCalyListening(true);
          const cleanSpeech = text.replace(/hey caly|cali|callie/gi, '').trim();
          if (cleanSpeech.length > 3) {
            triggerCalyPrompt(cleanSpeech);
          }
        }

        // Deactivation word trigger: "Caly Stop"
        if (text.includes('caly stop') || text.includes('stop caly') || text.includes('cancel')) {
          setIsCalyListening(false);
          window.speechSynthesis?.cancel();
        }
      };

      recognition.onerror = () => {
        // Soft error handle
      };

      recognition.start();
    } catch (e) {
      // Speech recognition not started or permissions pending
    }

    return () => {
      if (recognition) {
        try {
          recognition.stop();
        } catch (e) {}
      }
    };
  }, [calySettings.enabled, calySettings.wakeWordEnabled]);

  // Auth actions & Seamless Studio Launch
  const postAuthSuccess = (userData: UserAuth['user']) => {
    setAuth({
      isAuthenticated: true,
      user: userData,
    });
    setAuthRedirectReason(null);
    studioAudio.playChime('success');
    confetti({ particleCount: 70, spread: 60 });

    // If a prompt was queued from WelcomeView, execute building immediately!
    if (pendingPrompt) {
      const { prompt, platform } = pendingPrompt;
      setPendingPrompt(null);
      setActiveSection('builder');
      createNewProject(prompt, platform).then(() => {
        generateAppFromPrompt(prompt, platform);
      });
      if (calySettings.enabled && calySettings.autoSpeakResponse) {
        speakWithCaly(`Welcome to Nino, ${userData?.name?.split(' ')[0] || 'Creator'}! Building your application now.`);
      }
    } else {
      setActiveSection('builder');
      if (calySettings.enabled && calySettings.autoSpeakResponse) {
        speakWithCaly(`Welcome back, ${userData?.name?.split(' ')[0] || 'Creator'}! Nino Studio workspace is ready.`);
      }
    }
  };

  const loginWithProvider = (provider: 'google' | 'apple' | 'github' | 'microsoft' | 'facebook') => {
    const user: UserAuth['user'] = {
      id: 'usr_' + Date.now().toString(36),
      name: 'Vision Creator (' + provider.charAt(0).toUpperCase() + provider.slice(1) + ')',
      email: `creator@${provider}.com`,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      provider,
      antiTamperToken: 'SHA256:' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      isVerified: true,
    };
    postAuthSuccess(user);
  };

  const loginWithCredentials = async (email: string, password?: string): Promise<boolean> => {
    const cleanEmail = email.trim() || 'creator@visionbots.io';
    const namePart = cleanEmail.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = namePart.charAt(0).toUpperCase() + namePart.slice(1);

    const user: UserAuth['user'] = {
      id: 'usr_' + Date.now().toString(36),
      name: formattedName || 'Vision Creator',
      email: cleanEmail,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      provider: 'email',
      antiTamperToken: 'SHA256:' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      isVerified: true,
    };
    postAuthSuccess(user);
    return true;
  };

  const signUpWithCredentials = async (name: string, email: string, password?: string): Promise<boolean> => {
    const cleanName = name.trim() || 'Vision Creator';
    const cleanEmail = email.trim() || 'creator@visionbots.io';

    const user: UserAuth['user'] = {
      id: 'usr_' + Date.now().toString(36),
      name: cleanName,
      email: cleanEmail,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      provider: 'email',
      antiTamperToken: 'SHA256:' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      isVerified: true,
    };
    postAuthSuccess(user);
    return true;
  };

  const loginAsGuest = () => {
    const user: UserAuth['user'] = {
      id: 'usr_evaluator_' + Date.now().toString(36),
      name: 'Mark Creator',
      email: 'studioemark@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      provider: 'guest',
      antiTamperToken: 'SHA256:7f83b1657ff1fc53b92dc18148a1d65dfc2d4b1fa3d677284addd200126d9069',
      isVerified: true,
    };
    postAuthSuccess(user);
  };

  const logout = () => {
    setAuth({ isAuthenticated: false, user: null });
    setAuthRedirectReason('You have been signed out successfully.');
    try {
      localStorage.removeItem(STORAGE_KEYS.AUTH);
    } catch (e) {}
    studioAudio.playChime('tap');
    setActiveSection('welcome');
  };

  // JSZip Project Downloader
  const exportProjectZip = async (project: Project) => {
    const zip = new JSZip();

    // 1. package.json
    zip.file(
      'package.json',
      JSON.stringify(
        {
          name: project.title.toLowerCase().replace(/[^a-z0-9]/g, '-'),
          version: project.deployment?.version || '1.0.0',
          private: true,
          type: 'module',
          scripts: {
            dev: 'vite',
            build: 'vite build',
            preview: 'vite preview',
          },
          dependencies: {
            react: '^19.0.0',
            'react-dom': '^19.0.0',
            'lucide-react': '^0.546.0',
            tailwindcss: '^4.0.0',
          },
        },
        null,
        2
      )
    );

    // 2. index.html
    zip.file('index.html', project.previewHtml || `<!DOCTYPE html><html><body>${project.title}</body></html>`);

    // 3. React App component
    const srcFolder = zip.folder('src');
    if (srcFolder) {
      srcFolder.file('App.tsx', project.reactCode || '// React component');
      srcFolder.file('main.tsx', `import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport App from './App';\n\nReactDOM.createRoot(document.getElementById('root')!).render(<App />);`);
    }

    // 4. README.md
    zip.file(
      'README.md',
      `# ${project.title} (by Nino / Vision Bots)\n\n${project.tagline}\n\n${project.description}\n\n## Platform: ${project.platform.toUpperCase()}\n\n## Quick Start:\n\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\nGenerated automatically via Nino Multi-Platform App & Web Builder.`
    );

    const blob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}-nino-build.zip`;
    link.click();
    URL.revokeObjectURL(url);

    confetti({ particleCount: 75, spread: 70 });
  };

  return (
    <AppContext.Provider
      value={{
        activeSection,
        setActiveSection: setSectionAndStep,
        navigateWithSaveCheck,
        showSaveConfirmModal,
        setShowSaveConfirmModal,
        pendingNavigationTarget,
        confirmSaveAndNavigate,
        discardAndNavigate,
        cancelNavigation,
        projects,
        activeProject,
        setActiveProject: (p) => setActiveProjectId(p?.id || null),
        createNewProject,
        updateActiveProject,
        saveActiveProject,
        deleteProject,
        duplicateProject,
        autoSaveStatus,
        workflowStep,
        setWorkflowStep,
        goToNextWorkflowStep,
        goToPrevWorkflowStep,
        isGeneratingApp,
        generateAppFromPrompt,
        iterateProjectPrompt,
        recentChats,
        addChatSession,
        deleteChatSession,
        depositAccount,
        requestWithdrawal,
        updateBankDetails,
        updatePayPalEmail,
        appUpdates,
        resolveAppUpdate,
        deployAppUpdate: (updateId: string) => resolveAppUpdate(updateId),
        marketplace,
        marketplaceListings: marketplace,
        sellProjectDirectly,
        sellDirectToEmail: sellProjectDirectly,
        listProjectOnMarketplace,
        listProjectInMarketplace: (projId: string, price: number, cat?: string) => listProjectOnMarketplace(projId, price, cat),
        purchaseMarketplaceItem,
        buyMarketplaceListing: purchaseMarketplaceItem,
        requestPayout: (amount: number, method: 'paypal' | 'bank_transfer') =>
          requestWithdrawal(amount, method === 'paypal' ? 'PayPal' : 'Direct Bank Transfer'),
        connectors,
        addConnector,
        toggleConnectorStatus,
        removeConnector,
        isConnectorDrawerOpen,
        setIsConnectorDrawerOpen,
        calySettings,
        updateCalySettings,
        isCalyListening,
        setIsCalyListening,
        calyTranscript,
        calyLastResponse,
        speakWithCaly,
        triggerCalyPrompt,
        auth,
        loginWithProvider,
        loginWithCredentials,
        signUpWithCredentials,
        loginAsGuest,
        logout,
        authRedirectReason,
        setAuthRedirectReason,
        pendingPrompt,
        setPendingPrompt,
        exportProjectZip,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
