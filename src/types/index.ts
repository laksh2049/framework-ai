export interface JiraTicket {
  title: string;
  userStory: string;
  acceptanceCriteria: string[];
}

export interface PrioritizedFeature {
  id: string;
  featureName: string;
  moscowCategory: 'must' | 'should' | 'could' | 'wont';
  justification: string;
  userQuote: string;
  jiraTicket: JiraTicket;
}

export interface AnalysisResult {
  executiveSummary: string;
  features: PrioritizedFeature[];
}
