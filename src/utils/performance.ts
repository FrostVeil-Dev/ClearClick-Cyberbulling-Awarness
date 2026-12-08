export type PerformanceMode = 'high' | 'balanced' | 'low';
export type PerformancePreference = 'auto' | PerformanceMode;

export interface PerformanceCapabilities {
  hardwareConcurrency?: number;
  deviceMemory?: number;
  saveData?: boolean;
  effectiveType?: string;
  prefersReducedMotion?: boolean;
  webglSupported?: boolean;
  isSoftwareGl?: boolean;
  gpuRenderer?: string;
}

export interface PerformanceBudgets {
  mode: PerformanceMode;
  maxDpr: number;
  enable3DPhone: boolean;
  enableShadows: boolean;
  enableRectAreaLight: boolean;
  enableAntialias: boolean;
  particleCount: number;
  screenTexScale: number;
  pcbTexScale: number;
  geoQuality: 'high' | 'medium' | 'low';
  target3DFps: number;
  enableCursorGlow: boolean;
  enableCustomCursor: boolean;
  enableCardTilt: boolean;
  enableBackdropBlur: boolean;
  enableParticles: boolean;
  enableParallax: boolean;
  enableConfetti: boolean;
  prefetchSectionsOnIdle: boolean;
}

export const PERF_STORAGE_KEY = 'clearclick_perf_mode';

export function parsePerformancePreference(
  raw: string | null | undefined
): PerformancePreference {
  if (!raw) return 'auto';
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'high' || normalized === 'balanced' || normalized === 'low' || normalized === 'auto') {
    return normalized;
  }
  return 'auto';
}

export function isSoftwareGpuString(gpuRenderer: string | undefined): boolean {
  if (!gpuRenderer) return false;
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render|Microsoft Basic/i.test(
    gpuRenderer
  );
}

/**
 * Classifies device capability into High, Balanced, or Low performance mode.
 * Low mode activates on constrained CPUs (<=2 cores), low RAM (<=2GB), Save-Data,
 * reduced-motion preference, missing WebGL, or software WebGL on <=4-core devices.
 */
export function detectRecommendedPerformanceMode(
  caps: PerformanceCapabilities
): PerformanceMode {
  if (caps.prefersReducedMotion) return 'low';
  if (caps.webglSupported === false) return 'low';
  if (caps.saveData) return 'low';

  const net = caps.effectiveType?.toLowerCase();
  if (net === 'slow-2g' || net === '2g') return 'low';

  const cores =
    typeof caps.hardwareConcurrency === 'number' && Number.isFinite(caps.hardwareConcurrency)
      ? caps.hardwareConcurrency
      : 4;
  const mem =
    typeof caps.deviceMemory === 'number' && Number.isFinite(caps.deviceMemory)
      ? caps.deviceMemory
      : 8;

  const softwareGl = Boolean(caps.isSoftwareGl || isSoftwareGpuString(caps.gpuRenderer));

  if (cores <= 2 || mem <= 2) return 'low';
  if (softwareGl && cores <= 4) return 'low';

  if (softwareGl || cores <= 4 || mem <= 4 || net === '3g') {
    return 'balanced';
  }

  return 'high';
}

export function resolveEffectivePerformanceMode(
  preference: PerformancePreference,
  recommended: PerformanceMode
): PerformanceMode {
  if (preference === 'auto') return recommended;
  return preference;
}

const BUDGETS_BY_MODE: Record<PerformanceMode, PerformanceBudgets> = {
  high: {
    mode: 'high',
    maxDpr: 1.5,
    enable3DPhone: true,
    enableShadows: true,
    enableRectAreaLight: true,
    enableAntialias: true,
    particleCount: 44,
    screenTexScale: 1,
    pcbTexScale: 1,
    geoQuality: 'high',
    target3DFps: 60,
    enableCursorGlow: true,
    enableCustomCursor: true,
    enableCardTilt: true,
    enableBackdropBlur: true,
    enableParticles: true,
    enableParallax: true,
    enableConfetti: true,
    prefetchSectionsOnIdle: true
  },
  balanced: {
    mode: 'balanced',
    maxDpr: 1.15,
    enable3DPhone: true,
    enableShadows: false,
    enableRectAreaLight: false,
    enableAntialias: false,
    particleCount: 20,
    screenTexScale: 0.67,
    pcbTexScale: 0.5,
    geoQuality: 'medium',
    target3DFps: 30,
    enableCursorGlow: true,
    enableCustomCursor: false,
    enableCardTilt: false,
    enableBackdropBlur: false,
    enableParticles: true,
    enableParallax: false,
    enableConfetti: true,
    prefetchSectionsOnIdle: false
  },
  low: {
    mode: 'low',
    maxDpr: 1,
    enable3DPhone: false,
    enableShadows: false,
    enableRectAreaLight: false,
    enableAntialias: false,
    particleCount: 0,
    screenTexScale: 0.5,
    pcbTexScale: 0.5,
    geoQuality: 'low',
    target3DFps: 0,
    enableCursorGlow: false,
    enableCustomCursor: false,
    enableCardTilt: false,
    enableBackdropBlur: false,
    enableParticles: false,
    enableParallax: false,
    enableConfetti: false,
    prefetchSectionsOnIdle: false
  }
};

export function getPerformanceBudgets(mode: PerformanceMode): PerformanceBudgets {
  return BUDGETS_BY_MODE[mode] ?? BUDGETS_BY_MODE.balanced;
}

interface NavigatorWithExtras extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
    effectiveType?: string;
  };
}

let cachedProbe: PerformanceCapabilities | null = null;

export function probeBrowserCapabilities(forceRefresh = false): PerformanceCapabilities {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { webglSupported: true, hardwareConcurrency: 8, deviceMemory: 8 };
  }

  if (cachedProbe && !forceRefresh) {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return { ...cachedProbe, prefersReducedMotion };
  }

  const nav = navigator as NavigatorWithExtras;
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let webglSupported = false;
  let isSoftwareGl = false;
  let gpuRenderer = '';

  try {
    const probeCanvas = document.createElement('canvas');
    const gl2 = probeCanvas.getContext('webgl2');
    if (gl2) {
      webglSupported = true;
      const ext = gl2.getExtension('WEBGL_debug_renderer_info');
      const param = ext
        ? gl2.getParameter(ext.UNMASKED_RENDERER_WEBGL)
        : gl2.getParameter(gl2.RENDERER);
      gpuRenderer = String(param || '');
      isSoftwareGl = isSoftwareGpuString(gpuRenderer);
      gl2.getExtension('WEBGL_lose_context')?.loseContext();
    } else {
      const gl1 =
        (probeCanvas.getContext('webgl') as WebGLRenderingContext | null) ||
        (probeCanvas.getContext('experimental-webgl') as WebGLRenderingContext | null);
      if (gl1) {
        webglSupported = true;
        const ext = gl1.getExtension('WEBGL_debug_renderer_info');
        const param = ext
          ? gl1.getParameter(ext.UNMASKED_RENDERER_WEBGL)
          : gl1.getParameter(gl1.RENDERER);
        gpuRenderer = String(param || '');
        isSoftwareGl = isSoftwareGpuString(gpuRenderer) || !gpuRenderer;
        gl1.getExtension('WEBGL_lose_context')?.loseContext();
      }
    }
  } catch {
    webglSupported = false;
  }

  cachedProbe = {
    hardwareConcurrency: nav.hardwareConcurrency,
    deviceMemory: nav.deviceMemory,
    saveData: Boolean(nav.connection?.saveData),
    effectiveType: nav.connection?.effectiveType,
    prefersReducedMotion,
    webglSupported,
    isSoftwareGl,
    gpuRenderer
  };

  return cachedProbe;
}
