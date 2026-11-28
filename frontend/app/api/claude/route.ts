import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // 1. If Java Backend URL is specified, query Java Spring Boot service first:
    const javaBackendUrl = process.env.JAVA_BACKEND_URL;
    if (javaBackendUrl) {
      try {
        const javaRes = await fetch(`${javaBackendUrl}/api/chat`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: message }),
        });
        if (javaRes.ok) {
          const javaData = await javaRes.json();
          return NextResponse.json({ reply: javaData.reply || javaData.response });
        }
      } catch (err) {
        console.warn("Java backend unreachable, falling back to Anthropic API directly.");
      }
    }

    // 2. Direct Anthropic Claude API integration (if ANTHROPIC_API_KEY is provided in Vercel environment):
    const anthropicApiKey = process.env.ANTHROPIC_API_KEY;
    if (anthropicApiKey) {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": anthropicApiKey,
          "anthropic-version": "2023-06-01",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-3-5-sonnet-20241022",
          max_tokens: 300,
          system: "You are the friendly, energetic AI Guide for EliteElectra, a premier university technology and innovation club. You help students understand club events, tracks (AI/ML, Web, Electronics & Systems, Hackathons), and membership details. Keep answers concise, helpful, and welcoming.",
          messages: [{ role: "user", content: message }],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const replyText = data.content?.[0]?.text || "Thanks for your question! Come visit us at the innovation lab.";
        return NextResponse.json({ reply: replyText });
      }
    }

    // 3. Smart local fallback response
    let defaultReply = "EliteElectra is the university's premier innovation community! We host hackathons, hands-on workshops, and project labs open to all years.";
    const lower = message.toLowerCase();
    if (lower.includes("event") || lower.includes("hackathon") || lower.includes("workshop")) {
      defaultReply = "Our flagship event is the Campus Hackathon 2026 on Dec 12-14 in the Main Tech Auditorium, followed by a Full-Stack Masterclass on Dec 20!";
    } else if (lower.includes("join") || lower.includes("freshman") || lower.includes("first year") || lower.includes("eligibility")) {
      defaultReply = "Yes! All undergraduate and graduate students of any major or year are welcome. Fill out the application form at the bottom of the page to get your Discord invite.";
    }

    return NextResponse.json({ reply: defaultReply });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 });
  }
}
