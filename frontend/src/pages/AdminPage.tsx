import { useState } from "react";
import { Link } from "react-router-dom";
import { useEvents } from "../context/EventsContext";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../api/client";
import { formatDate } from "../utils/format-date";

function AdminPage() {
  const { events, loading, error, deleteEvent } = useEvents();
  const { user } = useAuth();
  const [message, setMessage] = useState("");

  async function handleDelete(id: string, title: string) {
    if (!window.confirm(`"${title}" silinsin mi?`)) return;
    setMessage("");
    try {
      await deleteEvent(id);
    } catch (err) {
      setMessage(getErrorMessage(err));
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Etkinlik Yönetimi</h2>
      <p>
        <Link className="buton" to="/admin/new">
          + Yeni etkinlik
        </Link>
      </p>

      {message && <p className="mesaj-hata" role="alert">{message}</p>}

      {loading ? (
        <p>Yükleniyor...</p>
      ) : error ? (
        <p className="hata-kutusu" role="alert">{error}</p>
      ) : events.length === 0 ? (
        <p>Henüz etkinlik yok.</p>
      ) : (
        <table className="tablo">
          <thead>
            <tr>
              <th>Etkinlik</th>
              <th>Tarih</th>
              <th>Kategori</th>
              <th>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td data-baslik="Etkinlik">{event.title}</td>
                <td data-baslik="Tarih">{formatDate(event.date)}</td>
                <td data-baslik="Kategori">{event.category}</td>
                <td>
                  {user && user._id === event.owner ? (
                    <div className="islemler">
                      <Link className="buton" to={`/admin/${event._id}/edit`}>
                        Düzenle
                      </Link>
                      <button
                        type="button"
                        className="buton buton-sil"
                        onClick={() => handleDelete(event._id, event.title)}
                      >
                        Sil
                      </button>
                    </div>
                  ) : (
                    <span>Başkasına ait</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
export default AdminPage;