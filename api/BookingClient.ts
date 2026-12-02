import { APIRequestContext, APIResponse } from '@playwright/test';
import { Booking } from '../test-data/bookings';

/** Thin client for the Restful Booker API, so tests read as business steps. */
export class BookingClient {
  constructor(private readonly request: APIRequestContext) {}

  async createToken(
    username = process.env.API_USERNAME ?? 'admin',
    password = process.env.API_PASSWORD ?? 'password123',
  ): Promise<string> {
    const response = await this.request.post('/auth', { data: { username, password } });
    const body = await response.json();
    return body.token;
  }

  createBooking(booking: Booking): Promise<APIResponse> {
    return this.request.post('/booking', { data: booking });
  }

  getBooking(id: number): Promise<APIResponse> {
    return this.request.get(`/booking/${id}`);
  }

  updateBooking(id: number, booking: Booking, token: string): Promise<APIResponse> {
    return this.request.put(`/booking/${id}`, {
      data: booking,
      headers: { Cookie: `token=${token}` },
    });
  }

  deleteBooking(id: number, token?: string): Promise<APIResponse> {
    return this.request.delete(`/booking/${id}`, {
      headers: token ? { Cookie: `token=${token}` } : {},
    });
  }
}
