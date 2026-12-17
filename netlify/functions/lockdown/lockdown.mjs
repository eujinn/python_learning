// Netlify Function: lockdown toggle (no external deps)
// GET /api/lockdown → { locked: true|false }
// POST /api/lockdown with { locked: true|false } → updates state

// In-memory store (ephemeral, resets on function cold start — fine for classrooms)
const state = { locked: false };

export default async (req) => {
  if (req.method === "GET") {
    return new Response(JSON.stringify(state), {
      headers: { "content-type": "application/json" }
    });
  }

  if (req.method === "POST") {
    try {
      const body = await req.json();
      state.locked = !!body.locked;
      return new Response(JSON.stringify(state), {
        headers: { "content-type": "application/json" }
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: e.message }), {
        status: 400,
        headers: { "content-type": "application/json" }
      });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config = {
  path: "/api/lockdown"
};