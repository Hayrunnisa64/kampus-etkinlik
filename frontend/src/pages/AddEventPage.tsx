import { useState } from "react";
import { useNavigate } from "react-router-dom";
import EventForm from "../components/forms/EventForm";
import { useEvents } from "../context/EventsContext";
import { getErrorMessage } from "../api/client";
import type { EventFormData } from "../types/campus-event";

const emptyForm: EventFormData = {
  title: "",
  category: "",
  capacity: "",
  date: "",
  time: "",
  location: "",
  description: "",
};

function AddEventPage() {
  const { addEvent } = useEvents();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(data: EventFormData) {
    setMessage("");
    setSubmitting(true);
    try {
      await addEvent(data);
      navigate("/admin");
    } catch (err) {
      setMessage(getErrorMessage(err));
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Ekle</h2>
      {message && <p className="mesaj-hata" role="alert">{message}</p>}
      <EventForm
        initialData={emptyForm}
        submitText="Kaydet"
        submitting={submitting}
        onSubmit={handleSubmit}
      />
    </>
  );
}
export default AddEventPage;