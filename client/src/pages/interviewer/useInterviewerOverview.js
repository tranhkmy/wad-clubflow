import { useAuth } from '../../context/AuthContext.jsx';
import { interviewsPath } from '../../api/interviews.js';
import { useResource } from '../../utils/useResource.js';
import { interviewerOverview, assessmentQueue } from '../../utils/overview.js';
export function useInterviewerOverview() {
  const { session } = useAuth();
  const resource = useResource(interviewsPath, session.token);
  const interviews = resource.data?.interviews;
  return { resource, stats: interviewerOverview(interviews), queue: assessmentQueue(interviews) };
}
