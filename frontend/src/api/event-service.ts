import { api } from "./client";
import type { CampusEvent, EventPayload } from "../types/campus-event";

export interface EventParams {
  search?: string;
  category?: string;
}

export async function getEvents(params?: EventParams) {
  // boş arama/kategori URL'ye eklenmesin
  const query = {
    search: params?.search || undefined,
    category: params?.category || undefined,
  };
  const res = await api.get<CampusEvent[]>("/events", { params: query });
  return res.data;
}

export async function getUpcomingEvents() {
  const res = await api.get<CampusEvent[]>("/events/upcoming");
  return res.data;
}

export async function getEventById(id: string) {
  const res = await api.get<CampusEvent>(`/events/${id}`);
  return res.data;
}

export async function createEvent(payload: EventPayload) {
  const res = await api.post<CampusEvent>("/events", payload);
  return res.data;
}

export async function updateEvent(id: string, payload: Partial<EventPayload>) {
  const res = await api.patch<CampusEvent>(`/events/${id}`, payload);
  return res.data;
}

export async function deleteEvent(id: string) {
  const res = await api.delete(`/events/${id}`);
  return res.data;
}