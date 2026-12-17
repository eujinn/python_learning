// Netlify Function: lockdown toggle
// Uses Netlify Blobs (built-in, no extra config) to persist state.
// GET /api/lockdown → { locked: true|false }
// POST /api/lockdown with { locked: true|false } → updates state

import { getStore } from "@netlify/blobs";

export default async (req, context) => {
  const store = getStore("lockdown");
  const key = "state";

  if (req.method === "GET") {
    const raw = await store.get(key);
    const state = raw ? JSON.parse(raw) : { locked: false };
    return new Response(JSON.stringify(state), {
      headers: { "content-type": "application/json" }
    });
  }

  if (req.method === "POST") {
    try {
      const body = await req.json();
      const locked = !!body.locked;
      await store.set(key, JSON.stringify({ locked }));
      return new Response(JSON.stringify({ locked }), {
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