// Cloudflare Worker: receives edit suggestions from the site and files them as GitHub issues.
// Secrets/vars (set in Cloudflare, never in this file): GITHUB_TOKEN (secret).
const REPO = "QAthulhu/the-black-lands";
const ALLOWED_ORIGIN = "https://qathulhu.github.io";
const LABEL = "edit-suggestion";
const MAX_BODY = 60000; // GitHub's issue body limit is 65536
const GH = {
  "user-agent": "black-lands-edit-worker",
  accept: "application/vnd.github+json",
  "x-github-api-version": "2022-11-28",
};

const cors = (origin) => ({
  "access-control-allow-origin": origin,
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type",
  vary: "origin",
});

const reply = (status, obj, origin) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json", ...cors(origin) },
  });

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin") || "";
    if (origin !== ALLOWED_ORIGIN) return new Response("Forbidden", { status: 403 });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== "POST") return reply(405, { error: "POST only" }, origin);

    let data;
    try {
      data = await request.json();
    } catch {
      return reply(400, { error: "Bad JSON" }, origin);
    }
    // Honeypot: real visitors leave this empty.
    if (data.website) return reply(200, { ok: true }, origin);

    const title = String(data.title || "").slice(0, 200).trim();
    let body = String(data.body || "").trim();
    if (!title || !body) return reply(400, { error: "Missing title or body" }, origin);
    if (body.length > MAX_BODY) body = body.slice(0, MAX_BODY) + "\n\n_(truncated)_";

    const headers = { ...GH, authorization: `Bearer ${env.GITHUB_TOKEN}`, "content-type": "application/json" };

    // Make sure the label exists (422 = already there, fine).
    await fetch(`https://api.github.com/repos/${REPO}/labels`, {
      method: "POST",
      headers,
      body: JSON.stringify({ name: LABEL, color: "7057ff", description: "Edit suggested from the website" }),
    });

    const res = await fetch(`https://api.github.com/repos/${REPO}/issues`, {
      method: "POST",
      headers,
      body: JSON.stringify({ title, body, labels: [LABEL] }),
    });
    if (!res.ok) return reply(502, { error: "GitHub refused (" + res.status + ")" }, origin);
    return reply(200, { ok: true }, origin);
  },
};
