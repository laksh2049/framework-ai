'use client';

import { useState } from 'react';
import { PrioritizedFeature } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { 
  BookUser, ListChecks, Lightbulb, Quote, Copy, Check 
} from 'lucide-react';

interface TicketModalProps {
  feature: PrioritizedFeature | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Refined color palette for MoSCoW with Dark Mode support
const categoryStyles: Record<string, { bg: string, text: string, border: string, dot: string, badge: string }> = {
  must: { 
    bg: 'bg-rose-50 dark:bg-rose-950/30', 
    text: 'text-rose-700 dark:text-rose-300', 
    border: 'border-rose-200 dark:border-rose-800', 
    dot: 'bg-rose-500',
    badge: 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/50 dark:text-rose-300 dark:border-rose-800'
  },
  should: { 
    bg: 'bg-amber-50 dark:bg-amber-950/30', 
    text: 'text-amber-700 dark:text-amber-300', 
    border: 'border-amber-200 dark:border-amber-800', 
    dot: 'bg-amber-500',
    badge: 'bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/50 dark:text-amber-300 dark:border-amber-800'
  },
  could: { 
    bg: 'bg-sky-50 dark:bg-sky-950/30', 
    text: 'text-sky-700 dark:text-sky-300', 
    border: 'border-sky-200 dark:border-sky-800', 
    dot: 'bg-sky-500',
    badge: 'bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-900/50 dark:text-sky-300 dark:border-sky-800'
  },
  wont: { 
    bg: 'bg-slate-50 dark:bg-slate-950/30', 
    text: 'text-slate-600 dark:text-slate-400', 
    border: 'border-slate-200 dark:border-slate-800', 
    dot: 'bg-slate-400',
    badge: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-900/50 dark:text-slate-400 dark:border-slate-800'
  },
};

const categoryLabels: Record<string, string> = {
  must: 'Must Have',
  should: 'Should Have',
  could: 'Could Have',
  wont: "Won't Have",
};

export function TicketModal({ feature, open, onOpenChange }: TicketModalProps) {
  const [copied, setCopied] = useState(false);

  if (!feature) return null;

  const { jiraTicket } = feature;
  const styles = categoryStyles[feature.moscowCategory] || categoryStyles.wont;

  const handleCopy = () => {
    const text = `
Title: ${jiraTicket.title}
Category: ${categoryLabels[feature.moscowCategory]}

User Story:
${jiraTicket.userStory}

Acceptance Criteria:
${jiraTicket.acceptanceCriteria.map(c => `- ${c}`).join('\n')}

Justification:
${feature.justification}

${feature.userQuote ? `User Quote: "${feature.userQuote}"` : ''}
    `.trim();
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] p-0 gap-0 overflow-hidden border-border/50 shadow-2xl">
        {/* Header with category color accent */}
        <div className={`p-6 border-b ${styles.bg} ${styles.border}`}>
          <DialogHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className={`mt-1.5 w-3 h-3 rounded-full ${styles.dot} ring-4 ring-background`} />
                <div>
                  <DialogTitle className="text-xl font-semibold tracking-tight text-foreground">
                    {jiraTicket.title}
                  </DialogTitle>
                  <DialogDescription className="mt-2">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles.badge}`}>
                      {categoryLabels[feature.moscowCategory]}
                    </span>
                  </DialogDescription>
                </div>
              </div>
              {/* Copy Button */}
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 shrink-0"
                onClick={handleCopy}
              >
                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </DialogHeader>
        </div>

        <ScrollArea className="max-h-[65vh]">
          <div className="p-6 space-y-6">
            {/* User Story */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookUser className={`h-4 w-4 ${styles.text}`} />
                <h4 className="text-sm font-semibold text-foreground">User Story</h4>
              </div>
              <div className={`p-4 rounded-lg border ${styles.bg} ${styles.border} text-sm text-foreground/90 leading-relaxed`}>
                {jiraTicket.userStory}
              </div>
            </section>

            {/* Acceptance Criteria */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <ListChecks className="h-4 w-4 text-emerald-500" />
                <h4 className="text-sm font-semibold text-foreground">Acceptance Criteria</h4>
              </div>
              <ul className="space-y-2">
                {jiraTicket.acceptanceCriteria.map((criteria, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm p-2 rounded-md hover:bg-muted/50 transition-colors">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">
                      <Check className="h-3 w-3" />
                    </div>
                    <span className="text-foreground/80 leading-relaxed">{criteria}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Justification */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="h-4 w-4 text-amber-500" />
                <h4 className="text-sm font-semibold text-foreground">Justification</h4>
              </div>
              <p className="text-sm text-foreground/80 leading-relaxed pl-7">
                {feature.justification}
              </p>
            </section>

            {/* User Quote */}
            {feature.userQuote && (
              <section>
                <div className="flex items-center gap-2 mb-3">
                  <Quote className="h-4 w-4 text-purple-500" />
                  <h4 className="text-sm font-semibold text-foreground">User Quote</h4>
                </div>
                <blockquote className="relative p-4 rounded-lg bg-purple-50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/50 italic text-foreground/80 text-sm leading-relaxed">
                  <Quote className="absolute top-2 left-2 h-4 w-4 text-purple-200 dark:text-purple-800" />
                  <span className="relative z-10 pl-4">&ldquo;{feature.userQuote}&rdquo;</span>
                </blockquote>
              </section>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}