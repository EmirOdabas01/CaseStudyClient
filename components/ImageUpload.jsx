"use client";

import { useState } from "react";

export default function ImageUploadModal({ product, onSave, onCancel }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedFiles.length === 0) {
      alert("Lütfen en az bir resim seçin.");
      return;
    }

    setUploading(true);
    try {
      await onSave(selectedFiles);
      setSelectedFiles([]);
    } catch (error) {
      console.error("Resim yükleme hatası:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleCancel = () => {
    setSelectedFiles([]);
    onCancel();
  };

  return (
    <div className="modalOverlay">
      <div className="modalContent">
        <h2>Resim Yükle - {product.name}</h2>

        <form onSubmit={handleSubmit}>
          <div className="formGroup">
            <label>Resimleri Seçin:</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              disabled={uploading}
            />
            <small>Birden fazla resim seçebilirsiniz (JPEG, PNG, GIF)</small>
          </div>

          {selectedFiles.length > 0 && (
            <div className="selectedFiles">
              <h4>Seçilen Dosyalar:</h4>
              <ul>
                {selectedFiles.map((file, index) => (
                  <li key={index}>{file.name}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="formActions">
            <button type="button" onClick={handleCancel} disabled={uploading}>
              İptal
            </button>
            <button
              type="submit"
              className="primary"
              disabled={uploading || selectedFiles.length === 0}
            >
              {uploading ? "Yükleniyor..." : "Yükle"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
