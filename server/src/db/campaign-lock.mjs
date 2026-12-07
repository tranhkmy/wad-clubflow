import { schemaIdentifier } from './namespace.mjs';

// The caller must hold the transaction for the entire campaign mutation.
export async function lockCampaign(tx, { schemaName, campaignId, userId }) {
  const db = schemaIdentifier(schemaName);
  const { rows } = await tx.query(
    `
    SELECT c.id, c.club_id,
           to_char(c.closes_at AT TIME ZONE 'Asia/Ho_Chi_Minh', 'YYYY-MM-DD') AS closes_on
      FROM ${db}.campaigns c
      JOIN ${db}.users u ON u.club_id = c.club_id AND u.id = $2
     WHERE c.id = $1
     FOR UPDATE OF c`,
    [campaignId, userId],
  );
  return rows[0];
}
