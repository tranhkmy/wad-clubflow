import FileText from 'lucide-react/icons/file-text';
import { RecordPanel } from '../RecordUi.jsx';
import { LoadingState } from '../LoadingState.jsx';
import { buttonVariants } from '@heroui/styles';
import { Button as HeroButton } from '@heroui/react/button';
import { useCvViewer } from '../../pages/interviewer/useCvViewer.js';
import React from 'react';

export function CvViewer({ applicationId, applicantName, file }) {
  const { cv, load } = useCvViewer({ applicationId: applicationId });
  const action = cv.state === 'idle' && (
    <HeroButton variant="outline" size="sm" type="button" onPress={load}>
      {file ? 'View CV' : 'Load CV'}
    </HeroButton>
  );
  const content = (
    <>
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
    </>
  );
  if (!file)
    return (
      <RecordPanel icon={FileText} title="CV" action={action}>
        {content}
      </RecordPanel>
    );
  return (
    <div className="history-file">
      <div className="record-row">
        <span className="record-icon">
          <FileText size={18} aria-hidden="true" />
        </span>
        <div className="record-id">
          <strong>{file.fileName}</strong>
          <small>PDF / {Math.ceil(file.sizeBytes / 1024)} KB</small>
        </div>
        {action}
      </div>
      {content}
    </div>
  );
}
