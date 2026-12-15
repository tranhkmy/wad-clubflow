import { ownPath } from '../../api/applications.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';

export function useMyApplicationsPage() {
  const { session } = useAuth();
  const { data, ...resource } = useResource(ownPath, session.token);

  return { data, resource };
}
