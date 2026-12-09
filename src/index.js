export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/tasks" && request.method === "GET") {
      const { results } = await env.DB.prepare("SELECT * FROM tasks").all();
      return Response.json(results);
    }

    if (url.pathname === "/api/tasks" && request.method === "POST") {
      const { subject, priority, status } = await request.json();
      await env.DB.prepare(
        "INSERT INTO tasks (subject, priority, status) VALUES (?, ?, ?)"
      ).bind(subject, priority, status ?? "pending").run();
      return Response.json({ ok: true });
    }

    return env.ASSETS.fetch(request);
  },
};
