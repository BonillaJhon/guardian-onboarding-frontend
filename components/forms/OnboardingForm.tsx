"use client";

import { useState } from "react";
import { createOnboarding } from "@/lib/api";
import { getAccessToken } from "@/lib/authStorage";

export default function OnboardingForm() {
  const [nombre, setNombre] = useState("");
  const [documento, setDocumento] = useState("");
  const [email, setEmail] = useState("");
  const [montoInicial, setMontoInicial] = useState<number>(0);

  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setResult(null);

    const token = getAccessToken();
    if (!token) {
      setError("No token. Inicia sesión primero en /login.");
      return;
    }

    try {
      const data = await createOnboarding(
        { nombre, documento, email, montoInicial },
        token
      );
      setResult(data);
    } catch (err: any) {
      setError(err.message ?? "Error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 max-w-lg">
      <div className="grid gap-1">
        <label className="text-sm font-medium">Nombre</label>
        <input
          className="rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="nombre"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-sm font-medium">Documento</label>
        <input
          className="rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          value={documento}
          onChange={(e) => setDocumento(e.target.value)}
          placeholder="documento"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-sm font-medium">Email</label>
        <input
          className="rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="email"
          type="email"
        />
      </div>

      <div className="grid gap-1">
        <label className="text-sm font-medium">Monto inicial</label>
        <input
          className="rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
          value={montoInicial}
          onChange={(e) => setMontoInicial(Number(e.target.value))}
          type="number"
          min={0}
          placeholder="montoInicial"
        />
      </div>

      <button
        type="submit"
        className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Enviar Onboarding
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
