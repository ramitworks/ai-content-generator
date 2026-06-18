/**
 * Content-generation options shared by the form (client) and the
 * prompt builder (server) so labels and IDs never drift apart.
 */

export type ContentType = {
  id: string;
  label: string;
  emoji: string;
  /** Instruction fragment describing the desired output format. */
  instruction: string;
  placeholder: string;
};

export const CONTENT_TYPES: ContentType[] = [
  {
    id: "blog-intro",
    label: "Blog intro",
    emoji: "📝",
    instruction:
      "Write an engaging blog post introduction (2–3 short paragraphs) that hooks the reader and previews the value of the article.",
    placeholder: "e.g. The benefits of intermittent fasting for busy professionals",
  },
  {
    id: "product-description",
    label: "Product description",
    emoji: "🛍️",
    instruction:
      "Write a persuasive e-commerce product description with a punchy opening line, 3–5 benefit-driven bullet points, and a closing call to action.",
    placeholder: "e.g. A stainless-steel insulated water bottle that keeps drinks cold 24h",
  },
  {
    id: "social-post",
    label: "Social post",
    emoji: "📣",
    instruction:
      "Write 3 distinct social media post options (each 1–3 sentences) with relevant hashtags and an optional emoji. Number them 1, 2, 3.",
    placeholder: "e.g. Launch announcement for our new productivity app",
  },
  {
    id: "ad-copy",
    label: "Ad copy",
    emoji: "🎯",
    instruction:
      "Write 3 short advertising copy variations, each with a headline (max 8 words) and a one-line body. Number them and label the headline and body.",
    placeholder: "e.g. Online course teaching beginners how to invest",
  },
  {
    id: "email-subjects",
    label: "Email subject lines",
    emoji: "✉️",
    instruction:
      "Write 6 catchy email subject lines optimized for open rates. Vary the angle (curiosity, urgency, benefit, personal). Present as a numbered list.",
    placeholder: "e.g. Black Friday sale for a skincare brand",
  },
  {
    id: "tagline",
    label: "Taglines",
    emoji: "✨",
    instruction:
      "Write 5 short, memorable brand taglines (max 6 words each). Present as a numbered list.",
    placeholder: "e.g. A meal-kit delivery service for healthy eating",
  },
];

export type Tone = { id: string; label: string };

export const TONES: Tone[] = [
  { id: "professional", label: "Professional" },
  { id: "friendly", label: "Friendly" },
  { id: "witty", label: "Witty" },
  { id: "bold", label: "Bold" },
  { id: "luxurious", label: "Luxurious" },
  { id: "playful", label: "Playful" },
];

export type Length = { id: string; label: string; instruction: string };

export const LENGTHS: Length[] = [
  { id: "short", label: "Short", instruction: "Keep it concise and punchy." },
  { id: "medium", label: "Medium", instruction: "Use a moderate length." },
  { id: "long", label: "Long", instruction: "Be thorough and detailed." },
];

export function getContentType(id: string | undefined): ContentType {
  return CONTENT_TYPES.find((c) => c.id === id) ?? CONTENT_TYPES[0];
}
export function getTone(id: string | undefined): Tone {
  return TONES.find((t) => t.id === id) ?? TONES[0];
}
export function getLength(id: string | undefined): Length {
  return LENGTHS.find((l) => l.id === id) ?? LENGTHS[1];
}
