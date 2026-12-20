export type GpuTier = "entry-4-6" | "mid-8" | "upper-12" | "high-16" | "flagship-24";
export type CpuTier = "budget" | "mid" | "high-x3d";
export type PlayMode = "single-track" | "no-hesi-srp" | "vr-openxr";
export type TargetFps = "60" | "90" | "120" | "144";

export interface FpsPresetOutput {
  headline: string;
  bottleneckNote: string;
  extraFx: string;
  extraFxDetail: string;
  farPlane: string;
  shadows: string;
  reflections: string;
  mirrors: string;
  antiAliasing: string;
  pureCloudsRain: string;
  vrPipeline: string;
  expectedGain: string;
  quickTips: string[];
}

export const GPU_OPTIONS: { id: GpuTier; label: string; examples: string }[] = [
  { id: "entry-4-6", label: "Entry (4–6 GB VRAM)", examples: "GTX 1650 / 1660 / RTX 3050" },
  { id: "mid-8", label: "Mid-Range (8 GB VRAM)", examples: "RTX 3060 Ti / 4060 / RX 6600 XT" },
  { id: "upper-12", label: "Upper-Mid (12 GB VRAM)", examples: "RTX 3060 12G / 4070 / RX 7700 XT" },
  { id: "high-16", label: "High-End (16 GB VRAM)", examples: "RTX 4070 Ti Super / 4080 / RX 7900" },
  { id: "flagship-24", label: "Flagship (24 GB+ VRAM)", examples: "RTX 3090 / 4090 / 5090" },
];

export const CPU_OPTIONS: { id: CpuTier; label: string; examples: string }[] = [
  { id: "budget", label: "Budget (4–6 Core)", examples: "i5-9400 / Ryzen 5 3600" },
  { id: "mid", label: "Mid-Range (6–8 Core)", examples: "i5-12400 / Ryzen 5 5600 / 7600" },
  { id: "high-x3d", label: "High-End / X3D", examples: "Ryzen 7 5800X3D / 7800X3D / 9800X3D / i7-14700K" },
];

export const MODE_OPTIONS: { id: PlayMode; label: string; desc: string }[] = [
  { id: "single-track", label: "Single-Player Track", desc: "Hotlaps, AI grid races, Nordschleife" },
  { id: "no-hesi-srp", label: "No Hesi / Shutoko Traffic", desc: "Dense online highway traffic & night lights" },
  { id: "vr-openxr", label: "VR Headset (OpenXR)", desc: "Quest 3, Reverb G2, Pimax, Valve Index" },
];

export const TARGET_FPS_OPTIONS: TargetFps[] = ["60", "90", "120", "144"];

export function generateFpsPreset(
  gpu: GpuTier,
  cpu: CpuTier,
  mode: PlayMode,
  targetFps: TargetFps
): FpsPresetOutput {
  const highTarget = targetFps === "120" || targetFps === "144";
  const isTraffic = mode === "no-hesi-srp";
  const isVr = mode === "vr-openxr";

  // Extra FX logic (biggest GPU drain in CSP)
  let extraFx = "OFF (Recommended)";
  let extraFxDetail =
    "Disable Extra FX entirely (or turn off SSLR, Local Reflections, and Ambient Occlusion) to recover 15–35+ FPS immediately.";

  if (!isVr && !isTraffic && (gpu === "high-16" || gpu === "flagship-24") && !highTarget) {
    extraFx = "ON (Trimmed)";
    extraFxDetail =
      "Keep Extra FX enabled for subtle reflections, but disable Heavy SSLR hi-res mode and external ReShade overlays.";
  } else if (!isVr && gpu === "flagship-24" && !isTraffic) {
    extraFx = "ON (Selective)";
    extraFxDetail =
      "Enable Local Reflections (Low/Medium) and Temporal AA only if using Pure LCS; turn off SSLR if frame drops occur in rain.";
  } else if (isTraffic && gpu === "flagship-24" && targetFps === "60") {
    extraFx = "ON (Lightweight)";
    extraFxDetail =
      "Only keep Extra FX active at 60 FPS cap with SSLR set to Simple; otherwise disable Extra FX for smoother highway frametimes.";
  }

  // Far Plane logic (CSP -> Graphics Adjustments)
  let farPlane = "12,000 m (Day) / 10,000 m (Traffic)";
  if (isVr) {
    farPlane = cpu === "high-x3d" ? "5,500–6,000 m" : "4,000–5,000 m";
  } else if (isTraffic) {
    farPlane = cpu === "budget" ? "8,000 m" : cpu === "mid" ? "9,500–10,000 m" : "10,000–12,000 m";
  } else {
    farPlane = gpu === "entry-4-6" || cpu === "budget" ? "10,000 m" : "12,000–15,000 m";
  }

  // Shadows
  let shadows = "2048 x 2048";
  if (gpu === "entry-4-6" || (isVr && gpu === "mid-8") || (isTraffic && highTarget && gpu === "mid-8")) {
    shadows = "1024 x 1024";
  } else if (!isVr && !isTraffic && gpu === "flagship-24" && targetFps === "60") {
    shadows = "2048 x 2048 (4096 optional on dry tracks)";
  }

  // Reflections
  let reflections = "512 x 512 · 2 faces/frame";
  if (gpu === "entry-4-6") {
    reflections = "512 x 512 · Static (0 faces/frame)";
  } else if (isVr || (isTraffic && (gpu === "mid-8" || cpu === "budget"))) {
    reflections = "512 x 512 · 1–2 faces/frame";
  } else if (!isVr && !isTraffic && (gpu === "high-16" || gpu === "flagship-24")) {
    reflections = "1024 x 1024 · 2 faces/frame";
  }

  // Mirrors
  const mirrors =
    isVr || isTraffic || gpu === "entry-4-6" || gpu === "mid-8"
      ? "256 x 1024 (Real Mirrors: Low/Off)"
      : "512 x 1024 (Real Mirrors: Standard)";

  // Anti-Aliasing
  let antiAliasing = "4x MSAA + FXAA Off";
  if (gpu === "entry-4-6") {
    antiAliasing = "2x MSAA + AMD FidelityFX CAS (or FXAA On)";
  } else if (isVr) {
    antiAliasing = gpu === "high-16" || gpu === "flagship-24" ? "4x MSAA (FXAA Off)" : "2x MSAA + CAS Sharpening";
  } else if (isTraffic && highTarget && gpu === "mid-8") {
    antiAliasing = "2x MSAA + FXAA Off";
  }

  // Pure Clouds & Rain
  let pureCloudsRain = "Pure 2D Clouds · Rain Particles Medium";
  if (isVr || isTraffic || gpu === "entry-4-6" || gpu === "mid-8") {
    pureCloudsRain = "Pure 2D Skydome Clouds (Low-cost) · Rain Spray & Particles Low · ReShade OFF";
  } else if (gpu === "high-16" || gpu === "flagship-24") {
    pureCloudsRain = "Pure 3D Volumetric Clouds (Medium) · Rain Particles Medium · ReShade OFF";
  }

  // VR OpenXR Pipeline
  const vrPipeline = isVr
    ? "OpenComposite + VDXR (Virtual Desktop) or Oculus OpenXR + OpenXR Toolkit Fixed Foveated Rendering (Quality/Performance) · SteamVR Bypassed"
    : "Flatscreen Mode — Keep SteamVR disabled and run Borderless/Fullscreen with AMD FidelityFX CAS if needed.";

  const bottleneckNote = isTraffic
    ? cpu === "high-x3d"
      ? "Traffic servers are heavily single-thread CPU bound, but your X3D/high-IPC CPU handles AI draw calls well—keep Extra FX off to prevent GPU spikes at night."
      : "No Hesi / Shutoko servers are severely CPU draw-call bound. Clamping CSP Far Plane and disabling Extra FX delivers the biggest stutter reduction."
    : isVr
      ? "VR renders dual high-res eyes every frame. Bypassing SteamVR with OpenComposite + VDXR and enabling OpenXR Toolkit foveated rendering is mandatory."
      : "Single-player track sessions are mostly GPU-bound when using Pure PP filters. Controlling Extra FX, Shadows, and MSAA keeps frametimes flat.";

  const expectedGain = isVr
    ? "+25% to +45% VR frametime headroom vs. SteamVR defaults"
    : isTraffic
      ? "+20 to +45 FPS & far fewer highway micro-stutters vs. default 30,000m Far Plane"
      : "+15 to +35 FPS vs. default Extra FX ON preset";

  const quickTips: string[] = [
    `Set CSP → Graphics Adjustments → Far Plane to ${farPlane} (replaces default 30,000m).`,
    "Uninstall legacy Sol completely before running Pure on modern CSP builds.",
    "Turn off external ReShade presets when chasing stable frametimes.",
  ];

  if (isTraffic) {
    quickTips.push("In CSP → Smart Mirror, disable High-Quality reflections and cap mirror render distance.");
  }
  if (isVr) {
    quickTips.push("Set Rendering Mode to OpenVR in Content Manager, then switch runtime to OpenComposite + VDXR.");
  }

  return {
    headline: `${MODE_OPTIONS.find((m) => m.id === mode)?.label} · ${targetFps} FPS Target`,
    bottleneckNote,
    extraFx,
    extraFxDetail,
    farPlane,
    shadows,
    reflections,
    mirrors,
    antiAliasing,
    pureCloudsRain,
    vrPipeline,
    expectedGain,
    quickTips,
  };
}

export interface PresetReferenceRow {
  profile: string;
  hardware: string;
  extraFx: string;
  farPlane: string;
  shadows: string;
  reflections: string;
  msaa: string;
  notes: string;
}

export const REFERENCE_PRESETS: readonly PresetReferenceRow[] = [
  {
    profile: "Budget 1080p Track (60 FPS)",
    hardware: "GTX 1660 / RTX 3050 (6 GB)",
    extraFx: "OFF",
    farPlane: "10,000 m",
    shadows: "1024 x 1024",
    reflections: "512 x 512 (Static)",
    msaa: "2x MSAA",
    notes: "Pure 2D clouds, ReShade off, Mirror 256x1024",
  },
  {
    profile: "Mid-Range No Hesi / SRP (90+ FPS)",
    hardware: "RTX 4060 / 3060 Ti (8 GB)",
    extraFx: "OFF",
    farPlane: "9,500 m",
    shadows: "1024–2048",
    reflections: "512 x 512 (1–2 faces)",
    msaa: "2x–4x MSAA",
    notes: "Huge CPU draw-call savings on Shutoko night servers",
  },
  {
    profile: "Upper-Mid 1440p Track (120 FPS)",
    hardware: "RTX 4070 / RX 7700 XT (12 GB)",
    extraFx: "OFF (or SSLR Off)",
    farPlane: "12,000 m",
    shadows: "2048 x 2048",
    reflections: "512 x 512 (2 faces)",
    msaa: "4x MSAA",
    notes: "Balanced Pure PP filter, Mirror 512x1024",
  },
  {
    profile: "High-End No Hesi Night Rain (120+ FPS)",
    hardware: "RTX 4080 + 7800X3D (16 GB)",
    extraFx: "OFF",
    farPlane: "10,000–12,000 m",
    shadows: "2048 x 2048",
    reflections: "512 x 512 (2 faces)",
    msaa: "4x MSAA",
    notes: "Trim Pure rain particles; disable SSLR in heavy traffic",
  },
  {
    profile: "VR OpenXR Quest 3 (72–90 Hz)",
    hardware: "RTX 4070 / 4070 Ti Super",
    extraFx: "OFF",
    farPlane: "4,500–5,500 m",
    shadows: "1024–2048",
    reflections: "512 x 512 (1–2 faces)",
    msaa: "2x–4x MSAA",
    notes: "OpenComposite + VDXR + OpenXR Toolkit Foveated Rendering",
  },
  {
    profile: "Flagship VR / 4K Showcase",
    hardware: "RTX 4090 + 9800X3D (24 GB)",
    extraFx: "OFF in VR / Selective 4K",
    farPlane: "6,000 m VR / 15,000 m 4K",
    shadows: "2048 x 2048",
    reflections: "1024 x 1024 (2 faces)",
    msaa: "4x MSAA",
    notes: "Keep ReShade disabled for consistent 1% lows",
  },
];

export interface CrashSymptom {
  id: string;
  title: string;
  badge: string;
  summary: string;
  rootCause: string;
  steps: string[];
  preventionTip: string;
}

export const CRASH_SYMPTOMS: readonly CrashSymptom[] = [
  {
    id: "race-cancelled",
    title: "Race Cancelled / Unexpected Error",
    badge: "Most Common",
    summary: "Session aborts back to Content Manager right after loading screen with 'Race cancelled' or an unspecified crash log.",
    rootCause:
      "Usually triggered by a corrupted CSP shader cache, missing car/track dependency on a multiplayer server, outdated CSP build, or broken config files in Documents\\Assetto Corsa\\cfg.",
    steps: [
      "Open Content Manager → Settings → Custom Shaders Patch → About & Updates and verify you are on a recommended stable CSP version (or matching Preview build if the server requires RainFX).",
      "Clear the shader cache: delete or rename Documents\\Assetto Corsa\\cfg\\extension\\cache (or toggle CSP clean reinstall) and test a vanilla Kunos car on Monza first.",
      "If vanilla Kunos loads fine but a modded server fails, check the server's Discord/launcher for missing car pack updates or checksum mismatches.",
      "Verify Steam game files (Steam → Assetto Corsa → Properties → Installed Files → Verify integrity) if base Kunos files were overwritten.",
      "Back up and reset Documents\\Assetto Corsa\\cfg (move the folder to Desktop temporarily) to rule out corrupted video.ini or controls.ini.",
    ],
    preventionTip: "Always test a single-player Kunos car + Monza session first to separate base AC/CSP crashes from server mod issues.",
  },
  {
    id: "black-sky-pure",
    title: "Black Sky / Pure Weather Broken",
    badge: "Pure & WeatherFX",
    summary: "The sky renders completely black, blindingly white, or flickers after installing Pure or updating CSP.",
    rootCause:
      "Legacy Sol files conflicting with Pure, an outdated CSP version that does not match your Pure release, or a Sol-only PP filter selected while running Pure.",
    steps: [
      "Run the Sol uninstaller script (sol_uninstall.bat) or manually remove old Sol files from assettocorsa\\extension\\weather\\sol and apps\\python\\sol_config.",
      "Do NOT drag-and-drop Pure into Content Manager—extract the Pure archive manually into your root Assetto Corsa folder as instructed by Pure's install guide.",
      "In Content Manager → Settings → Custom Shaders Patch → Weather FX, set Weather style to 'Pure' (Gamma or LCS matching your chosen PP filter) and Controller script to 'Pure'.",
      "In Settings → Assetto Corsa → Video, select a Pure-compatible Post-Processing filter (such as 'pure', 'pureLCS', or 'pureCandy') instead of an old Sol filter.",
      "Update CSP to the minimum version required by your Pure release (CSP Public or Preview).",
    ],
    preventionTip: "Never mix Sol PP filters with Pure LCS weather mode; match Gamma filters to Pure Gamma and LCS filters to Pure LCS.",
  },
  {
    id: "no-hesi-missing-cars",
    title: "No Hesi / SRP Missing Cars or Checksum Error",
    badge: "Traffic Servers",
    summary: "Cannot join No Hesi or Shutoko Revival Project (SRP) servers due to missing content, red car icons, or checksum mismatch.",
    rootCause:
      "Missing official Kunos DLC (Japanese Pack / Dream Packs), outdated server car pack version, or modified car physics/data files causing server checksum rejection.",
    steps: [
      "Confirm you own the required official Assetto Corsa DLCs (Ultimate Edition is strongly recommended for No Hesi and SRP servers).",
      "Download the exact latest car pack and Shutoko Revival Project map version pinned in the server's official Discord or launcher—do not mix old and new car pack zips.",
      "Delete the old conflicting car folder in assettocorsa\\content\\cars before extracting the updated pack so stale data.acd files do not trigger checksum errors.",
      "Ensure Content Manager → Online → 'Allow missing DLC' is NOT relied on for cars you actually need to drive; install all required dependencies.",
      "Confirm your CSP version meets the server's minimum required version shown in the server info panel.",
    ],
    preventionTip: "Use clean extraction when updating SRP or No Hesi car packs rather than overwriting half-updated folders.",
  },
  {
    id: "vr-openxr-crash",
    title: "VR OpenXR / OpenComposite Launch Crash",
    badge: "VR Setup",
    summary: "Assetto Corsa crashes immediately on VR launch, displays a black headset view, or falls back to laggy SteamVR.",
    rootCause:
      "Conflicting OpenVR DLLs, wrong active OpenXR runtime (SteamVR instead of VDXR/Oculus), or an incompatible OpenXR Toolkit overlay setting.",
    steps: [
      "Set Content Manager → Settings → Assetto Corsa → Video → Rendering Mode to 'OpenVR' (OpenComposite hooks into OpenVR to translate calls to OpenXR).",
      "Switch your active OpenXR runtime to VDXR (inside Virtual Desktop Streamer) or Oculus OpenXR (inside Meta Quest Link PC app)—do not leave SteamVR as the active runtime.",
      "Verify that openvr_api.dll in your Assetto Corsa root folder is the OpenComposite build (or use the OpenComposite system-wide switcher).",
      "Temporarily disable OpenXR Toolkit (Safe Mode) to verify whether a specific foveated rendering or Turbo Mode toggle is causing the crash.",
      "Disable CSP Extra FX and AMD/NVIDIA overlay hooks (GeForce Experience / RivaTuner / MSI Afterburner) while testing VR launch.",
    ],
    preventionTip: "Keep a backup copy of the original Steam openvr_api.dll before swapping in OpenComposite.",
  },
  {
    id: "csp-version-mismatch",
    title: "CSP Preview vs. Public Version Mismatch",
    badge: "RainFX & CSP",
    summary: "Rain does not appear on windshield/track, or CSP warns of unsupported features and crashes on wet servers.",
    rootCause:
      "RainFX requires a CSP Preview build (Patreon), whereas the free Public CSP build does not include active rain rendering. Running an older CSP build with a newer Pure release also breaks WeatherFX.",
    steps: [
      "Open Content Manager → Settings → Custom Shaders Patch → About & Updates and check whether your installed version ends with '-preview'.",
      "If you need RainFX for wet No Hesi or endurance servers, install a current CSP Preview zip via Content Manager drag-and-drop or manual extraction.",
      "If you only use free Public CSP, switch to a dry weather preset and disable RainFX debug overrides so scripts do not throw errors.",
      "After changing CSP versions, restart Content Manager completely before launching a track session.",
    ],
    preventionTip: "Match your Pure release notes to the exact minimum CSP version before upgrading either component.",
  },
  {
    id: "traffic-micro-stutter",
    title: "Micro-Stutter & FPS Drops in Highway Traffic",
    badge: "Performance",
    summary: "Framerate looks okay on paper (70–90 FPS) but stutters every few seconds on Shutoko or No Hesi servers.",
    rootCause:
      "Default 30,000m CSP Far Plane flooding single-thread CPU draw calls, VRAM overflow from 4K shadows/mirrors, or background overlays competing with the main render thread.",
    steps: [
      "Open CSP → Graphics Adjustments and drop Far Plane from 30,000m down to 8,000–10,000m.",
      "Disable CSP → Extra FX completely (turning off SSLR and Local Reflections instantly lowers frame-time spikes).",
      "Lower Video → Shadow Resolution to 1024x1024 or 2048x2048, Reflections to 512x512 (1–2 faces/frame), and Mirror Resolution to 256x1024.",
      "In Pure Config, switch to 2D clouds and reduce rain/spray particle density on night traffic servers.",
      "Cap FPS 3–5 frames below your average 1% ceiling (or monitor refresh) in Video settings so the CPU never hits 100% saturation.",
    ],
    preventionTip: "Watch the CSP Render Stats app in-game: if CPU frame time exceeds GPU frame time, reduce Far Plane and reflection faces first.",
  },
];

export interface WheelbasePreset {
  wheel: string;
  driveType: string;
  torque: string;
  driverSoftware: string;
  inGameGain: string;
  minForce: string;
  lutNeeded: string;
  roadKerbSlip: string;
  cspFfbNote: string;
}

export const WHEELBASE_PRESETS: readonly WheelbasePreset[] = [
  {
    wheel: "Logitech G29 / G920 / G923",
    driveType: "Gear-Driven",
    torque: "2.1–2.3 Nm",
    driverSoftware: "G HUB: 900° rotation, Centering Spring OFF, Sensitivity 50%",
    inGameGain: "80–100%",
    minForce: "0% with LUT (or 8–12% without LUT)",
    lutNeeded: "Yes — WheelCheck + LUT Generator (or light CSP FFB Tweaks) removes center deadzone",
    roadKerbSlip: "Road 10–15% · Kerb 15–20% · Slip 10–20%",
    cspFfbNote: "Enable CSP FFB Tweaks → Range compression (110–125%) if skipping a custom LUT.",
  },
  {
    wheel: "Thrustmaster T300RS / TX",
    driveType: "Dual-Belt",
    torque: "3.9 Nm",
    driverSoftware: "Control Panel: Overall 75–85%, Constant 100%, Periodic 100%, Spring/Damper 0%",
    inGameGain: "75–85%",
    minForce: "0–2%",
    lutNeeded: "No — Belt response is already linear; a LUT can make steering feel notched",
    roadKerbSlip: "Road 10–15% · Kerb 15–20% · Slip 10–15%",
    cspFfbNote: "Keep overall strength under 85% in long sessions to avoid thermal FFB fade.",
  },
  {
    wheel: "Moza R5",
    driveType: "Direct Drive",
    torque: "5.5 Nm",
    driverSoftware: "Moza Pit House: 100% Max Torque, Natural Damper 15–20%, Friction 10%, Inertia 100–120%",
    inGameGain: "60–70%",
    minForce: "0%",
    lutNeeded: "No — Direct Drive motors are linear; never apply a LUT",
    roadKerbSlip: "Road 0–10% · Kerb 10–15% · Slip 0–10%",
    cspFfbNote: "Enable CSP FFB Tweaks → Alternative / Extended FFB script (or Gyroscopic effect) for crisp front-tire grip feel.",
  },
  {
    wheel: "Moza R9",
    driveType: "Direct Drive",
    torque: "9.0 Nm",
    driverSoftware: "Moza Pit House: 100% Max Torque, Natural Damper 15–25%, Friction 10%, Wheel Speed 100%",
    inGameGain: "50–60%",
    minForce: "0%",
    lutNeeded: "No — Direct Drive; keep FFB Clip app open to avoid saturation",
    roadKerbSlip: "Road 0–5% · Kerb 10% · Slip 0–5%",
    cspFfbNote: "Pair 100% Pit House torque with 50–60% AC Gain + CSP Alternative/Extended FFB for zero clipping on high-downforce cars.",
  },
  {
    wheel: "Fanatec CSL DD (5 Nm / 8 Nm Boost Kit)",
    driveType: "Direct Drive",
    torque: "5.0 / 8.0 Nm",
    driverSoftware: "FanaLab / Fanatec Control Panel: FFB 100%, NDP 15–25%, NFR 0–5%, NIN 0–5%, INT 2–4",
    inGameGain: "55–70% (5 Nm) / 50–60% (8 Nm)",
    minForce: "0%",
    lutNeeded: "No — Linear Direct Drive output",
    roadKerbSlip: "Road 0–10% · Kerb 10–15% · Slip 0–10%",
    cspFfbNote: "Use CSP FFB Tweaks → More physically accurate gyro implementation + FFB Clip app for per-car fine-tuning.",
  },
];

export interface EssentialModStep {
  order: number;
  name: string;
  category: string;
  source: string;
  whyNeeded: string;
  installNote: string;
}

export const ESSENTIAL_MOD_ORDER: readonly EssentialModStep[] = [
  {
    order: 1,
    name: "Assetto Corsa Ultimate Edition (Vanilla Launch)",
    category: "Base Game",
    source: "Steam (App 244210)",
    whyNeeded: "Most online servers (No Hesi, SRP, drift lobbies) require official Kunos DLC packs to pass checksum verification.",
    installNote: "Launch vanilla Assetto Corsa through Steam at least once so Documents\\Assetto Corsa folders generate cleanly.",
  },
  {
    order: 2,
    name: "Content Manager (CM)",
    category: "Launcher & Mod Manager",
    source: "acstuff.club/app",
    whyNeeded: "Replaces the 2014 default launcher with fast server browsing, drag-and-drop mod installation, preset saving, and CSP controls.",
    installNote: "Extract Content Manager.exe to a permanent folder (not Downloads/Temp) and point it to your Steam assettocorsa directory.",
  },
  {
    order: 3,
    name: "Custom Shaders Patch (CSP)",
    category: "Core Engine Upgrade",
    source: "Content Manager (Public) or Patreon (Preview for RainFX)",
    whyNeeded: "Adds modern lighting, dynamic night headlights, Far Plane optimization, FFB Tweaks, Smart Mirrors, and VR improvements.",
    installNote: "Install via CM → Settings → Custom Shaders Patch. Choose Preview only if you need active RainFX.",
  },
  {
    order: 4,
    name: "Remove Legacy Sol (If Previously Installed)",
    category: "Cleanup Step",
    source: "Local uninstall script",
    whyNeeded: "Legacy Sol is deprecated on modern CSP versions and causes black skies or broken shaders when left alongside Pure.",
    installNote: "Run sol_uninstall.bat before installing Pure, and remove old Sol PP filters from your selection.",
  },
  {
    order: 5,
    name: "Pure (WeatherFX & PP Filters)",
    category: "Weather & Lighting",
    source: "Official Pure release (Patreon)",
    whyNeeded: "Replaces Sol with cleaner 2D/3D skydomes, accurate Pure LCS / Gamma lighting, and better night/rain performance.",
    installNote: "Always extract Pure manually into the root assettocorsa folder—never drag-and-drop the Pure zip into Content Manager.",
  },
  {
    order: 6,
    name: "Shutoko Revival Project (SRP) & Verified Tracks/Cars",
    category: "Content & Tracks",
    source: "SRP Official Discord & Overtake.gg",
    whyNeeded: "Adds Tokyo highway networks, verified community tracks, FFB Clip app, and high-quality car mods without malware risk.",
    installNote: "Stick to Overtake.gg (formerly RaceDepartment) and official server Discords; avoid random re-upload sites.",
  },
];
