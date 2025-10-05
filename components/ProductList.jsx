"use client";

import { useRef, useState, useEffect } from "react";
import Product from "./Product";

export default function ProductList({ products }) {
  const scrollContainerRef = useRef(null);
  const [productImages, setProductImages] = useState({});

  if (!products || products.length === 0) {
    return null;
  }

  useEffect(() => {
    const fetchImagesForProducts = async () => {
      const imagesMap = {};

      for (const product of products) {
        try {
          const response = await fetch(
            `https://localhost:7062/api/Product/GetImages/${product.id}`
          );
          if (response.ok) {
            const images = await response.json();
            imagesMap[product.id] = images;
          } else {
            imagesMap[product.id] = [];
          }
        } catch (error) {
          console.error(
            `Error fetching images for product ${product.id}:`,
            error
          );
          imagesMap[product.id] = [];
        }
      }

      setProductImages(imagesMap);
    };

    fetchImagesForProducts();
  }, [products]);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  return (
    <section className="productsSection">
      <div className="productsContainerWrapper">
        <button className="scrollButton scrollButtonLeft" onClick={scrollLeft}>
          ‹
        </button>

        <div className="productsContainer" ref={scrollContainerRef}>
          {products.map((product) => (
            <Product
              key={product.id}
              product={product}
              images={productImages[product.id] || []}
            />
          ))}
        </div>

        <button
          className="scrollButton scrollButtonRight"
          onClick={scrollRight}
        >
          ›
        </button>
      </div>
    </section>
  );
}
