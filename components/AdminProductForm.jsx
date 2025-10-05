"use client";

import { useState, useEffect } from "react";

export default function AdminProductForm({ product, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: "",
    stock: 0,
    popularityScore: 0,
    weight: 0,
    // price kaldırıldı
  });

  // Eğer düzenleme modundaysak, product verisini formData'ya yükle
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || "",
        stock: product.stock || 0,
        popularityScore: product.popularityScore || 0,
        weight: product.weight || 0,
        // price kaldırıldı
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modalOverlay">
      <div className="modalContent">
        <h2>{product ? "Ürünü Düzenle" : "Yeni Ürün Ekle"}</h2>

        <form onSubmit={handleSubmit}>
          <div className="formGroup">
            <label>Ürün Adı:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="formGroup">
            <label>Stok:</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="formGroup">
            <label>Popülerlik Puanı (0-5):</label>
            <input
              type="number"
              name="popularityScore"
              value={formData.popularityScore}
              onChange={handleChange}
              min="0"
              max="5"
              step="0.1"
              required
            />
          </div>

          <div className="formGroup">
            <label>Ağırlık (g):</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="formActions">
            <button type="button" onClick={onCancel}>
              İptal
            </button>
            <button type="submit" className="primary">
              {product ? "Güncelle" : "Oluştur"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
