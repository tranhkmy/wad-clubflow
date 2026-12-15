import { ownPath } from '../../api/applications.js';
import { useParams } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext.jsx';
import { fetchCvUrl } from '../../api/cv.js';
import { useResource } from '../../utils/useResource.js';

export function useApplicationDetailPage() {
  const { session } = useAuth();
  const { applicationId } = useParams();
  const { data, ...resource } = useResource(
    ownPath + '/' + encodeURIComponent(applicationId),
    session.token,
    true,
  );
  const onOpenCv = async (id) => {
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
  };

  return { data, resource, onOpenCv };
}
