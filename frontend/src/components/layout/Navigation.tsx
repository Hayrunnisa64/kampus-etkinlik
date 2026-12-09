import { useEffect, useRef } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const pendingLogout = useRef(false);

  // Ana sayfaya ulaşıldıktan SONRA çıkış yap; yoksa korumalı sayfa
  // kullanıcıyı giriş sayfasına yönlendirir.
  useEffect(() => {
    if (pendingLogout.current && pathname === "/") {
      pendingLogout.current = false;
      logout();
    }
  }, [pathname, logout]);

  function handleLogout() {
    if (pathname === "/") {
      logout();
    } else {
      pendingLogout.current = true;
      navigate("/");
    }
  }

  return (
    <nav className="menu">
      <NavLink to="/" end>
        Ana Sayfa
      </NavLink>
      <NavLink to="/events">Etkinlikler</NavLink>

      {user ? (
        <>
          <NavLink to="/admin">Yönetim</NavLink>
          <span className="kullanici-adi">{user.name}</span>
          <button type="button" onClick={handleLogout}>
            Çıkış
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login">Giriş</NavLink>
          <NavLink to="/register">Kayıt</NavLink>
        </>
      )}
    </nav>
  );
}

export default Navigation;