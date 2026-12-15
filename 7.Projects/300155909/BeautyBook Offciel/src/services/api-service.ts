import { Http } from '@nativescript/core';
import { API_BASE_URL } from '../config';

export interface BeautyService {
  id: number; name: string; category: string; description: string; price: number; duration: number;
}

export async function getServices(): Promise<BeautyService[]> {
  const response = await Http.getJSON<BeautyService[]>(`${API_BASE_URL}/api/services`);
  return response;
}

export async function createBooking(payload: {
  customerName: string; serviceId: number; date: string; time: string; notes?: string;
}) {
  return Http.request({
    url: `${API_BASE_URL}/api/bookings`,
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    content: JSON.stringify(payload)
  });
}

export async function getBookings() {
  return Http.getJSON<any[]>(`${API_BASE_URL}/api/bookings`);
}
