import { interviewPath } from '../../api/interviews.js';
import { useParams } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';

export function useInterviewDetailPage() {
  const { session } = useAuth();
  const { interviewId } = useParams();
  const { data, ...resource } = useResource(interviewPath(interviewId), session.token);

  return { data, resource };
}
