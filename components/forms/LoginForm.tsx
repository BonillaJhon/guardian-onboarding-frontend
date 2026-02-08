"use client";

import { useState } from "react";
import { login } from "@/lib/api";
import { setAccessToken } from "@/lib/authStorage";

export default function LoginForm() {
  const [email, setEmail] = useState("admin@test.com");
  const [password, setPassword] = useState("Admin123*");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);

    try {
      const data = await login({ email, password });
      setAccessToken(data.accessToken);
      setResult({ ok: true, expiresIn: data.expiresIn });
    } catch (err: any) {
      setError(err.message ?? "Error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 max-w-md">
      <div className="grid gap-1">
        <label className="text-sm font-medium">Email</label>
        <input
          className="rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-sm font-medium">Password</label>
        <input
          className="rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
          type="password"
        />
      </div>

      <button
        type="submit"
        className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Iniciar sesión
      </button>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {result && (
        <pre className="overflow-auto rounded-xl bg-slate-900 p-3 text-sm text-white">
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </form>
  );
}
