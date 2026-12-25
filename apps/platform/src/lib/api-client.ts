const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") || "";

export function isApiConfigured(): boolean {
  return Boolean(API_BASE);
}

export async function apiLogin(email: string, password: string) {
  if (!API_BASE) {
    return null;
  }

  const res = await fetch(`${API_BASE}/api/v1/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    throw new Error("Invalid email or password");
  }

  return res.json() as Promise<{
    accessToken: string;
    user: { id: string; email: string; fullName: string; roles: string[] };
  }>;
}
