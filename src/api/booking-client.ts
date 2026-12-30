import type { APIRequestContext, APIResponse } from "@playwright/test";
import type { AuthResponse, Booking, CreateBookingResponse } from "./types";

export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  private authHeader(token?: string): Record<string, string> {
    return token ? { Cookie: `token=${token}` } : {};
  }

  async getToken(): Promise<string> {
    const response = await this.request.post("/auth", {
      data: { username: "admin", password: "password123" },
    });
    const body: AuthResponse = await response.json();
    return body.token;
  }

  async create(booking: Booking): Promise<APIResponse> {
    return this.request.post("/booking", { data: booking });
  }

  async createAndGetId(booking: Booking): Promise<number> {
    const response = await this.create(booking);
    if (!response.ok()) {
      throw new Error(`Could not create booking: ${response.status()}`);
    }
    const body: CreateBookingResponse = await response.json();
    return body.bookingid;
  }

  async get(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  async update(
    id: number,
    booking: Booking,
    token?: string,
  ): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: this.authHeader(token),
    });
  }

  async patch(
    id: number,
    changes: Partial<Booking>,
    token?: string,
  ): Promise<APIResponse> {
    return this.request.patch(`/booking/${id}`, {
      data: changes,
      headers: this.authHeader(token),
    });
  }
  async delete(id: number, token?: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, {
      headers: this.authHeader(token),
    });
  }
}
