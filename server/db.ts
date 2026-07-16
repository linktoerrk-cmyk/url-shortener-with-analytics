import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export interface Link {
  id: number;
  code: string;
  original_url: string;
  created_at: string;
}

export interface LinkWithClicks extends Link {
  click_count: number;
}

export async function createLink(code: string, originalUrl: string): Promise<Link> {
  const result = await pool.query<Link>(
    "INSERT INTO links (code, original_url) VALUES ($1, $2) RETURNING *",
    [code, originalUrl]
  );
  return result.rows[0];
}

export async function getLinkByCode(code: string): Promise<Link | null> {
  const result = await pool.query<Link>(
    "SELECT * FROM links WHERE code = $1",
    [code]
  );
  return result.rows[0] || null;
}

export async function recordClick(linkId: number): Promise<void> {
  await pool.query("INSERT INTO clicks (link_id) VALUES ($1)", [linkId]);
}

export async function getAllLinksWithClicks(): Promise<LinkWithClicks[]> {
  const result = await pool.query<LinkWithClicks>(`
    SELECT
      links.id,
      links.code,
      links.original_url,
      links.created_at,
      COUNT(clicks.id)::int AS click_count
    FROM links
    LEFT JOIN clicks ON clicks.link_id = links.id
    GROUP BY links.id
    ORDER BY links.created_at DESC
  `);
  return result.rows;
}