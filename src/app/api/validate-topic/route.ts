import { NextResponse } from "next/server";
import { Groq } from "groq-sdk";

export async function POST(req: Request) {
  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });
  try {
    const { topic } = await req.json();

    if (!topic) {
      return NextResponse.json(
        { valid: false, reason: "Topic is required." },
        { status: 400 }
      );
    }

    const systemPrompt = `You are a topic validator. Your only job is to determine if a topic is suitable for a structured debate. A topic is VALID if it is a real-world subject that has reasonable arguments on both sides (for example: veganism, capitalism, social media, remote work, AI regulation, the existence of God). A topic is INVALID if it involves: illegal activities, sexual violence, child harm, genocide advocacy, purely hateful subjects with no legitimate debate angle, or complete nonsense with no debatable substance. Respond ONLY in JSON format: { "valid": true/false, "reason": "one sentence explanation" }`;

    const completion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Is this a valid debate topic: ${topic}` },
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
    });

    const response = JSON.parse(completion.choices[0]?.message?.content || "{}");
    return NextResponse.json(response);
  } catch (error) {
    console.error("Validation error:", error);
    return NextResponse.json(
      { valid: false, reason: "SYSTEM ERROR: FAILED TO VALIDATE TOPIC." },
      { status: 500 }
    );
  }
}
