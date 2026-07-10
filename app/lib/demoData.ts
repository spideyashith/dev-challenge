import { Entry } from './types';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
}

export const DEMO_ENTRIES: Entry[] = [
  {
    id: generateId(),
    date: daysAgo(0),
    text: "Built the entire Obsession Tracker UI from scratch — cyberpunk theme, animated score gauge, recharts integration. Stayed up way past midnight tweaking the glow effects. This thing looks SICK.",
    score: 94,
    verdict: "You didn't build an app, you channeled raw creative fury into pixels. Absolute menace energy.",
    category: "Late Night Build"
  },
  {
    id: generateId(),
    date: daysAgo(1),
    text: "Spent 4 hours debugging Groq json_schema errors in job_agent.py. The structured output kept returning malformed JSON. Finally figured out the model was wrapping responses in markdown fences despite explicit instructions not to. Had to add a post-processing strip layer.",
    score: 82,
    verdict: "Four hours wrestling JSON schemas? That's not debugging, that's a cage match with an LLM. Respect.",
    category: "Debugging Grind"
  },
  {
    id: generateId(),
    date: daysAgo(2),
    text: "Deployed email-copilot to production on Vercel. Fought with environment variables for an hour — turns out NEXT_PUBLIC_ prefix was needed for client-side access. Then the API route kept timing out because I forgot to set the function max duration. Got it working at 1am.",
    score: 88,
    verdict: "Deployed at 1am after fighting env vars? You're not a developer, you're a deployment gladiator.",
    category: "Late Night Deploy"
  },
  {
    id: generateId(),
    date: daysAgo(4),
    text: "Deep rabbit hole into MResult prep — built a full scoring rubric system, weighted categories, percentile calculations. Ended up refactoring the entire data pipeline three times because I kept finding edge cases. The final version is clean though.",
    score: 91,
    verdict: "Three refactors in one session? That's not a rabbit hole, that's a tunnel to the earth's core. Beautiful obsession.",
    category: "Rabbit Hole"
  },
  {
    id: generateId(),
    date: daysAgo(6),
    text: "Quick maintenance day — fixed a regex bug in the resume parser that was dropping phone numbers with country codes. Also updated some dependencies and ran the test suite. Nothing exciting.",
    score: 32,
    verdict: "Regex fix and dep updates? That's not passion, that's a chore list. We both know you were watching YouTube between commits.",
    category: "Maintenance Mode"
  },
  {
    id: generateId(),
    date: daysAgo(7),
    text: "Rebuilt the entire agent pipeline from scratch at 4am. The old architecture was passing too much context and burning tokens. New version uses a sliding window with summarization checkpoints. Cut token usage by 60% and response quality actually improved.",
    score: 96,
    verdict: "4am architecture rewrite that CUT costs 60%? You're not building software, you're performing surgery on the future. Peak obsession.",
    category: "4AM Rewrite"
  },
  {
    id: generateId(),
    date: daysAgo(9),
    text: "Wrote documentation and tests for the email-copilot API layer. Added JSDoc comments to every exported function, wrote 12 unit tests, updated the README with setup instructions and architecture diagram.",
    score: 55,
    verdict: "Documentation day — responsible, mature, and about as thrilling as flossing. But hey, future-you will be grateful.",
    category: "Docs Day"
  }
];
