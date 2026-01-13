import { useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { HistorySidebar } from './HistorySidebar';
import { useViewHistory } from '@/hooks/useViewHistory';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [historyOpen, setHistoryOpen] = useState(false);
  const { history, clearHistory, removeFromHistory } = useViewHistory();

  return (
    <div className="flex min-h-screen flex-col">
      <Header 
        onToggleHistory={() => setHistoryOpen(true)} 
        showHistoryButton={true}
      />
      
      <main className="flex-1">
        {children}
      </main>

      <Footer />

      <HistorySidebar
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        history={history}
        onClearHistory={clearHistory}
        onRemoveItem={removeFromHistory}
      />
    </div>
  );
}
