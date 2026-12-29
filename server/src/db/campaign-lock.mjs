import { HttpError } from '../shared/errors.mjs';
import { schemaIdentifier } from './namespace.mjs';

// The caller must hold the transaction for the entire campaign mutation.
export async function lockCampaign(tx, { schemaName, campaignId, userId, readOnly = false }) {
  const db = schemaIdentifier(schemaName);
  const { rows } = await tx.query(
    `
    SELECT c.id, c.club_id,c.cancelled,
           to_char(c.closes_at AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD') AS closes_on
      FROM ${db}.campaigns c
      JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2
     WHERE c.id = $1
     FOR UPDATE OF c`,
    [campaignId, userId],
  );
  if (rows[0]?.cancelled && !readOnly)
    throw new HttpError(409, 'CAMPAIGN_LOCKED', 'Cancelled campaigns are read-only.');
  return rows[0];
}
