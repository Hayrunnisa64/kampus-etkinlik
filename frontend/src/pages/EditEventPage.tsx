import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import NotFoundPage from "./NotFoundPage";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";
import { findEventById } from "../utils/filter-events";
import { apiToInputDate } from "../utils/format-date";
import type { EventFormData } from "../types/campus-event";

function EditEventPage() {
  const { id } = useParams();
  const { events, loading, error, updateEvent } = useEvents();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const event = findEventById(events, id ?? "");

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p className="hata-kutusu" role="alert">{error}</p>;
  if (!event) return <NotFoundPage />;

  // Adres elle yazılsa bile sahibi değilse form yerine mesaj göster
  if (!user || user._id !== event.owner) {
    return <p className="hata-kutusu" role="alert">Bu etkinlik size ait değil.</p>;
  }

  async function handleSubmit(data: EventFormData) {
    setMessage("");
    setSubmitting(true);
    try {
      await updateEvent(event!._id, data);
      navigate("/admin");
    } catch (err) {
      setMessage(getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Güncelle</h2>
      {message && <p className="mesaj-hata" role="alert">{message}</p>}
      <EventForm
        initialData={{
          ...event,
          capacity: String(event.capacity),
          date: apiToInputDate(event.date),
        }}
        submitText="Güncelle"
        submitting={submitting}
        onSubmit={handleSubmit}
      />
    </>
  );
}
export default EditEventPage;