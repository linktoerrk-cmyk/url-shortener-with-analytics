import { useState, useEffect } from "react";

const API = "http://localhost:3001";

interface LinkRecord {
  id: number;
  code: string;
  original_url: string;
  created_at: string;
  click_count: number;
}

export default function App() {
  const [url, setUrl] = useState("");
  const [links, setLinks] = useState<LinkRecord[]>([]);
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchLinks = async () => {
    const res = await fetch(`${API}/api/links`);
    const data = await res.json();
    setLinks(data);
  };

  useEffect(() => {
    fetchLinks();
  }, []);

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setShortUrl("");
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setShortUrl(data.shortUrl);
      setUrl("");
      fetchLinks();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "sans-serif", padding: "0 16px" }}>
      <h1 style={{ fontSize: 28 }}>🔗 URL Shortener</h1>

      <form onSubmit={handleShorten} style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          type="text"
          placeholder="Enter a URL to shorten..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
          style={{ flex: 1, padding: "8px 12px", fontSize: 16, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ padding: "8px 20px", fontSize: 16, borderRadius: 6, background: "#4f46e5", color: "#fff", border: "none", cursor: "pointer" }}
        >
          {loading ? "..." : "Shorten"}
        </button>
      </form>

      {shortUrl && (
        <div style={{ background: "#ecfdf5", border: "1px solid #6ee7b7", borderRadius: 6, padding: "10px 14px", marginBottom: 16 }}>
          ✅ Short URL:{" "}
          <a href={shortUrl} target="_blank" rel="noreferrer">
            {shortUrl}
          </a>
        </div>
      )}

      {error && (
        <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: 6, padding: "10px 14px", marginBottom: 16, color: "#b91c1c" }}>
          ⚠️ {error}
        </div>
      )}

      <h2 style={{ fontSize: 20, marginBottom: 8 }}>Analytics</h2>
      {links.length === 0 ? (
        <p style={{ color: "#888" }}>No links yet. Create your first one above!</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={th}>Short Code</th>
              <th style={th}>Original URL</th>
              <th style={th}>Clicks</th>
              <th style={th}>Created</th>
            </tr>
          </thead>
          <tbody>
            {links.map((link) => (
              <tr key={link.id} style={{ borderBottom: "1px solid #e5e7eb" }}>
                <td style={td}>
                  <a href={`${API}/${link.code}`} target="_blank" rel="noreferrer">
                    {link.code}
                  </a>
                </td>
                <td style={{ ...td, maxWidth: 240, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {link.original_url}
                </td>
                <td style={{ ...td, textAlign: "center", fontWeight: "bold", color: "#4f46e5" }}>{link.click_count}</td>
                <td style={td}>{new Date(link.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const th: React.CSSProperties = {
  textAlign: "left",
  padding: "8px 12px",
  fontWeight: 600,
  borderBottom: "2px solid #e5e7eb",
};

const td: React.CSSProperties = {
  padding: "8px 12px",
};