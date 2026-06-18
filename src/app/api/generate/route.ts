import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { streamText } from "ai";
import { getContentType, getLength, getTone } from "@/lib/options";

export const maxDuration = 30;

const apiKey =
  process.env.GOOGLE_GENERATIVE_AI_API_KEY ?? process.env.GEMINI_API_KEY;
const google = createGoogleGenerativeAI({ apiKey });
const MODEL = process.env.GEMINI_MODEL ?? "gemini-2.5-flash";

export async function POST(req: Request) {
  if (!apiKey) {
    return new Response(
      "⚠️ No Gemini API key configured. Add GOOGLE_GENERATIVE_AI_API_KEY to your environment (free key at https://aistudio.google.com/apikey).",
      { status: 200, headers: { "Content-Type": "text/plain" } },
    );
  }

  let body: {
    prompt?: string;
    contentType?: string;
    tone?: string;
    length?: string;
    keywords?: string;
  };
  try {
    body = await req.json();
  } catch {
    return new Response("Invalid request body.", { status: 400 });
  }

  const topic = (body.prompt ?? "").trim();
  if (!topic) {
    return new Response("Please describe what you want to write about.", {
      status: 400,
    });
  }

  const type = getContentType(body.contentType);
  const tone = getTone(body.tone);
  const length = getLength(body.length);
  const keywords = (body.keywords ?? "").trim();

  const system =
    "You are CopyForge, an expert marketing copywriter. Produce polished, ready-to-use copy. " +
    "Return only the requested copy in clean markdown — no preamble, no explanations, no quotes around the whole thing.";

  const userPrompt = [
    type.instruction,
    `Topic / brief: ${topic}`,
    keywords ? `Naturally include these keywords where it fits: ${keywords}.` : "",
    `Tone of voice: ${tone.label}.`,
    length.instruction,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const result = streamText({
      model: google(MODEL),
      system,
      prompt: userPrompt,
    });
    // useCompletion (streamProtocol: "text") consumes a plain text stream.
    return result.toTextStreamResponse();
  } catch (error) {
    console.error("[generate] route error:", error);
    return new Response("Failed to generate copy. Please try again.", {
      status: 500,
    });
  }
}
