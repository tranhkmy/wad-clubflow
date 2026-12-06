-- Preserve editable collection order independently of row insertion/query plans.
ALTER TABLE departments ADD COLUMN display_order integer NOT NULL DEFAULT 0;
ALTER TABLE positions ADD COLUMN display_order integer NOT NULL DEFAULT 0;
WITH ordered AS (
 SELECT id, row_number() OVER (PARTITION BY campaign_id ORDER BY
 CASE id WHEN 'dept-content' THEN 0 WHEN 'dept-communications' THEN 1 WHEN 'dept-design' THEN 2 ELSE 3 END, id)-1 AS n FROM departments
) UPDATE departments d SET display_order=o.n FROM ordered o WHERE o.id=d.id;
