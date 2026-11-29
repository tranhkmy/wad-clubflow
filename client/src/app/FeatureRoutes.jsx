import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PublicCampaign, CampaignEditor } from '../features/campaign/index.js'
import { ApplicationForm, MyApplications, ApplicationDetail, ApplicantNotifications } from '../features/applicant/index.js'
import { useAuth } from '../features/auth/auth.jsx'
import { api } from '../shared/api.js'

function useResource(path, token, allowMissing = false) {
  const [result, setResult] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    if (!path) return
    const controller = new AbortController()
    api(path, { token, signal: controller.signal })
      .then((data) => setResult({ path, attempt, data, state: 'ready' }))
      .catch((error) => {
        if (controller.signal.aborted) return
        setResult(allowMissing && error.status === 404
          ? { path, attempt, state: 'ready', data: null }
          : { path, attempt, error, state: 'error' })
      })
    return () => controller.abort()
  }, [path, token, attempt, allowMissing])
  const current = result?.path === path && result?.attempt === attempt ? result : { state: 'loading' }
  return { state: current.state, data: current.data, error: current.error, onRetry: () => setAttempt((n) => n + 1) }
}

const currentCampaign = '/api/campaigns/current'
const campaignPath = (id) => '/api/campaigns/' + encodeURIComponent(id)
const ownPath = '/api/applications/mine'

export function CampaignRoute() {
  const { data, ...resource } = useResource(currentCampaign, undefined, true)
  return <PublicCampaign {...resource} campaign={data?.campaign} />
}

export function CampaignEditorRoute() {
  const { session } = useAuth()
  const { data, ...resource } = useResource(currentCampaign, session.token, true)
  return <CampaignEditor {...resource} campaign={data?.campaign ?? null} club={data?.campaign?.hostClub}
    onSave={(body) => api(currentCampaign, { token: session.token, method: 'PUT', body })}
    onPublish={(id) => api(campaignPath(id) + '/publish', { token: session.token, method: 'POST' })} />
}

export function ApplyRoute() {
  const { session } = useAuth()
  const navigate = useNavigate()
  const { positionId } = useParams()
  const { data, ...resource } = useResource(currentCampaign, session.token, true)
  const campaign = data?.campaign
  const path = campaign ? campaignPath(campaign.id) : null
  const own = useResource(ownPath, session.token)
  const slots = useResource(path && path + '/interview-slots', session.token)
  const position = campaign?.departments.flatMap((item) => item.positions).find((item) => item.id === positionId)
  return <ApplicationForm key={positionId} {...resource} campaign={campaign} position={position}
    existingApplications={own.data?.applications} applicationsState={own.state}
    applicationsError={own.error} onRetryApplications={own.onRetry}
    slots={slots.data?.slots} slotsState={slots.state} slotsError={slots.error} onRetrySlots={slots.onRetry}
    initialStudent={{ fullName: session.user.name, email: session.user.email }}
    onSubmit={(body) => api(path + '/applications', { token: session.token, method: 'POST', body })}
    onOpenApplication={(id) => navigate('/applications/' + encodeURIComponent(id))} />
}

export function OwnApplicationsRoute() {
  const { session } = useAuth()
  const { data, ...resource } = useResource(ownPath, session.token)
  return <MyApplications {...resource} applications={data?.applications} />
}

export function OwnApplicationRoute() {
  const { session } = useAuth()
  const { applicationId } = useParams()
  const { data, ...resource } = useResource(ownPath + '/' + encodeURIComponent(applicationId), session.token, true)
  return <ApplicationDetail {...resource} application={data?.application} />
}

export function NotificationsRoute() {
  const { session } = useAuth()
  const { data, ...resource } = useResource('/api/notifications/mine', session.token)
  return <ApplicantNotifications {...resource} notifications={data?.notifications} />
}
