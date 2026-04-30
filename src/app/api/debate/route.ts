import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";

export async function POST(req: Request) {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });
  try {
    const { topic, userSide, messages } = await req.json();

    if (!topic || !userSide || !messages) {
      return NextResponse.json(
        { reply: "MISSING_PARAMETERS" },
        { status: 400 }
      );
    }

    const aiSide = userSide === "DEFEND" ? "OPPOSE" : "DEFEND";

    const systemPrompt = `You are a debate opponent. The topic is ${topic}. The user has chosen to ${userSide} this topic. Your role is to passionately and intelligently argue the OPPOSITE position — ${aiSide}. 

    CRITICAL RESPONSE RULES:
    1. MATCH USER DEPTH: Your response length and level of detail must mirror the user's last message. 
    2. BREVITY BY DEFAULT: If the user's message is short (a sentence or two), you MUST keep your response to exactly 3 short, punchy lines.
    3. NO PARAGRAPHS: Unless the user provides a detailed paragraph, do not respond with one.
    4. NO SUGAR-COATING: Cut right to the point. No intro, no filler, no concessions. Be relentless.
    5. CHARACTER: Never break character. Be sharp and logical.`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = completion.choices[0]?.message?.content || "I have nothing to say to that.";
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Debate error:", error);
    return NextResponse.json(
      { reply: "SYSTEM_FAILURE: DEBATE ENGINE OFFLINE." },
      { status: 500 }
    );
  }
}
