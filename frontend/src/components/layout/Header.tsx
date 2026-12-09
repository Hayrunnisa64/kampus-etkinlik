import { useEffect } from "react";
import { useLocation, useMatch } from "react-router-dom";
import { useEvents } from "../../context/EventsContext";

interface HeaderText {
  title: string;
  subtitle: string;
}

// Sayfaya göre başlık şeridindeki yazılar
const headers: Record<string, HeaderText> = {
  "/": {
    title: "Kampüs Etkinlikleri",
    subtitle: "Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin.",
  },
  "/events": {
    title: "Tüm Etkinlikler",
    subtitle: "Kampüste düzenlenen tüm etkinlikler.",
  },
  "/login": { title: "Giriş Yap", subtitle: "" },
  "/register": { title: "Kayıt Ol", subtitle: "" },
  "/forgot-password": { title: "Şifremi Unuttum", subtitle: "" },
  "/admin": { title: "Etkinlik Yönetimi", subtitle: "" },
  "/admin/new": { title: "Etkinlik Ekle", subtitle: "" },
};

// Sekmede görünen sayfa adları
const pageNames: Record<string, string> = {
  "/": "Ana Sayfa",
  "/events": "Etkinlikler",
  "/admin": "Yönetim",
  "/admin/new": "Etkinlik Ekle",
  "/login": "Giriş Yap",
  "/register": "Kayıt Ol",
  "/forgot-password": "Şifremi Unuttum",
};

function Header() {
  const { pathname } = useLocation();
  const { events } = useEvents();
  const detailMatch = useMatch("/events/:id");
  const current = detailMatch
    ? events.find((e) => e._id === detailMatch.params.id)
    : undefined;

  let text: HeaderText | undefined = headers[pathname];
  if (!text && pathname.endsWith("/edit")) {
    text = { title: "Etkinlik Güncelle", subtitle: "" };
  }
  if (!text && detailMatch) {
    // Detayda başlık etkinliğin adı; liste gelene kadar genel başlık
    text = current
      ? { title: current.title, subtitle: `${current.category} · ${current.location}` }
      : { title: "Etkinlik Detayı", subtitle: "" };
  }
  if (!text) text = { title: "Sayfa bulunamadı", subtitle: "" };

  // Sayfa değişince sekme adı da değişsin
  useEffect(() => {
    let name = pageNames[pathname];
    if (!name && pathname.endsWith("/edit")) name = "Etkinlik Güncelle";
    if (!name && pathname.startsWith("/events/")) name = "Etkinlik Detayı";
    document.title = `${name ?? "Sayfa bulunamadı"} — Kampüs Etkinlikleri`;
  }, [pathname]);

  return (
    <header className="site-baslik">
      <h1>{text.title}</h1>
      {text.subtitle && <p>{text.subtitle}</p>}
    </header>
  );
}

export default Header;