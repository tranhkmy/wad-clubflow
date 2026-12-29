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
          campaign: data?.campaign?.status === 'published' ? data.campaign : null,
          serverTime: data?.serverTime,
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
  const campaign = current.campaign;
  const eligible =
    campaign &&
    !campaign.cancelled &&
    !campaign.archivedAt &&
    !campaign.applicationsClosed &&
    !campaign.scheduleConfirmed;
  const upcoming =
    eligible &&
    campaign.acceptingApplications === false &&
    Date.parse(campaign.opensAt) > Date.parse(current.serverTime);
  const visibleCampaign =
    eligible && (campaign.acceptingApplications || upcoming) ? campaign : null;
  return (
    <PublicCampaignContext.Provider
      value={{
        ...current,
        campaign: visibleCampaign,
        upcoming,
        onRetry: () => setAttempt((n) => n + 1),
      }}
    >
      {children}
    </PublicCampaignContext.Provider>
  );
}
export function usePublicCampaign() {
  return useContext(PublicCampaignContext);
}
