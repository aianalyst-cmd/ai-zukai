"use client";

import { useEffect, useId, useRef, useState } from "react";

type PromptCopyBoxProps = {
  /** プロンプト本文（複数行可） */
  prompt: string;
  /** 任意の見出し */
  title?: string;
  /** 対象ツール・用途などの短い補足 */
  note?: string;
  className?: string;
};

async function copyText(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fall through to textarea fallback
    }
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/**
 * ワンクリックでプロンプト本文をコピーできる枠。
 * ガイド記事などへの埋め込み用（ページ本体への組み込みは別途）。
 */
export function PromptCopyBox({ prompt, title, note, className = "" }: PromptCopyBoxProps) {
  const titleId = useId();
  const bodyId = useId();
  const noteId = useId();
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) clearTimeout(resetTimer.current);
    };
  }, []);

  async function handleCopy() {
    const ok = await copyText(prompt);
    if (resetTimer.current) clearTimeout(resetTimer.current);

    if (ok) {
      setFailed(false);
      setCopied(true);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } else {
      setCopied(false);
      setFailed(true);
      resetTimer.current = setTimeout(() => setFailed(false), 2500);
    }
  }

  const statusLabel = copied ? "コピーしました" : failed ? "コピーに失敗しました" : "";

  return (
    <section
      className={`overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50/80 dark:border-slate-700 dark:bg-slate-900/50 ${className}`.trim()}
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={note ? `${noteId} ${bodyId}` : bodyId}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-3 py-2.5 dark:border-slate-700 sm:px-4">
        {title ? (
          <h3
            id={titleId}
            className="min-w-0 flex-1 text-sm font-bold text-slate-800 dark:text-slate-100"
          >
            {title}
          </h3>
        ) : (
          <span className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-slate-400">
            コピペ用プロンプト
          </span>
        )}

        <button
          type="button"
          onClick={() => {
            void handleCopy();
          }}
          aria-label={copied ? "コピーしました" : "プロンプトをコピー"}
          className="inline-flex min-h-11 min-w-[7.5rem] shrink-0 items-center justify-center rounded-lg border border-blue-500/40 bg-blue-500 px-3.5 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-blue-400/40 dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          {copied ? "コピーしました" : "コピー"}
        </button>
      </div>

      {note ? (
        <p
          id={noteId}
          className="border-b border-slate-200 px-3 py-2 text-xs leading-5 text-slate-500 dark:border-slate-700 dark:text-slate-400 sm:px-4"
        >
          {note}
        </p>
      ) : null}

      <pre
        id={bodyId}
        tabIndex={0}
        className="max-h-[min(24rem,60vh)] overflow-auto overscroll-contain px-3 py-3 font-mono text-[0.8rem] leading-6 break-words whitespace-pre-wrap text-slate-700 [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-500 dark:text-slate-200 sm:px-4 sm:text-[0.8125rem]"
      >
        {prompt}
      </pre>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {statusLabel}
      </p>
    </section>
  );
}
