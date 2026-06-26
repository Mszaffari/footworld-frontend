import api from "@/api/axios";

import type {
  LoginRequest,
  LoginResponse,
} from "@/types/auth.types";

class AuthService {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>(
      "/auth/login",
      data
    );

    return response.data;
  }

  async register(data: unknown) {
    const response = await api.post(
      "/auth/register",
      data
    );

    return response.data;
  }

  async logout() {
    localStorage.removeItem("access_token");
  }
}

export default new AuthService();