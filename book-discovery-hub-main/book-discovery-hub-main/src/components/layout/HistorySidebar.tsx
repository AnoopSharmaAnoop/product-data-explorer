import { Link } from 'react-router-dom';
import { X, Clock, Trash2, BookOpen, FolderOpen, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { ViewHistoryItem } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  history: ViewHistoryItem[];
  onClearHistory: () => void;
  onRemoveItem: (id: string) => void;
}

export function HistorySidebar({ 
  isOpen, 
  onClose, 
  history, 
  onClearHistory,
  onRemoveItem 
}: HistorySidebarProps) {
  const getIcon = (type: ViewHistoryItem['type']) => {
    switch (type) {
      case 'navigation': return FolderOpen;
      case 'category': return BookOpen;
      case 'product': return Package;
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm animate-fade-in"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 h-full w-80 max-w-[85vw] bg-background border-l border-border shadow-xl transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-4">
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <h2 className="font-heading text-lg font-semibold">Browsing History</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close history">
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          {history.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center px-4 text-center">
              <Clock className="mb-3 h-12 w-12 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">No browsing history yet</p>
              <p className="mt-1 text-xs text-muted-foreground/70">
                Your viewed items will appear here
              </p>
            </div>
          ) : (
            <>
              <ScrollArea className="flex-1">
                <div className="space-y-1 p-4">
                  {history.map((item, index) => {
                    const Icon = getIcon(item.type);
                    return (
                      <div
                        key={item.id}
                        className={cn(
                          "group relative rounded-lg border border-transparent transition-all hover:border-border hover:bg-secondary/50 animate-fade-in",
                          `stagger-${Math.min(index + 1, 6)}`
                        )}
                        style={{ opacity: 0, animationFillMode: 'forwards' }}
                      >
                        <Link
                          to={item.path}
                          onClick={onClose}
                          className="flex items-start gap-3 p-3"
                        >
                          {item.imageUrl ? (
                            <img
                              src={item.imageUrl}
                              alt=""
                              className="h-12 w-10 rounded object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-10 items-center justify-center rounded bg-secondary">
                              <Icon className="h-4 w-4 text-muted-foreground" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium leading-tight text-foreground line-clamp-2">
                              {item.title}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground capitalize">
                              {item.type} • {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                            </p>
                          </div>
                        </Link>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute right-1 top-1 h-7 w-7 opacity-0 transition-opacity group-hover:opacity-100"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove from history"
                        >
                          <X className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>

              {/* Footer */}
              <div className="border-t border-border p-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2"
                  onClick={onClearHistory}
                >
                  <Trash2 className="h-4 w-4" />
                  Clear All History
                </Button>
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}
