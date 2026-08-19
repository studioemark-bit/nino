import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { SaveConfirmModal } from './components/SaveConfirmModal';
import { FloatingConnectorDrawer } from './components/FloatingConnectorDrawer';
import { CalyVoiceOverlay } from './components/CalyVoiceOverlay';

// Import Views
import { WelcomeView } from './views/WelcomeView';
import { AuthView } from './views/AuthView';
import { BuilderView } from './views/BuilderView';
import { BrandingVideoView } from './views/BrandingVideoView';
import { Preview3DView } from './views/Preview3DView';
import { PublishingView } from './views/PublishingView';
import { ProjectsView } from './views/ProjectsView';
import { RecentChatsView } from './views/RecentChatsView';
import { DepositView } from './views/DepositView';
import { UpdatesView } from './views/UpdatesView';
import { SellView } from './views/SellView';
import { BuyView } from './views/BuyView';
import { ConnectorsView } from './views/ConnectorsView';
import { CalySettingsView } from './views/CalySettingsView';

const MainContent: React.FC = () => {
  const { activeSection } = useApp();

  const renderSectionView = () => {
    switch (activeSection) {
      case 'welcome':
        return <WelcomeView />;
      case 'auth':
        return <AuthView />;
      case 'builder':
        return <BuilderView />;
      case 'branding-video':
        return <BrandingVideoView />;
      case 'preview-3d':
        return <Preview3DView />;
      case 'publishing':
        return <PublishingView />;
      case 'projects':
        return <ProjectsView />;
      case 'recent-chats':
        return <RecentChatsView />;
      case 'deposit':
        return <DepositView />;
      case 'updates':
        return <UpdatesView />;
      case 'sell':
        return <SellView />;
      case 'buy':
        return <BuyView />;
      case 'connectors':
        return <ConnectorsView />;
      case 'caly-assistant':
        return <CalySettingsView />;
      default:
        return <WelcomeView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col lg:flex-row antialiased selection:bg-indigo-500 selection:text-white font-sans">
      {/* Side / Top Navigation */}
      <Navigation />

      {/* Main View Area */}
      <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 min-h-screen">
        {renderSectionView()}
      </main>

      {/* Global Interactive Overlays & Modals */}
      <SaveConfirmModal />
      <FloatingConnectorDrawer />
      <CalyVoiceOverlay />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
