"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiService } from "../services/apiservice";
import { useAuth } from "../contexts/authContexts";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    usernameoremail: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/admin");
    }
  }, [isAuthenticated, router]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.usernameoremail.trim()) {
      setError("Kullanıcı adı veya email gereklidir");
      setLoading(false);
      return;
    }

    if (!formData.password) {
      setError("Şifre gereklidir");
      setLoading(false);
      return;
    }

    try {
      console.log("Login attempt with:", formData);
      const response = await apiService.login(formData);

      console.log("Login response:", response);

      if (response.accessToken) {
        login({
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          expiration: response.expiration,
        });

        router.push("/admin");
      } else {
        setError("Giriş başarısız. Lütfen bilgilerinizi kontrol edin.");
      }
    } catch (error) {
      console.error("Login error:", error);
      setError(error.message || "Giriş sırasında bir hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  if (isAuthenticated) {
    return (
      <div className="formContainer">
        <div className="formBox">
          <h2 className="formTitle">Yönlendiriliyor...</h2>
          <p>Admin paneline yönlendiriliyorsunuz.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="formContainer">
      <form onSubmit={handleSubmit} className="formBox">
        <h2 className="formTitle">Giriş Yap</h2>

        {error && <div className="errorMessage">{error}</div>}

        <div className="formGroup">
          <label className="formLabel">Kullanıcı Adı veya Email</label>
          <input
            type="text"
            name="usernameoremail"
            value={formData.usernameoremail}
            onChange={handleChange}
            placeholder="Kullanıcı adınızı veya emailinizi girin"
            className="formInput"
            required
            disabled={loading}
          />
        </div>

        <div className="formGroup">
          <label className="formLabel">Şifre</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Şifrenizi girin"
            className="formInput"
            required
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          className="submitButton"
          disabled={loading}
          style={{
            backgroundColor: loading ? "#6c757d" : "#007bff",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Giriş Yapılıyor..." : "Giriş Yap"}
        </button>

        <p className="formLink">
          Hesabın yok mu? <Link href="/register">Kayıt ol</Link>
        </p>
      </form>
    </div>
  );
}
