import React, { useState, useEffect } from "react";

const ProductCard = ({ product, images }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    setSelectedImageIndex(0);
  }, [images]);

  const renderStars = (score) => {
    const stars = [];
    const fullStars = Math.floor(score);
    const decimalPart = score % 1;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <span key={i} className="star full">
            ★
          </span>
        );
      } else if (i === fullStars + 1 && decimalPart > 0) {
        const percentage = Math.round(decimalPart * 100);
        stars.push(
          <span key={i} className="star partial">
            <span className="star-background">★</span>
            <span
              className="star-foreground"
              style={{ width: `${percentage}%` }}
            >
              ★
            </span>
          </span>
        );
      } else {
        stars.push(
          <span key={i} className="star empty">
            ★
          </span>
        );
      }
    }

    return stars;
  };

  if (!images || images.length === 0) {
    return (
      <div className="product-card">
        <div className="product-images">
          <div className="main-image-container">
            <div className="no-image-placeholder">Resim Yok</div>
          </div>
        </div>
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-price">${product.price}</p>
          <p className="product-stock">Stok: {product.stock}</p>
          <div className="product-popularity">
            <span className="stars-container">
              {renderStars(product.popularityScore)}
            </span>
            <span className="score-text">({product.popularityScore}/5)</span>
          </div>
          <p className="product-weight">Ağırlık: {product.weight}g</p>
        </div>
      </div>
    );
  }

  const displayImages = images.slice(0, 3);

  const showcaseImage =
    displayImages.find((img) => img.isShowCase) || displayImages[0];

  const otherImages = displayImages.filter((img) => img !== showcaseImage);

  const allImages = [showcaseImage, ...otherImages];

  const getColorClass = (colorName) => {
    if (!colorName) return "default-color";

    const colorMap = {
      red: "color-red",
      blue: "color-blue",
      green: "color-green",
      yellow: "color-yellow",
      purple: "color-purple",
      orange: "color-orange",
      pink: "color-pink",
      black: "color-black",
      white: "color-white",
      gray: "color-gray",
      brown: "color-brown",
      cyan: "color-cyan",
      magenta: "color-magenta",
      lime: "color-lime",
      maroon: "color-maroon",
      navy: "color-navy",
      olive: "color-olive",
      teal: "color-teal",
      silver: "color-silver",
      gold: "color-gold",
      coral: "color-coral",
      indigo: "color-indigo",
      violet: "color-violet",
      "yellow orange": "color-yellow-orange",
    };

    const normalizedColor = colorName.toLowerCase().trim();
    return colorMap[normalizedColor] || "color-custom";
  };

  const getColorStyle = (colorName) => {
    if (!colorName) return {};

    const normalizedColor = colorName.toLowerCase().trim();
    const colorMap = {
      red: "#ff0000",
      blue: "#0000ff",
      green: "#008000",
      yellow: "#ffff00",
      purple: "#800080",
      orange: "#ffa500",
      pink: "#ffc0cb",
      black: "#000000",
      white: "#ffffff",
      gray: "#808080",
      brown: "#a52a2a",
      cyan: "#00ffff",
      magenta: "#ff00ff",
      lime: "#00ff00",
      maroon: "#800000",
      navy: "#000080",
      olive: "#808000",
      teal: "#008080",
      silver: "#c0c0c0",
      gold: "#ffd700",
      coral: "#ff7f50",
      indigo: "#4b0082",
      violet: "#ee82ee",
      "yellow orange": "#ffae42",
    };

    return colorMap[normalizedColor] ? {} : { backgroundColor: colorName };
  };

  return (
    <div className="product-card">
      <div className="product-images">
        <div className="main-image-container">
          <img
            src={"https://localhost:7062" + allImages[selectedImageIndex].path}
            alt={allImages[selectedImageIndex].name}
            className="main-product-image"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "block";
            }}
          />
          <div className="image-fallback" style={{ display: "none" }}>
            Resim Yüklenemedi
          </div>
        </div>

        {allImages.length > 1 && (
          <div className="image-selector">
            {allImages.map((image, index) => (
              <label key={image.id} className="radio-label">
                <input
                  type="radio"
                  name={`product-image-${product.id}`}
                  value={index}
                  checked={selectedImageIndex === index}
                  onChange={() => setSelectedImageIndex(index)}
                  className="radio-input"
                />
                <span
                  className={`radio-custom ${getColorClass(image.color)}`}
                  style={getColorStyle(image.color)}
                  title={image.color || "Renk bilgisi yok"}
                ></span>
              </label>
            ))}
          </div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price}</p>
        <p className="product-stock">Stok: {product.stock}</p>
        <div className="product-popularity">
          <span className="stars-container">
            {renderStars(product.popularityScore)}
          </span>
          <span className="score-text">({product.popularityScore}/5)</span>
        </div>
        <p className="product-weight">Ağırlık: {product.weight}g</p>
      </div>
    </div>
  );
};

export default ProductCard;
