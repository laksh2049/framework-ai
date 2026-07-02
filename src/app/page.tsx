'use client';

import { useState, useEffect } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { KanbanBoard } from '@/components/kanban-board';
import { TicketModal } from '@/components/ticket-modal';
import { AnalysisResult, PrioritizedFeature } from '@/types';
import { 
  Loader2, Sparkles, FileText, Target, CheckCircle2, 
  ArrowRight, Download, Trash2 
} from 'lucide-react';

// Define loading messages outside the component to prevent re-renders
const loadingMessages = [
  "Parsing user feedback...",
  "Identifying key features...",
  "Applying MoSCoW framework...",
  "Generating prioritized tickets..."
];

export default function Home() {
  const [feedback, setFeedback] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<PrioritizedFeature | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  
  // State for cycling loading text
  const [loadingStep, setLoadingStep] = useState(0);

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleAnalyze = async () => {
    if (!feedback.trim()) {
      setError('Please enter some feedback to analyze.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setResult(null);
    setLoadingStep(0);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ feedback }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Analysis failed');
      }

      const data: AnalysisResult = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeatureClick = (feature: PrioritizedFeature) => {
    setSelectedFeature(feature);
    setModalOpen(true);
  };

  const wordCount = feedback.split(/\s+/).filter(Boolean).length;

  return (
    // 1. Subtle background gradient
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      
      {/* 2. Glassmorphism Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/70 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight">FrameworkAI</h1>
                <p className="text-xs text-muted-foreground">MoSCoW Prioritizer</p>
              </div>
            </div>
            {result && (
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" /> Export
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 md:py-12">
        {!result ? (
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Hero Section */}
            <div className="text-center space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Turn Feedback into Action
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl mx-auto">
                Paste your raw user feedback below. We&apos;ll analyze it and prioritize features
                using the MoSCoW framework.
              </p>
            </div>

            {/* Input Section */}
            <div className="space-y-4">
              <div className="relative group">
                <Textarea
                  placeholder="Paste your user feedback here... (app reviews, survey responses, interview notes)"
                  className="min-h-[300px] resize-none border-2 bg-background/50 backdrop-blur-sm focus-visible:ring-primary transition-all shadow-sm group-hover:shadow-md"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  disabled={isLoading}
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2 text-xs text-muted-foreground bg-background/80 px-2 py-1 rounded-md backdrop-blur-sm">
                  <FileText className="h-3 w-3" />
                  {wordCount} / 5000 words
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-destructive/10 text-destructive text-sm border border-destructive/20">
                  {error}
                </div>
              )}

              {/* 3. Micro-interactions on Button */}
              <Button
                onClick={handleAnalyze}
                disabled={isLoading || !feedback.trim()}
                className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:scale-100"
                size="lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    {loadingMessages[loadingStep]}
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-5 w-5" />
                    Analyze & Prioritize
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>

            {/* 4. "How it Works" 3-Step Guide */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t">
              {[
                { icon: FileText, title: "Paste Feedback", desc: "Drop in raw reviews, surveys, or notes." },
                { icon: Target, title: "AI Analysis", desc: "We extract features and apply MoSCoW." },
                { icon: CheckCircle2, title: "Prioritize", desc: "Get a visual Kanban board of tickets." }
              ].map((step, i) => (
                <div key={i} className="flex flex-col items-center text-center p-4 rounded-xl bg-muted/30 border border-border/50">
                  <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // 5. Better Result State Layout
          <div className="space-y-6 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-muted/30 border border-border/50">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Prioritized Features</h2>
                <p className="text-muted-foreground mt-1">{result.executiveSummary}</p>
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setResult(null);
                  setFeedback('');
                }}
                className="shrink-0 gap-2"
              >
                <Trash2 className="h-4 w-4" />
                New Analysis
              </Button>
            </div>

            <KanbanBoard
              features={result.features}
              onFeatureClick={handleFeatureClick}
            />
          </div>
        )}
      </main>

      <TicketModal
        feature={selectedFeature}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}