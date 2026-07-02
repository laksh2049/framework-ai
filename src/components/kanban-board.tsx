'use client';

import { PrioritizedFeature } from '@/types';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { 
  AlertCircle, ArrowUpCircle, ArrowRightCircle, ArrowDownCircle 
} from 'lucide-react';

interface KanbanBoardProps {
  features: PrioritizedFeature[];
  onFeatureClick: (feature: PrioritizedFeature) => void;
}

const columns = [
  { id: 'must', title: 'Must Have', icon: AlertCircle, color: 'rose' },
  { id: 'should', title: 'Should Have', icon: ArrowUpCircle, color: 'amber' },
  { id: 'could', title: 'Could Have', icon: ArrowRightCircle, color: 'sky' },
  { id: 'wont', title: "Won't Have", icon: ArrowDownCircle, color: 'slate' },
];

// Color mapping for Tailwind classes
const colorMap: Record<string, { headerBg: string, headerText: string, border: string, cardHover: string, countBg: string, countText: string }> = {
  rose: {
    headerBg: 'bg-rose-50 dark:bg-rose-950/40',
    headerText: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-200 dark:border-rose-800/50',
    cardHover: 'hover:border-rose-300 dark:hover:border-rose-700',
    countBg: 'bg-rose-100 dark:bg-rose-900/50',
    countText: 'text-rose-700 dark:text-rose-300',
  },
  amber: {
    headerBg: 'bg-amber-50 dark:bg-amber-950/40',
    headerText: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-200 dark:border-amber-800/50',
    cardHover: 'hover:border-amber-300 dark:hover:border-amber-700',
    countBg: 'bg-amber-100 dark:bg-amber-900/50',
    countText: 'text-amber-700 dark:text-amber-300',
  },
  sky: {
    headerBg: 'bg-sky-50 dark:bg-sky-950/40',
    headerText: 'text-sky-700 dark:text-sky-300',
    border: 'border-sky-200 dark:border-sky-800/50',
    cardHover: 'hover:border-sky-300 dark:hover:border-sky-700',
    countBg: 'bg-sky-100 dark:bg-sky-900/50',
    countText: 'text-sky-700 dark:text-sky-300',
  },
  slate: {
    headerBg: 'bg-slate-50 dark:bg-slate-950/40',
    headerText: 'text-slate-600 dark:text-slate-400',
    border: 'border-slate-200 dark:border-slate-800/50',
    cardHover: 'hover:border-slate-300 dark:hover:border-slate-700',
    countBg: 'bg-slate-100 dark:bg-slate-900/50',
    countText: 'text-slate-600 dark:text-slate-400',
  },
};

export function KanbanBoard({ features, onFeatureClick }: KanbanBoardProps) {
  // Group features by their MoSCoW category
  const groupedFeatures = features.reduce((acc, feature) => {
    if (!acc[feature.moscowCategory]) {
      acc[feature.moscowCategory] = [];
    }
    acc[feature.moscowCategory].push(feature);
    return acc;
  }, {} as Record<string, PrioritizedFeature[]>);

  return (
    <ScrollArea className="w-full whitespace-nowrap rounded-xl border border-border/50 bg-muted/20 p-4 shadow-inner">
      <div className="flex gap-4 w-max min-w-full">
        {columns.map((column) => {
          const items = groupedFeatures[column.id] || [];
          const styles = colorMap[column.color];
          const Icon = column.icon;

          return (
            <div 
              key={column.id} 
              className={`flex flex-col w-80 shrink-0 rounded-lg border ${styles.border} bg-background/50 backdrop-blur-sm overflow-hidden`}
            >
              {/* Column Header */}
              <div className={`p-4 border-b ${styles.border} ${styles.headerBg}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className={`h-5 w-5 ${styles.headerText}`} />
                    <h3 className={`font-semibold text-sm ${styles.headerText}`}>
                      {column.title}
                    </h3>
                  </div>
                  <span className={`flex items-center justify-center h-6 w-6 rounded-full text-xs font-bold ${styles.countBg} ${styles.countText}`}>
                    {items.length}
                  </span>
                </div>
              </div>

              {/* Cards Container */}
              <div className="p-3 space-y-3 min-h-[200px] max-h-[60vh] overflow-y-auto">
                {items.length > 0 ? (
                  items.map((feature) => (
                    <div
                      key={feature.jiraTicket.title}
                      onClick={() => onFeatureClick(feature)}
                      className={`p-4 rounded-lg border border-border bg-background shadow-sm cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${styles.cardHover} group`}
                    >
                      <h4 className="font-medium text-sm text-foreground leading-snug mb-2 group-hover:text-primary transition-colors">
                        {feature.jiraTicket.title}
                      </h4>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                        {feature.jiraTicket.userStory}
                      </p>
                      
                      {/* Optional: Show a snippet of the user quote if it exists */}
                      {feature.userQuote && (
                        <div className="mt-3 pt-3 border-t border-border/50 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
                          <span className="truncate italic">"{feature.userQuote}"</span>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-32 text-muted-foreground/50 text-sm">
                    <p>No features</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}