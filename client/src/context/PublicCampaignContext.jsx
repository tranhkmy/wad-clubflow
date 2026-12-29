import React, { createContext, useContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { campaignApi } from '../api/campaigns.js';

const PublicCampaignContext = createContext(null);
export function PublicCampaignProvider({ children }) {
  const { pathname } = useLocation();
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (pathname === '/login' || pathname === '/sign-in' || pathname === '/about') return;
    const controller = new AbortController();
    // Intentionally anonymous, even for an Executive: public pages never request drafts.
    campaignApi
      .current({ signal: controller.signal })
      .then((data) =>
        setResult({
          pathname,
          attempt,
          state: 'ready',
          campaign:
            data?.campaign?.status === 'published' && data.campaign.acceptingApplications
              ? data.campaign
              : null,
        }),
      )
      .catch((error) => {
        if (controller.signal.aborted) return;
        setResult({
          pathname,
          attempt,
          state: error.status === 404 ? 'ready' : 'error',
          campaign: null,
          error,
        });
      });
    return () => controller.abort();
  }, [pathname, attempt]);
  const current =
    result?.pathname === pathname && result?.attempt === attempt
      ? result
      : { state: 'loading', campaign: null };
  return (
    <PublicCampaignContext.Provider value={{ ...current, onRetry: () => setAttempt((n) => n + 1) }}>
      {children}
    </PublicCampaignContext.Provider>
  );
}
export function usePublicCampaign() {
  return useContext(PublicCampaignContext);
}
