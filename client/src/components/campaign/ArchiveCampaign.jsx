import React, { useRef, useState } from 'react';
import { Button } from '@heroui/react/button';
import Archive from 'lucide-react/icons/archive';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { campaignApi } from '../../api/campaigns.js';
import { Failure } from '../FeatureUi.jsx';

export function ArchiveCampaign({ id, name, onClosed }) {
  const dialog = useRef(null);
  const { session } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  async function archive() {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      await campaignApi.close(id, { token: session.token });
      dialog.current?.close();
      if (onClosed) onClosed();
      else navigate('/exec/campaigns/history');
    } catch (reason) {
      setError(Failure(reason).message);
      setBusy(false);
    }
  }
  return (
    <>
      <Button
        type="button"
        onPress={() => {
          setError(null);
          dialog.current.showModal();
        }}
      >
        <Archive size={17} aria-hidden="true" />
        Close campaign
      </Button>
      <dialog
        className="cf-schedule-confirmation"
        ref={dialog}
        aria-labelledby="archive-title"
        onCancel={(e) => {
          if (busy) e.preventDefault();
        }}
      >
        <div className="record-stack">
          <div className="record-row">
            <span className="record-icon">
              <Archive size={18} aria-hidden="true" />
            </span>
            <h2 id="archive-title">Close this campaign?</h2>
          </div>
          <strong className="record-file">{name || id}</strong>
          <p>
            This campaign will move to Campaign history. You can still view applications, CVs,
            interviews and results. Applicants keep access to their own results.
          </p>
          <p>
            Closing removes it from the public page and cannot be undone. No new campaign will be
            created until you choose Create campaign.
          </p>
          {error && (
            <p className="tf-field-error" role="alert">
              {error}
            </p>
          )}
        </div>
        <div className="record-footer">
          <Button
            type="button"
            variant="outline"
            isDisabled={busy}
            onPress={() => dialog.current.close()}
          >
            Cancel
          </Button>
          <Button type="button" isDisabled={busy} onPress={archive}>
            {busy ? 'Closing...' : 'Close & archive'}
          </Button>
        </div>
      </dialog>
    </>
  );
}
