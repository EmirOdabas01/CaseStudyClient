"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiService } from "../services/apiservice";
import { useAuth } from "../contexts/authContexts";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    NameSurname: "",
    Username: "",
    Email: "",
    Password: "",
    PasswordConfirm: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();
  const { login } = useAuth();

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
    setSuccess("");

    if (formData.Password !== formData.PasswordConfirm) {
      setError("Şifreler eşleşmiyor");
      setLoading(false);
      return;
    }

    if (formData.Password.length < 6) {
      setError("Şifre en az 6 karakter olmalıdır");
      setLoading(false);
      return;
    }

    try {
      const response = await apiService.register(formData);

      if (response.succeeded) {
        setSuccess("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz...");

        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        setError(response.message || "Kayıt işlemi başarısız");
      }
    } catch (error) {
      setError(error.message || "Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="formContainer">
      <form onSubmit={handleSubmit} className="formBox">
        <h2 className="formTitle">Register</h2>

        {error && (
          <div
            style={{
              padding: "0.75rem",
              backgroundColor: "#f8d7da",
              color: "#721c24",
              border: "1px solid #f5c6cb",
              borderRadius: "4px",
              marginBottom: "1rem",
            }}
          >
            {error}
          </div>
        )}

        {success && (
          <div
            style={{
              padding: "0.75rem",
              backgroundColor: "#d4edda",
              color: "#155724",
              border: "1px solid #c3e6cb",
              borderRadius: "4px",
              marginBottom: "1rem",
            }}
          >
            {success}
          </div>
        )}

        <div className="formGroup">
          <label className="formLabel">Name Surname</label>
          <input
            type="text"
            name="NameSurname"
            value={formData.NameSurname}
            onChange={handleChange}
            placeholder="Enter your name and surname"
            className="formInput"
            required
            disabled={loading}
          />
        </div>

        <div className="formGroup">
          <label className="formLabel">Username</label>
          <input
            type="text"
            name="Username"
            value={formData.Username}
            onChange={handleChange}
            placeholder="Enter your username"
            className="formInput"
            required
            disabled={loading}
          />
        </div>

        <div className="formGroup">
          <label className="formLabel">Email</label>
          <input
            type="email"
            name="Email"
            value={formData.Email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="formInput"
            required
            disabled={loading}
          />
        </div>

        <div className="formGroup">
          <label className="formLabel">Password</label>
          <input
            type="password"
            name="Password"
            value={formData.Password}
            onChange={handleChange}
            placeholder="Enter your password"
            className="formInput"
            required
            disabled={loading}
          />
        </div>

        <div className="formGroup">
          <label className="formLabel">Confirm Password</label>
          <input
            type="password"
            name="PasswordConfirm"
            value={formData.PasswordConfirm}
            onChange={handleChange}
            placeholder="Confirm your password"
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
            backgroundColor: loading ? "#6c757d" : "#28a745",
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Kayıt Yapılıyor..." : "Kayıt Ol"}
        </button>

        <p className="formLink">
          Zaten hesabın var mı? <Link href="/login">Giriş yap</Link>
        </p>
      </form>
    </div>
  );
}
