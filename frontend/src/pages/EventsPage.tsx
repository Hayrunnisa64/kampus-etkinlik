import { useEffect, useState } from "react";
import EventFilter from "../components/events/EventFilter";
import EventList from "../components/events/EventList";
import { useEvents } from "../context/EventsContext";
import { getEvents } from "../api/event-service";
import { getErrorMessage } from "../api/client";
import type { CampusEvent, Category } from "../types/campus-event";

function EventsPage() {
  const { events: allEvents } = useEvents();
  const [events, setEvents] = useState<CampusEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const categories = [...new Set(allEvents.map((e) => e.category))];

  // Filtre değişince "Yükleniyor" göster, sonra istek effect içinde atılır
  function changeSearch(text: string) {
    setSearchText(text);
    setLoading(true);
    setError("");
  }

  function changeCategory(value: Category | "") {
    setCategory(value);
    setLoading(true);
    setError("");
  }

  // Arama kutusu veya kategori değişince backend'den yeniden çek
  useEffect(() => {
    let ignore = false;
    getEvents({ search: searchText.trim(), category })
      .then((data) => {
        if (!ignore) setEvents(data);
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
  }, [searchText, category]);

  return (
    <>
      <EventFilter
        searchText={searchText}
        category={category}
        categories={categories}
        onSearchChange={changeSearch}
        onCategoryChange={changeCategory}
      />

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="hata-kutusu" role="alert">{error}</p>
      ) : (
        <>
          {events.length > 0 && (
            <p id="sonuc">{events.length} etkinlik listeleniyor.</p>
          )}
          <EventList events={events} emptyText="Henüz etkinlik yok." />
        </>
      )}
    </>
  );
}
export default EventsPage;