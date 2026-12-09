import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import EventDetail from "../components/events/EventDetail";
import { getEventById } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent } from "../types/campus-event";

function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState<CampusEvent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getEventById(id ?? "")
      .then((data) => {
        if (!ignore) setEvent(data);
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err));
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <p>Yükleniyor...</p>;
  if (error) return <p className="hata-kutusu" role="alert">{error}</p>;
  if (!event) return null;

  return (
    <>
      <h2>{event.title}</h2>
      <EventDetail event={event} />
    </>
  );
}
export default EventDetailPage;