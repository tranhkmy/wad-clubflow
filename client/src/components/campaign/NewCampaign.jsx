import React, { useState } from 'react';
import { Button } from '@heroui/react/button';
import Plus from 'lucide-react/icons/plus';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { campaignApi } from '../../api/campaigns.js';
import { Failure } from '../FeatureUi.jsx';

export function NewCampaign({ onCreated }) {
  const navigate = useNavigate();
  const { session } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function create() {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const { campaign } = await campaignApi.create({ token: session.token });
      if (onCreated) onCreated();
      else navigate('/exec/campaigns/current', { state: { newCampaignId: campaign.id } });
    } catch (reason) {
      setError(Failure(reason).message);
      setBusy(false);
    }
  }
  return (
    <div className="record-band">
      <div className="record-id">
        <h2>No current campaign</h2>
        <p>Create a private draft for the next recruitment season.</p>
        {error && (
          <p role="alert" className="tf-field-error">
            {error}
          </p>
        )}
      </div>

      <Button type="button" onPress={create} isDisabled={busy}>
        <Plus size={17} aria-hidden="true" />
        {busy ? 'Creating...' : 'Create campaign'}
      </Button>
    </div>
  );
}
