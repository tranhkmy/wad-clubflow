import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PublicCampaign, CampaignEditor } from '../features/campaign/index.js';
import {
  ApplicationForm,
  MyApplications,
  ApplicationDetail,
  ApplicantNotifications,
} from '../features/applicant/index.js';
import { InterviewSetupScreen } from '../features/interview-setup/index.js';
import { ApplicationReviewScreen } from '../features/review/index.js';
import { InterviewListScreen, InterviewDetailScreen } from '../features/interviewer/index.js';
import { ResultsScreen } from '../features/results/index.js';
import '../features/tiene.css';
import { useAuth } from '../features/auth/auth.jsx';
import { api } from '../shared/api.js';
import { fetchCvUrl } from '../features/review/cvUrl.js';

function useResource(path, token, allowMissing = false) {
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();
    api(path, { token, signal: controller.signal })
      .then((data) => setResult({ path, attempt, data, state: 'ready' }))
      .catch((error) => {
        if (controller.signal.aborted) return;
        setResult(
          allowMissing && error.status === 404
            ? { path, attempt, state: 'ready', data: null }
            : { path, attempt, error, state: 'error' },
        );
      });
    return () => controller.abort();
  }, [path, token, attempt, allowMissing]);
  const current =
    result?.path === path && result?.attempt === attempt ? result : { state: 'loading' };
  return {
    state: current.state,
    data: current.data,
    error: current.error,
    onRetry: () => setAttempt((n) => n + 1),
  };
}

const currentCampaign = '/api/campaigns/current';
const campaignPath = (id) => '/api/campaigns/' + encodeURIComponent(id);
const ownPath = '/api/applications/mine';

export function CampaignRoute() {
  const { data, ...resource } = useResource(currentCampaign, undefined, true);
  return <PublicCampaign {...resource} campaign={data?.campaign} />;
}

export function CampaignEditorRoute() {
  const { session } = useAuth();
  const { data, ...resource } = useResource(currentCampaign, session.token, true);
  return (
    <CampaignEditor
      {...resource}
      canEditPublished
      campaign={data?.campaign ?? null}
      club={data?.campaign?.hostClub}
      onSave={(body) => api(currentCampaign, { token: session.token, method: 'PUT', body })}
      onPublish={(id) =>
        api(campaignPath(id) + '/publish', { token: session.token, method: 'POST' })
      }
    />
  );
}

export function ApplyRoute() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const { positionId } = useParams();
  const { data, ...resource } = useResource(currentCampaign, session.token, true);
  const campaign = data?.campaign;
  const path = campaign ? campaignPath(campaign.id) : null;
  const own = useResource(ownPath, session.token);
  const slots = useResource(path && path + '/interview-slots', session.token);
  const position = campaign?.departments
    .flatMap((item) => item.positions)
    .find((item) => item.id === positionId);
  return (
    <ApplicationForm
      key={positionId}
      {...resource}
      campaign={campaign}
      position={position}
      existingApplications={own.data?.applications}
      applicationsState={own.state}
      applicationsError={own.error}
      onRetryApplications={own.onRetry}
      slots={slots.data?.slots}
      slotsState={slots.state}
      slotsError={slots.error}
      onRetrySlots={slots.onRetry}
      initialStudent={{ fullName: session.user.name, email: session.user.email }}
      onSubmit={(body) =>
        api(path + '/applications', { token: session.token, method: 'POST', body })
      }
      onOpenApplication={(id) => navigate('/applications/' + encodeURIComponent(id))}
    />
  );
}

export function OwnApplicationsRoute() {
  const { session } = useAuth();
  const { data, ...resource } = useResource(ownPath, session.token);
  return <MyApplications {...resource} applications={data?.applications} />;
}

export function OwnApplicationRoute() {
  const { session } = useAuth();
  const { applicationId } = useParams();
  const { data, ...resource } = useResource(
    ownPath + '/' + encodeURIComponent(applicationId),
    session.token,
    true,
  );
  return (
    <ApplicationDetail
      {...resource}
      application={data?.application}
      onOpenCv={async (id) => {
        const tab = window.open('about:blank', '_blank');
        if (!tab) throw new Error('Allow pop-ups to open your CV, then try again.');
        tab.opener = null;
        try {
          const url = await fetchCvUrl(id, session.token);
          tab.location.replace(url);
          window.setTimeout(() => URL.revokeObjectURL(url), 60000);
        } catch (error) {
          tab.close();
          throw error;
        }
      }}
    />
  );
}

export function NotificationsRoute() {
  const { session } = useAuth();
  const { data, ...resource } = useResource('/api/notifications/mine', session.token);
  return <ApplicantNotifications {...resource} notifications={data?.notifications} />;
}

// Campaign-scoped Executive resource: resolves the current campaign ID first, then loads the
// resource under it. A missing campaign is an empty state, not an error.
function useCampaignResource(suffix, token) {
  const campaign = useResource(currentCampaign, token, true);
  const id = campaign.data?.campaign?.id;
  const resource = useResource(id ? campaignPath(id) + suffix : null, token);
  if (campaign.state === 'error')
    return {
      state: 'error',
      error: campaign.error,
      onRetry: campaign.onRetry,
      noCampaign: false,
      campaign: null,
    };
  if (campaign.state === 'ready' && !id)
    return { state: 'ready', data: null, campaign: null, noCampaign: true };
  return { ...resource, campaign: campaign.data?.campaign ?? null, noCampaign: false };
}

export function InterviewSetupRoute() {
  const { session } = useAuth();
  const { data, campaign, ...resource } = useCampaignResource('/interview-setup', session.token);
  const positions = campaign?.departments?.flatMap((department) => department.positions) ?? [];
  return <InterviewSetupScreen {...resource} setup={data?.setup} positions={positions} />;
}

export function ApplicationReviewRoute() {
  const { session } = useAuth();
  const { data, campaign, ...resource } = useCampaignResource('/applications', session.token);
  return (
    <ApplicationReviewScreen
      {...resource}
      applications={data?.applications}
      campaignId={campaign?.id}
    />
  );
}

export function ResultsRoute() {
  const { session } = useAuth();
  const { data, ...resource } = useCampaignResource('/results', session.token);
  return (
    <ResultsScreen
      {...resource}
      results={data?.applications}
      publishedAt={data?.publishedAt}
      campaignId={data?.campaignId}
    />
  );
}

export function InterviewListRoute() {
  const { session } = useAuth();
  const { data, ...resource } = useResource('/api/interviews/mine', session.token);
  return <InterviewListScreen {...resource} interviews={data?.interviews} />;
}

export function InterviewDetailRoute() {
  const { session } = useAuth();
  const { interviewId } = useParams();
  const { data, ...resource } = useResource(
    '/api/interviews/' + encodeURIComponent(interviewId),
    session.token,
  );
  return <InterviewDetailScreen {...resource} interview={data?.interview} />;
}
