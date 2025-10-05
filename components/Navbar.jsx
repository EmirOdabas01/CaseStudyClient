"use client";
import Link from "next/link";
import { useAuth } from "@/app/contexts/authContexts";

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  return (
    <nav className="navbar">
      <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
        <Link href="/" className="logo">
          MyApp
        </Link>
        <Link href="/admin" style={{ color: "#666", textDecoration: "none" }}>
          Admin
        </Link>
      </div>
      <div className="navButtons">
        {isAuthenticated ? (
          <>
            <span style={{ color: "#333", marginRight: "1rem" }}>
              Hoş geldiniz!
            </span>
            <button
              onClick={handleLogout}
              className="navButton"
              style={{
                background: "none",
                border: "1px solid #dc3545",
                color: "#dc3545",
              }}
            >
              Çıkış Yap
            </button>
          </>
        ) : (
          <>
            <Link href="/login" className="navButton">
              Giriş Yap
            </Link>
            <Link href="/register" className="navButton primary">
              Kayıt Ol
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
