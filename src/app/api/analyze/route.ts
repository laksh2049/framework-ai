import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { v4 as uuidv4 } from 'uuid';
import { AnalysisResult } from '@/types';

const groq = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
});

export async function POST(request: Request) {
  try {
    const { feedback } = await request.json();

    if (!feedback || typeof feedback !== 'string') {
      return NextResponse.json(
        { error: 'Please provide feedback text to analyze.' },
        { status: 400 }
      );
    }

    if (feedback.split(/\s+/).length > 5000) {
      return NextResponse.json(
        { error: 'Feedback exceeds 5000 word limit.' },
        { status: 400 }
      );
    }

    const prompt = `You are a senior product manager analyzing user feedback. Analyze the following feedback and prioritize features using the MoSCoW framework.

FEEDBACK TO ANALYZE:
"""
${feedback}
"""

TASK:
1. Extract distinct features/requirements from the feedback
2. Classify each into MoSCoW categories:
   - MUST: Critical for launch, non-negotiable
   - SHOULD: Important but not vital, can wait for next release
   - COULD: Nice-to-have, improves experience
   - WON'T: Out of scope for now, noted for future consideration

3. For each feature, generate a Jira ticket with:
   - Clear title
   - User story (As a [user], I want [action], so that [benefit])
   - 3-5 acceptance criteria

RESPOND WITH VALID JSON (no markdown, no code blocks):
{
  "executiveSummary": "Brief 2-3 sentence overview of the analysis",
  "features": [
    {
      "id": "unique-id",
      "featureName": "Feature Name",
      "moscowCategory": "must|should|could|wont",
      "justification": "Why this category",
      "userQuote": "Relevant quote from feedback",
      "jiraTicket": {
        "title": "Ticket Title",
        "userStory": "As a [user], I want [action], so that [benefit].",
        "acceptanceCriteria": ["Criteria 1", "Criteria 2", "Criteria 3"]
      }
    }
  ]
}

IMPORTANT:
- Generate 8-15 features total
- Distribute across all 4 MoSCoW categories
- Use real quotes from the feedback when possible
- Make acceptance criteria specific and testable`;

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        {
          role: 'system',
          content: 'You are a product management expert. Always respond with valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.3,
      max_tokens: 4000,
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No response from AI model');
    }

    let parsed: AnalysisResult;
    try {
      const cleaned = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      throw new Error('Failed to parse AI response. Please try again.');
    }

    parsed.features = parsed.features.map((feature) => ({
      ...feature,
      id: uuidv4(),
    }));

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Analysis failed. Please try again.' },
      { status: 500 }
    );
  }
}
