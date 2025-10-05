"use client";

import { useState, useEffect } from "react";

export default function ImagePropertiesModal({
  product,
  images,
  onSave,
  onCancel,
  saving,
}) {
  const [imageProperties, setImageProperties] = useState([]);

  const colorOptions = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Renk ${i + 1}`,
  }));

  useEffect(() => {
    if (images && images.length > 0) {
      const initialProperties = images.map((img) => ({
        id: img.id,
        isShowCase: img.isShowCase || false,
        colorId: img.colorId || 1,
      }));
      setImageProperties(initialProperties);
    }
  }, [images]);

  const handlePropertyChange = (imageId, field, value) => {
    setImageProperties((prev) =>
      prev.map((img) => (img.id === imageId ? { ...img, [field]: value } : img))
    );
  };

  const handleShowcaseChange = (imageId) => {
    setImageProperties((prev) =>
      prev.map((img) => ({
        ...img,
        isShowCase: img.id === imageId,
      }))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSave(imageProperties);
  };

  return (
    <div className="modalOverlay">
      <div className="modalContent">
        <h2>Resim Özelliklerini Düzenle - {product.name}</h2>

        <form onSubmit={handleSubmit}>
          <div className="imagePropertiesList">
            {imageProperties.map((imgProp, index) => (
              <div key={imgProp.id} className="imagePropertyItem">
                <div className="imagePreview">
                  <img
                    src={images.find((img) => img.id === imgProp.id)?.path}
                    alt={`Resim ${index + 1}`}
                    className="propertyImage"
                  />
                  <div className="imageInfo">
                    <span>Resim ID: {imgProp.id}</span>
                  </div>
                </div>

                <div className="propertyControls">
                  <div className="propertyGroup">
                    <label className="checkboxLabel">
                      <input
                        type="checkbox"
                        checked={imgProp.isShowCase}
                        onChange={() => handleShowcaseChange(imgProp.id)}
                      />
                      Showcase Resmi
                    </label>
                  </div>

                  <div className="propertyGroup">
                    <label>Color ID:</label>
                    <select
                      value={imgProp.colorId}
                      onChange={(e) =>
                        handlePropertyChange(
                          imgProp.id,
                          "colorId",
                          parseInt(e.target.value)
                        )
                      }
                    >
                      {colorOptions.map((color) => (
                        <option key={color.id} value={color.id}>
                          {color.name} (ID: {color.id})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="formActions">
            <button type="button" onClick={onCancel} disabled={saving}>
              İptal
            </button>
            <button type="submit" className="primary" disabled={saving}>
              {saving ? "Kaydediliyor..." : "Kaydet"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
