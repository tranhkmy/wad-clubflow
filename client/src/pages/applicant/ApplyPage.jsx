import { useApplyPage } from './useApplyPage.js';
import React from 'react';

import { ApplicationForm } from './ApplicationForm.jsx';

import '../../styles/workspace.css';

export function ApplyPage() {
  const {
    session,
    positionId,
    resource,
    campaign,
    own,
    slots,
    position,
    onSubmit,
    onOpenApplication,
  } = useApplyPage();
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
      onSubmit={onSubmit}
      onOpenApplication={onOpenApplication}
    />
  );
}
