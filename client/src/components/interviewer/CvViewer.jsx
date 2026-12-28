import FileText from 'lucide-react/icons/file-text';
import { RecordPanel } from '../RecordUi.jsx';
import { LoadingState } from '../LoadingState.jsx';
import { buttonVariants } from '@heroui/styles';
import { Button as HeroButton } from '@heroui/react/button';
import { useCvViewer } from '../../pages/interviewer/useCvViewer.js';
import React from 'react';

export function CvViewer({ applicationId, applicantName }) {
  const { cv, load } = useCvViewer({ applicationId: applicationId });
  return (
    <RecordPanel
      icon={FileText}
      title="CV"
      action={
        cv.state === 'idle' && (
          <HeroButton variant="outline" size="sm" type="button" onPress={load}>
            Load CV
          </HeroButton>
        )
      }
    >
      {cv.state === 'loading' && <LoadingState variant="compact" label="Loading CV…" />}
      {cv.state === 'error' && (
        <div className="tf-alert tf-alert-error" role="alert">
          <p>{cv.message}</p>
          <HeroButton variant="secondary" type="button" onPress={load}>
            Retry
          </HeroButton>
        </div>
      )}
      {cv.state === 'ready' && (
        <>
          <iframe className="tiene-cv" src={cv.url} title={`CV of ${applicantName}`} />
          <p>
            <a
              className={buttonVariants({ variant: 'outline' })}
              href={cv.url}
              target="_blank"
              rel="noopener"
            >
              Open CV in a new tab
            </a>
          </p>
        </>
      )}
    </RecordPanel>
  );
}
