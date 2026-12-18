// Cloudflare Worker — Alfred Groq Proxy
// Keeps GROQ_API_KEY server-side, never exposed to the browser.
//
// Deploy:
//   cd worker
//   npx wrangler deploy
//   npx wrangler secret put GROQ_API_KEY

const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";

// Groq retired the Llama models in late 2026; these are the current chat models.
const ALLOWED_MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"];

// The site is served from both the custom domain and the Firebase default domain.
const ALLOWED_ORIGINS = new Set([
  "https://pavan-kumar.is-a.dev",
  "https://portfolio-u-pavan-kumar.web.app",
]);

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.has(origin) ? origin : "https://pavan-kumar.is-a.dev",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const CORS_HEADERS = corsHeaders(origin);

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    // Only the portfolio itself may use this proxy, so it cannot be borrowed by another site.
    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return new Response(JSON.stringify({ error: "Origin not allowed" }), {
        status: 403,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: CORS_HEADERS });
    }

    try {
      const body = await request.json();

      // Only allow what the Alfred chat needs, so the proxy can't be used as a free Groq key.
      if (!ALLOWED_MODELS.includes(body.model) || !Array.isArray(body.messages) || body.messages.length > 30) {
        return new Response(JSON.stringify({ error: "Request not allowed" }), {
          status: 400,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        });
      }
      body.max_tokens = Math.min(Number(body.max_tokens) || 450, 600);

      // Forward request to Groq with the secret key (never leaves this Worker)
      const groqRes = await fetch(GROQ_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.GROQ_API_KEY}`,
        },
        body: JSON.stringify(body),
      });

      if (!groqRes.ok) {
        const err = await groqRes.text();
        return new Response(err, {
          status: groqRes.status,
          headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
        });
      }

      // Stream the SSE response straight back to the browser
      return new Response(groqRes.body, {
        status: 200,
        headers: {
          ...CORS_HEADERS,
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
        },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { ...CORS_HEADERS, "Content-Type": "application/json" },
      });
    }
  },
};
