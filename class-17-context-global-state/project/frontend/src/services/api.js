// Temporary in-memory API. The real fetch() version is connected in Class 19.
const clients = [
  { id: "CL-1", name: "Rahim Traders", email: "rahim@example.com", status: "Lead", notes: "Needs a website" },
];

export async function apiRequest(action, payload = {}, token = "") {
  if (action === "LOGIN") {
    const user = {
      name: payload.email.split("@")[0],
      email: payload.email,
      role: payload.role,
      plan: "free",
      workspaceId: "WS-DEMO",
      token: "demo",
    };
    return { success: true, user };
  }
  if (action === "ADD_CLIENT") clients.push({ ...payload, id: "CL-" + Date.now() });
  if (action === "AI_FOLLOWUP") return { success: true, reply: "Demo draft for " + payload.client.name };
  const activeLeads = clients.filter((c) => c.status === "Lead").length;
  return { success: true, clients: [...clients], stats: { totalClients: clients.length, activeLeads, revenue: 0 } };
}
