import { notificationsPath } from '../../api/applications.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useResource } from '../../utils/useResource.js';

export function useNotificationsPage() {
  const { session } = useAuth();
  const { data, ...resource } = useResource(notificationsPath, session.token);

  return { data, resource };
}
