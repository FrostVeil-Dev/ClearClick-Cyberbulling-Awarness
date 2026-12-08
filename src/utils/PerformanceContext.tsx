import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import {
  detectRecommendedPerformanceMode,
  getPerformanceBudgets,
  parsePerformancePreference,
  PERF_STORAGE_KEY,
  PerformanceBudgets,
  PerformanceCapabilities,
  PerformanceMode,
  PerformancePreference,
  probeBrowserCapabilities,
  resolveEffectivePerformanceMode
} from './performance';

interface PerformanceContextValue {
  mode: PerformanceMode;
  preference: PerformancePreference;
  recommendedMode: PerformanceMode;
  capabilities: PerformanceCapabilities;
  budgets: PerformanceBudgets;
  setPreference: (next: PerformancePreference) => void;
}

const DEFAULT_CAPS: PerformanceCapabilities = {
  webglSupported: true,
  hardwareConcurrency: 8,
  deviceMemory: 8
};

const PerformanceContext = createContext<PerformanceContextValue>({
  mode: 'balanced',
  preference: 'auto',
  recommendedMode: 'balanced',
  capabilities: DEFAULT_CAPS,
  budgets: getPerformanceBudgets('balanced'),
  setPreference: () => {}
});

function readInitialPreference(): PerformancePreference {
  if (typeof window === 'undefined') return 'auto';
  try {
    const urlPref = new URLSearchParams(window.location.search).get('perf');
    if (urlPref) {
      return parsePerformancePreference(urlPref);
    }
    return parsePerformancePreference(window.localStorage.getItem(PERF_STORAGE_KEY));
  } catch {
    return 'auto';
  }
}

export const PerformanceProvider: React.FC<{ children: React.ReactNode }> = ({
  children
}) => {
  const [preference, setPreferenceState] = useState<PerformancePreference>(
    readInitialPreference
  );
  const [capabilities, setCapabilities] = useState<PerformanceCapabilities>(() =>
    probeBrowserCapabilities()
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      setCapabilities(probeBrowserCapabilities(true));
    };
    if (typeof reducedMq.addEventListener === 'function') {
      reducedMq.addEventListener('change', onChange);
      return () => reducedMq.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

  const recommendedMode = useMemo(
    () => detectRecommendedPerformanceMode(capabilities),
    [capabilities]
  );

  const mode = useMemo(
    () => resolveEffectivePerformanceMode(preference, recommendedMode),
    [preference, recommendedMode]
  );

  const budgets = useMemo(() => getPerformanceBudgets(mode), [mode]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.setAttribute('data-perf-mode', mode);
    root.setAttribute('data-perf-pref', preference);
  }, [mode, preference]);

  const setPreference = useCallback((next: PerformancePreference) => {
    setPreferenceState(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(PERF_STORAGE_KEY, next);
      } catch {
        // Ignore storage restrictions
      }
    }
  }, []);

  const value = useMemo(
    () => ({
      mode,
      preference,
      recommendedMode,
      capabilities,
      budgets,
      setPreference
    }),
    [mode, preference, recommendedMode, capabilities, budgets, setPreference]
  );

  return (
    <PerformanceContext.Provider value={value}>
      {children}
    </PerformanceContext.Provider>
  );
};

export function usePerformanceMode(): PerformanceContextValue {
  return useContext(PerformanceContext);
}
