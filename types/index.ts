export type Product = {
  id: string;
  name: string;
  price: number;
  active: boolean;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  tokenType: "Bearer";
  expiresIn: number;
};

export type OnboardingRequest = {
  nombre: string;
  documento: string;
  email: string;
  montoInicial: number;
};

export type OnboardingResponse = {
  onboardingId: string;
  status: "REQUESTED" | string;
};
