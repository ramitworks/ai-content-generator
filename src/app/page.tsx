"use client";

import { useCompletion } from "@ai-sdk/react";
import { useState } from "react";
import { Check, Copy, Loader2, Sparkles, Square } from "lucide-react";
import { MarkdownMessage } from "@/components/markdown";
import {
  CONTENT_TYPES,
  LENGTHS,
  TONES,
  getContentType,
} from "@/lib/options";

const GITHUB_URL = "https://github.com/ramitworks";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.31-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.87.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export default function Home() {
  const [contentType, setContentType] = useState(CONTENT_TYPES[0].id);
  const [topic, setTopic] = useState("");
  const [keywords, setKeywords] = useState("");
  const [tone, setTone] = useState(TONES[0].id);
  const [length, setLength] = useState(LENGTHS[1].id);
  const [copied, setCopied] = useState(false);

  const { completion, complete, isLoading, stop, error } = useCompletion({
    api: "/api/generate",
    streamProtocol: "text",
  });

  const activeType = getContentType(contentType);

  function generate() {
    if (!topic.trim() || isLoading) return;
    setCopied(false);
    complete(topic, { body: { contentType, tone, length, keywords } });
  }

  async function copyOutput() {
    if (!completion) return;
    await navigator.clipboard.writeText(completion);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-lg">
              ⚒️
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">
                CopyForge{" "}
                <span className="font-normal text-muted">· AI copywriter</span>
              </p>
              <p className="text-xs text-muted">AI Content Generator demo</p>
            </div>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-8 w-8 place-items-center rounded-lg border border-border text-muted transition hover:border-border-strong hover:text-foreground"
            aria-label="GitHub"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-6 px-4 py-6 lg:grid-cols-[minmax(0,420px)_1fr]">
        {/* ---- Controls ---- */}
        <section className="flex flex-col gap-5">
          <div>
            <label className="mb-2 block text-xs font-medium text-muted">
              Content type
            </label>
            <div className="grid grid-cols-2 gap-2">
              {CONTENT_TYPES.map((t) => {
                const active = t.id === contentType;
                return (
                  <button
                    key={t.id}
                    onClick={() => setContentType(t.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                      active
                        ? "border-accent/60 bg-accent-soft text-foreground"
                        : "border-border bg-surface text-muted hover:border-border-strong hover:text-foreground"
                    }`}
                  >
                    <span className="text-base">{t.emoji}</span>
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-muted">
              What should it be about?
            </label>
            <textarea
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              rows={3}
              placeholder={activeType.placeholder}
              className="w-full resize-none rounded-xl border border-border bg-surface px-3.5 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-border-strong"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-muted">
              Keywords <span className="text-muted/50">(optional)</span>
            </label>
            <input
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="comma, separated, keywords"
              className="w-full rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm outline-none transition placeholder:text-muted/60 focus:border-border-strong"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-2 block text-xs font-medium text-muted">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-border-strong"
              >
                {TONES.map((t) => (
                  <option key={t.id} value={t.id} className="bg-surface-2">
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium text-muted">
                Length
              </label>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-border-strong"
              >
                {LENGTHS.map((l) => (
                  <option key={l.id} value={l.id} className="bg-surface-2">
                    {l.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {isLoading ? (
            <button
              onClick={stop}
              className="flex items-center justify-center gap-2 rounded-xl bg-surface-2 px-4 py-3 text-sm font-medium transition hover:bg-white/10"
            >
              <Square className="h-4 w-4 fill-current" /> Stop
            </button>
          ) : (
            <button
              onClick={generate}
              disabled={!topic.trim()}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white transition enabled:hover:opacity-90 disabled:opacity-30"
            >
              <Sparkles className="h-4 w-4" /> Generate copy
            </button>
          )}
        </section>

        {/* ---- Output ---- */}
        <section className="flex flex-col">
          <div className="flex min-h-[60vh] flex-1 flex-col rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <p className="text-xs font-medium text-muted">
                {activeType.emoji} {activeType.label} output
              </p>
              {completion && !isLoading && (
                <button
                  onClick={copyOutput}
                  className="flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1 text-xs text-muted transition hover:border-border-strong hover:text-foreground"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {error && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error.message || "Generation failed. Is the Gemini key set?"}
                </div>
              )}

              {!completion && !isLoading && !error && (
                <div className="flex h-full flex-col items-center justify-center text-center text-muted">
                  <Sparkles className="mb-3 h-8 w-8 text-accent-2/70" />
                  <p className="text-sm">
                    Pick a content type, describe your topic, and hit{" "}
                    <span className="text-foreground">Generate</span>.
                  </p>
                  <p className="mt-1 text-xs text-muted/60">
                    Your copy will stream in here.
                  </p>
                </div>
              )}

              {(completion || isLoading) && (
                <>
                  <MarkdownMessage content={completion} />
                  {isLoading && (
                    <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-accent-2 align-middle" />
                  )}
                </>
              )}
            </div>
          </div>
          <p className="mt-3 text-center text-[0.7rem] text-muted/60">
            Powered by Google Gemini via the Vercel AI SDK · Demo by Ramit
          </p>
        </section>
      </main>
    </div>
  );
}
