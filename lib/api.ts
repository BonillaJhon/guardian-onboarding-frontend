import { getApiBaseUrl } from "./config";
import type {
  Product,
  LoginRequest,
  LoginResponse,
  OnboardingRequest,
  OnboardingResponse,
} from "@/types";

async function fetchJson<T>(
  input: string,
  init?: RequestInit & { next?: { revalidate?: number } }
): Promise<T> {
  const res = await fetch(input, init);

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const msg =
      (data && (data.message || data.error)) ||
      `Request failed (${res.status})`;
    throw new Error(msg);
  }

  return data as T;
}

/** Auth */
export async function login(payload: LoginRequest): Promise<LoginResponse> {
  const base = getApiBaseUrl();
  return fetchJson<LoginResponse>(`${base}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
}

/** Products */
export async function getProducts(revalidateSeconds = 60): Promise<Product[]> {
  const base = getApiBaseUrl();
  return fetchJson<Product[]>(`${base}/products`, {
    next: { revalidate: revalidateSeconds },
  });
}

export async function getProductById(id: string): Promise<Product> {
  const base = getApiBaseUrl();
  return fetchJson<Product>(`${base}/products/${id}`, { cache: "no-store" });
}

/** Onboarding */
export async function createOnboarding(
  payload: OnboardingRequest,
  token: string
): Promise<OnboardingResponse> {
  const base = getApiBaseUrl();
  return fetchJson<OnboardingResponse>(`${base}/onboarding`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });
}
