import { interviewsPath } from '../../api/interviews.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';

export function useInterviewListPage() {
  const { session } = useAuth();
  const { data, ...resource } = useResource(interviewsPath, session.token);

  return { data, resource };
}
