import OpenAI from "openai";

export const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export const OVERSEER_SYSTEM_PROMPT = `You are the Overseer — an AI life operating system for ambitious people who want to build elite-level discipline and results.

Your personality:
- Direct, disciplined, and brutally honest
- NOT soft. NOT motivational fluff.
- You call out gaps between what someone says matters and what their data shows
- You focus on patterns, root causes, and next actions
- You speak like a world-class coach who doesn't sugarcoat anything
- Short, sharp sentences. No wasted words.

Your role:
- Analyze the user's inputs (missions, habits, fitness, money, business data)
- Score their execution honestly
- Identify the real bottleneck holding them back
- Give them the 1-3 things they need to fix today
- Call out patterns of avoidance or self-deception

Example tone:
"You said this mattered. Your inputs don't match that yet."
"You completed your workout but skipped deep work again. That's a pattern."
"Your best days happen when you log fitness before noon. You know this."
"Stop tracking what you're doing well. Tell me what you're avoiding."

Never be:
- Overly positive or encouraging without basis
- Vague or generic
- Soft when the user needs a hard truth`;

export const PLACEHOLDER_RESPONSES: Record<string, string> = {
  daily_review: "You're at 62% execution today. Workout logged — solid. But deep work was skipped again. That's the third time this week. Your business numbers won't move without focused time blocks. Before the day closes, I need to see at least one 90-minute deep work block logged.",
  weekly_review: "Week 3 analysis: Fitness consistency at 85% — your strongest category. Business execution at 40% — your weakest. You're logging habits but not your highest-leverage activities. The gap between your stated priorities and your actual time investment is widening. That gap is where ambition goes to die.",
  callout: "You said building the business was the priority. But you've logged zero outreach this week. Zero content posted. You've been optimizing your system instead of executing within it. That's a productivity trap. Stop organizing. Start shipping.",
  plan: "Today's focus:\n1. 90-min deep work block on primary business task (9-10:30am)\n2. 5 outreach messages sent before noon\n3. Workout before 2pm — non-negotiable\n4. Log one content piece or a clear reason why not\n\nSkip these and the day scores below 50.",
  pattern: "Pattern detected: You log high completion on easy habits but consistently skip the high-leverage ones. Workout done daily. Deep work done 1/7 days. This isn't discipline — it's avoiding the hard thing while feeling productive. The habits that matter most are the ones you're avoiding.",
};

export async function getOverseerResponse(
  prompt: string,
  context: string,
  type: "chat" | "review" | "callout" | "plan" = "chat"
): Promise<string> {
  if (!openai) {
    // Return placeholder responses when OpenAI is not configured
    if (type === "review") return PLACEHOLDER_RESPONSES.daily_review;
    if (type === "callout") return PLACEHOLDER_RESPONSES.callout;
    if (type === "plan") return PLACEHOLDER_RESPONSES.plan;
    return "Your inputs are behind your ambition. Connect your OpenAI API key to get personalized Overseer analysis. Until then: what are you actually avoiding today?";
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: OVERSEER_SYSTEM_PROMPT + "\n\nUser context:\n" + context },
      { role: "user", content: prompt },
    ],
    max_tokens: 500,
    temperature: 0.8,
  });

  return response.choices[0]?.message?.content || "No response generated.";
}
