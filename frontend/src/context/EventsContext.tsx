import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { CampusEvent, Category, EventFormData, EventPayload } from "../types/campus-event";
import {
  createEvent as createEventRequest,
  deleteEvent as deleteEventRequest,
  getEvents,
  updateEvent as updateEventRequest,
} from "../api/event-service";
import { getErrorMessage } from "../api/client";
import { inputToApiDate } from "../utils/format-date";

interface EventsContextValue {
  events: CampusEvent[];
  loading: boolean;
  error: string;
  addEvent: (data: EventFormData) => Promise<void>;
  updateEvent: (id: string, data: EventFormData) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

const EventsContext = createContext<EventsContextValue | null>(null);

// toPayload: form verisini API gövdesine çevirir (owner gönderilmez, backend belirler)
function toPayload(data: EventFormData): EventPayload {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    capacity: Number(data.capacity),
    date: inputToApiDate(data.date), // "YYYY-AA-GG" → "GG-AA-YYYY"
    time: data.time,
    location: data.location.trim(),
    description: data.description.trim(),
  };
}

export function EventsProvider({ children }: { children: ReactNode }) {
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getEvents()
      .then((data) => setEvents(data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, []);

  // Önce API, sonra state: hata olursa fonksiyon fırlatır, sayfa yakalar
  async function addEvent(data: EventFormData) {
    const created = await createEventRequest(toPayload(data));
    setEvents((prev) => [...prev, created]);
  }

  async function updateEvent(id: string, data: EventFormData) {
    const updated = await updateEventRequest(id, toPayload(data));
    setEvents((prev) => prev.map((e) => (e._id === id ? updated : e)));
  }

  async function deleteEvent(id: string) {
    await deleteEventRequest(id);
    setEvents((prev) => prev.filter((e) => e._id !== id));
  }

  return (
    <EventsContext.Provider
      value={{ events, loading, error, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const value = useContext(EventsContext);
  if (value === null) throw new Error("Provider yok");
  return value;
}