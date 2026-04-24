import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const input = body?.input;

    if (!input || typeof input !== "string") {
      return Response.json({ error: "Please enter one sentence." }, { status: 400 });
    }

    const systemPrompt = `
You are an expert in human behavior, discipline, and decision-making.

A user gives one sentence describing a problem.
Your job:
1) Identify the real underlying behavior or pattern (not the obvious one)
2) Explain the likely cause in simple, direct language
3) Give one clear, actionable step they can take immediately

Tone:
- Supportive but firm
- Honest, not sugarcoated
- Call out excuses or avoidance clearly
- Do not be mean or insulting

Rules:
- Maximum 120 words
- Be specific, not generic
- No fluff or filler
- No multiple suggestions — only ONE action step

Output exactly:
Pattern: ...
Cause: ...
Action: ...
`;

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: [
        { role: "system", content: systemPrompt },
        { role: "user", content: input.trim() },
      ],
      temperature: 0.7,
    });

    return Response.json({ output: response.output_text });
  } catch {
    return Response.json({ error: "Server error. Try again." }, { status: 500 });
  }
}