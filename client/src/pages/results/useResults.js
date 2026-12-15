import { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { resultsApi } from '../../api/results.js';
import { Failure, formatDateTime } from '../../components/FeatureUi.jsx';
function readableFields(fields) {
  return Object.fromEntries(
    Object.entries(fields).map(([key, text]) => {
      const match = /^applications\.(.+)$/.exec(key);
      return [key, match ? `Application ${match[1]}: ${text}` : text];
    }),
  );
}
export function useResults({ results, publishedAt: initialPublished, campaignId }) {
  const { session } = useAuth();
  const [rows, setRows] = useState(results ?? []);
  const [publishedAt, setPublishedAt] = useState(initialPublished ?? null);
  const [drafts, setDrafts] = useState({});
  const [rowErrors, setRowErrors] = useState({});
  const [pendingId, setPendingId] = useState(null);
  const [publishing, setPublishing] = useState(false);
  const [publishErrors, setPublishErrors] = useState({});
  const [publishMessage, setPublishMessage] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => setRows(results ?? []), [results]);
  useEffect(() => setPublishedAt(initialPublished ?? null), [initialPublished]);

  const decided = rows.filter((row) => row.decision).length;
  const locked = Boolean(publishedAt);

  async function saveDecision(row) {
    if (pendingId) return;
    const decision = drafts[row.applicationId] ?? row.decision;
    if (!decision) {
      setRowErrors((current) => ({
        ...current,
        [row.applicationId]: 'Choose pass or fail first.',
      }));
      return;
    }
    setPendingId(row.applicationId);
    setRowErrors((current) => ({ ...current, [row.applicationId]: null }));
    setNotice(null);
    try {
      const data = await resultsApi.saveDecision(row.applicationId, decision, {
        token: session.token,
      });
      setRows((current) =>
        current.map((item) =>
          item.applicationId === row.applicationId ? { ...item, decision: data.decision } : item,
        ),
      );
      setDrafts((current) => {
        const next = { ...current };
        delete next[row.applicationId];
        return next;
      });
      setNotice(`Decision saved for application ${row.applicationId}.`);
    } catch (failure) {
      setRowErrors((current) => ({ ...current, [row.applicationId]: Failure(failure).message }));
    } finally {
      setPendingId(null);
    }
  }

  async function publish() {
    if (publishing || locked) return;
    setPublishing(true);
    setPublishErrors({});
    setPublishMessage(null);
    setNotice(null);
    try {
      const data = await resultsApi.publish(campaignId, { token: session.token });
      setPublishedAt(data.publishedAt);
      setNotice(`Results published at ${formatDateTime(data.publishedAt)}.`);
    } catch (failure) {
      const explained = Failure(failure);
      setPublishErrors(readableFields(explained.fields));
      setPublishMessage(explained.message);
    } finally {
      setPublishing(false);
    }
  }

  return {
    rows,
    publishedAt,
    drafts,
    setDrafts,
    rowErrors,
    pendingId,
    publishing,
    publishErrors,
    publishMessage,
    notice,
    decided,
    locked,
    saveDecision,
    publish,
  };
}
