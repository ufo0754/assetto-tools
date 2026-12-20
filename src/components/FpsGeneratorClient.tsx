"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Cpu, Gauge, Monitor, RotateCcw, Sparkles } from "lucide-react";
import {
  CPU_OPTIONS,
  GPU_OPTIONS,
  MODE_OPTIONS,
  TARGET_FPS_OPTIONS,
  generateFpsPreset,
  type CpuTier,
  type GpuTier,
  type PlayMode,
  type TargetFps,
} from "@/lib/ac-data";

const STORAGE_KEY = "ac_fps_preset_v1";

export function FpsGeneratorClient() {
  const [gpu, setGpu] = useState<GpuTier>("mid-8");
  const [cpu, setCpu] = useState<CpuTier>("mid");
  const [mode, setMode] = useState<PlayMode>("no-hesi-srp");
  const [targetFps, setTargetFps] = useState<TargetFps>("90");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as Partial<{
        gpu: GpuTier;
        cpu: CpuTier;
        mode: PlayMode;
        targetFps: TargetFps;
      }>;
      if (parsed.gpu && GPU_OPTIONS.some((o) => o.id === parsed.gpu)) setGpu(parsed.gpu);
      if (parsed.cpu && CPU_OPTIONS.some((o) => o.id === parsed.cpu)) setCpu(parsed.cpu);
      if (parsed.mode && MODE_OPTIONS.some((o) => o.id === parsed.mode)) setMode(parsed.mode);
      if (parsed.targetFps && TARGET_FPS_OPTIONS.includes(parsed.targetFps)) setTargetFps(parsed.targetFps);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ gpu, cpu, mode, targetFps }));
    } catch {
      // ignore storage errors
    }
  }, [gpu, cpu, mode, targetFps]);

  const preset = generateFpsPreset(gpu, cpu, mode, targetFps);

  const handleCopy = async () => {
    const summary = [
      `Assetto Corsa CSP & Pure FPS Preset (${preset.headline})`,
      `- Extra FX: ${preset.extraFx} — ${preset.extraFxDetail}`,
      `- CSP Far Plane: ${preset.farPlane}`,
      `- Shadow Resolution: ${preset.shadows}`,
      `- Reflections: ${preset.reflections}`,
      `- Mirrors: ${preset.mirrors}`,
      `- Anti-Aliasing: ${preset.antiAliasing}`,
      `- Pure Clouds & Rain: ${preset.pureCloudsRain}`,
      `- VR / Display Pipeline: ${preset.vrPipeline}`,
      `Generated via assettocorsatools.com`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleReset = () => {
    setGpu("mid-8");
    setCpu("mid");
    setMode("no-hesi-srp");
    setTargetFps("90");
  };

  return (
    <section
      aria-label="Interactive CSP and Pure FPS Settings Generator"
      className="space-y-6 rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold sm:text-xl" style={{ color: "var(--ap-text)" }}>
            CSP &amp; Pure FPS Settings Generator
          </h2>
          <p className="text-xs sm:text-sm" style={{ color: "var(--ap-muted)" }}>
            Pick your GPU VRAM, CPU tier, session type, and target FPS to generate a community-tested starting preset for Content Manager + CSP + Pure.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--ap-accent)" }}
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied Preset" : "Copy Settings"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-80"
            style={{
              borderColor: "var(--ap-border)",
              backgroundColor: "var(--ap-recessed)",
              color: "var(--ap-text)",
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Selectors */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* GPU */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
            <Monitor className="h-3.5 w-3.5" />
            <span>1. GPU Tier &amp; VRAM</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {GPU_OPTIONS.map((opt) => {
              const active = gpu === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGpu(opt.id)}
                  className="rounded-xl border px-3 py-2 text-left text-xs transition"
                  style={{
                    borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                    backgroundColor: active ? "var(--ap-seg-active)" : "var(--ap-recessed)",
                    color: active ? "var(--ap-seg-active-text)" : "var(--ap-muted)",
                  }}
                >
                  <div className="font-semibold">{opt.label}</div>
                  <div className="text-[11px] opacity-80">{opt.examples}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CPU + Mode + Target FPS */}
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
              <Cpu className="h-3.5 w-3.5" />
              <span>2. CPU Tier</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {CPU_OPTIONS.map((opt) => {
                const active = cpu === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCpu(opt.id)}
                    className="rounded-xl border px-3 py-2 text-left text-xs transition"
                    style={{
                      borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                      backgroundColor: active ? "var(--ap-seg-active)" : "var(--ap-recessed)",
                      color: active ? "var(--ap-seg-active-text)" : "var(--ap-muted)",
                    }}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="text-[11px] opacity-80">{opt.examples}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
              <Gauge className="h-3.5 w-3.5" />
              <span>3. Play Mode</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {MODE_OPTIONS.map((opt) => {
                const active = mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setMode(opt.id)}
                    className="rounded-xl border px-3 py-2 text-left text-xs transition"
                    style={{
                      borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                      backgroundColor: active ? "var(--ap-seg-active)" : "var(--ap-recessed)",
                      color: active ? "var(--ap-seg-active-text)" : "var(--ap-muted)",
                    }}
                  >
                    <div className="font-semibold">{opt.label}</div>
                    <div className="text-[11px] opacity-80">{opt.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
              <Sparkles className="h-3.5 w-3.5" />
              <span>4. Target FPS / Refresh</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TARGET_FPS_OPTIONS.map((fps) => {
                const active = targetFps === fps;
                return (
                  <button
                    key={fps}
                    type="button"
                    onClick={() => setTargetFps(fps)}
                    className="rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition"
                    style={{
                      borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                      backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                      color: active ? "#ffffff" : "var(--ap-muted)",
                    }}
                  >
                    {fps} FPS
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Generated Output */}
      <div
        className="space-y-4 rounded-xl border p-4"
        style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--ap-border)" }}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
              Community-Tested Starting Preset
            </p>
            <h3 className="text-base font-bold sm:text-lg" style={{ color: "var(--ap-text)" }}>
              {preset.headline}
            </h3>
          </div>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{ backgroundColor: "rgba(220, 38, 38, 0.16)", color: "var(--ap-accent)" }}
          >
            {preset.expectedGain}
          </span>
        </div>

        <p className="text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-muted)" }}>
          {preset.bottleneckNote}
        </p>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border p-3" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
              CSP Extra FX
            </div>
            <div className="mt-1 text-sm font-bold" style={{ color: "var(--ap-accent)" }}>
              {preset.extraFx}
            </div>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              {preset.extraFxDetail}
            </p>
          </div>

          <div className="rounded-xl border p-3" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
              CSP Far Plane
            </div>
            <div className="mt-1 text-sm font-bold" style={{ color: "var(--ap-gold)" }}>
              {preset.farPlane}
            </div>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              CSP → Graphics Adjustments (default 30,000m kills traffic &amp; VR frametimes).
            </p>
          </div>

          <div className="rounded-xl border p-3" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
              Shadows &amp; Reflections
            </div>
            <div className="mt-1 text-sm font-bold" style={{ color: "var(--ap-text)" }}>
              {preset.shadows}
            </div>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              Reflections: {preset.reflections}
            </p>
          </div>

          <div className="rounded-xl border p-3" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
              Mirrors &amp; Anti-Aliasing
            </div>
            <div className="mt-1 text-sm font-bold" style={{ color: "var(--ap-text)" }}>
              {preset.antiAliasing}
            </div>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              Mirrors: {preset.mirrors}
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border p-3" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
              Pure Clouds, Rain &amp; Post-Processing
            </div>
            <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-text)" }}>
              {preset.pureCloudsRain}
            </p>
          </div>

          <div className="rounded-xl border p-3" style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}>
            <div className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ap-muted)" }}>
              VR OpenXR / Display Pipeline
            </div>
            <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: "var(--ap-text)" }}>
              {preset.vrPipeline}
            </p>
          </div>
        </div>

        <ul className="space-y-1.5 pt-1 text-xs" style={{ color: "var(--ap-muted)" }}>
          {preset.quickTips.map((tip) => (
            <li key={tip} className="flex items-start gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: "var(--ap-gold)" }} />
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        <p
          className="rounded-lg border px-3 py-2 text-xs leading-relaxed"
          style={{
            backgroundColor: "var(--ap-surface)",
            borderColor: "var(--ap-border)",
            color: "var(--ap-muted)",
          }}
        >
          <strong style={{ color: "var(--ap-text)" }}>Baseline note:</strong> Outputs are community-tested starting presets, not hardware-specific benchmarks. Actual FPS depends on your PP filter, track/mod and AI traffic density, and installed CSP version.
        </p>
      </div>
    </section>
  );
}
