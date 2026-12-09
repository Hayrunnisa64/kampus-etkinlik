import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isAxiosError } from "axios";
import { register } from "../api/auth-service";
import { useAuth } from "../context/AuthContext";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found: RegisterErrors = {};
    if (name.trim().length < 3) found.name = "Ad soyad en az 3 karakter olmalı.";
    if (!email.includes("@")) found.email = "Geçerli bir e-posta girin.";
    if (password.length < 6) found.password = "Şifre en az 6 karakter olmalı.";
    if (password2 !== password) found.password2 = "Şifreler aynı değil.";
    setErrors(found);
    setMessage("");
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      await register({ name: name.trim(), email, password });
      await login(email, password); // aynı bilgilerle giriş yap
      navigate("/admin");
    } catch (err) {
      if (isAxiosError(err) && err.response?.status === 409) {
        setMessage("Bu e-posta zaten kayıtlı.");
      } else if (isAxiosError(err) && !err.response) {
        setMessage("Sunucuya ulaşılamadı.");
      } else {
        setMessage("Kayıt yapılamadı.");
      }
      setSubmitting(false);
    }
  }

  return (
    <>
      <h2 className="bolum-baslik">Kayıt Ol</h2>

      {message && <p className="mesaj-hata" role="alert">{message}</p>}

      <form className="form" noValidate onSubmit={handleSubmit}>
        <label htmlFor="name">Ad Soyad</label>
        <input
          type="text"
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
        />
        <span className="hata-metni">{errors.name}</span>

        <label htmlFor="email">E-posta</label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
        />
        <span className="hata-metni">{errors.email}</span>

        <label htmlFor="password">Şifre</label>
        <input
          type="password"
          id="password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={errors.password ? true : undefined}
        />
        <span className="hata-metni">{errors.password}</span>

        <label htmlFor="password2">Şifre (tekrar)</label>
        <input
          type="password"
          id="password2"
          name="password2"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
          aria-invalid={errors.password2 ? true : undefined}
        />
        <span className="hata-metni">{errors.password2}</span>

        <button type="submit" disabled={submitting}>
          {submitting ? "Kayıt yapılıyor..." : "Kayıt ol"}
        </button>
      </form>

      <p>
        <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
      </p>
    </>
  );
}

export default RegisterPage;