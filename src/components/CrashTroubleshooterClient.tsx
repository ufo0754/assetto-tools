"use client";

import { useState } from "react";
import { AlertTriangle, Check, CheckSquare, Copy, RotateCcw, Square } from "lucide-react";
import { CRASH_SYMPTOMS } from "@/lib/ac-data";

export function CrashTroubleshooterClient() {
  const [selectedId, setSelectedId] = useState<string>(CRASH_SYMPTOMS[0].id);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const symptom = CRASH_SYMPTOMS.find((s) => s.id === selectedId) ?? CRASH_SYMPTOMS[0];
  const completedCount = symptom.steps.filter((_, idx) => checkedSteps[`${symptom.id}-${idx}`]).length;

  const toggleStep = (idx: number) => {
    const key = `${symptom.id}-${idx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetCurrent = () => {
    setCheckedSteps((prev) => {
      const next = { ...prev };
      symptom.steps.forEach((_, idx) => {
        delete next[`${symptom.id}-${idx}`];
      });
      return next;
    });
  };

  const copyChecklist = async () => {
    const text = [
      `Assetto Corsa Fix Checklist — ${symptom.title}`,
      `Root Cause: ${symptom.rootCause}`,
      ...symptom.steps.map((s, i) => `${i + 1}. ${s}`),
      `Tip: ${symptom.preventionTip}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      aria-label="Interactive Content Manager and CSP Crash Troubleshooter"
      className="space-y-5 rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="space-y-1">
        <h2 className="text-lg font-semibold sm:text-xl" style={{ color: "var(--ap-text)" }}>
          Select Your Error or Crash Symptom
        </h2>
        <p className="text-xs sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          Choose the exact issue you see in Content Manager or in-game to get a step-by-step fix checklist.
        </p>
      </div>

      {/* Symptom Selector Buttons */}
      <div className="flex flex-wrap gap-2">
        {CRASH_SYMPTOMS.map((item) => {
          const active = item.id === symptom.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className="rounded-xl border px-3 py-2 text-left text-xs font-semibold transition"
              style={{
                borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                color: active ? "#ffffff" : "var(--ap-text)",
              }}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Active Symptom Diagnosis */}
      <div
        className="space-y-4 rounded-xl border p-4"
        style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-3" style={{ borderColor: "var(--ap-border)" }}>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                style={{ backgroundColor: "rgba(234, 179, 8, 0.16)", color: "var(--ap-gold)" }}
              >
                {symptom.badge}
              </span>
              <span className="text-xs font-medium" style={{ color: "var(--ap-muted)" }}>
                {completedCount}/{symptom.steps.length} steps checked
              </span>
            </div>
            <h3 className="text-base font-bold sm:text-lg" style={{ color: "var(--ap-text)" }}>
              {symptom.title}
            </h3>
            <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
              {symptom.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={copyChecklist}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: "var(--ap-accent)" }}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy Steps"}
            </button>
            <button
              type="button"
              onClick={resetCurrent}
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-80"
              style={{
                borderColor: "var(--ap-border)",
                backgroundColor: "var(--ap-surface)",
                color: "var(--ap-text)",
              }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        <div
          className="flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed sm:text-sm"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--ap-gold)" }} />
          <div>
            <span className="font-semibold" style={{ color: "var(--ap-text)" }}>
              Likely Root Cause:{" "}
            </span>
            <span style={{ color: "var(--ap-muted)" }}>{symptom.rootCause}</span>
          </div>
        </div>

        <ol className="space-y-2">
          {symptom.steps.map((step, idx) => {
            const done = !!checkedSteps[`${symptom.id}-${idx}`];
            return (
              <li key={step}>
                <button
                  type="button"
                  onClick={() => toggleStep(idx)}
                  className="flex w-full items-start gap-3 rounded-xl border p-3 text-left text-xs leading-relaxed transition sm:text-sm"
                  style={{
                    backgroundColor: "var(--ap-surface)",
                    borderColor: done ? "var(--ap-accent)" : "var(--ap-border)",
                    color: done ? "var(--ap-muted)" : "var(--ap-text)",
                  }}
                >
                  {done ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--ap-accent)" }} />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--ap-muted)" }} />
                  )}
                  <span className={done ? "line-through opacity-75" : ""}>
                    <strong className="mr-1.5">Step {idx + 1}:</strong>
                    {step}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          <strong style={{ color: "var(--ap-gold)" }}>Prevention Tip:</strong> {symptom.preventionTip}
        </p>
      </div>
    </section>
  );
}
