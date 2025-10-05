"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
import ProductList from "@/components/ProductList";
import { apiService } from "./services/apiservice";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const productsData = await apiService.getProducts();
      console.log("Ürünler:", productsData);

      const productsWithImages = await Promise.all(
        productsData.map(async (product) => {
          try {
            const images = await apiService.getProductImages(product.id);

            const formattedImages = images.map((img) => ({
              ...img,
              Path: img.path.replace(/\\/g, "/"),
              ShowCase: img.isShowCase,
              Id: img.id,
            }));

            return {
              ...product,
              Id: product.id,
              Name: product.name,
              Stock: product.stock,
              PopularityScore: product.popularityScore,
              Weight: product.weight.toString() + "kg",
              Price: product.price,
              images: formattedImages,
            };
          } catch (error) {
            console.error(
              `Ürün ${product.id} resimleri yüklenirken hata:`,
              error
            );
            return {
              ...product,
              Id: product.id,
              Name: product.name,
              Stock: product.stock,
              PopularityScore: product.popularityScore,
              Weight: product.weight.toString() + "kg",
              Price: product.price,
              images: [],
            };
          }
        })
      );

      setProducts(productsWithImages);
    } catch (error) {
      console.error("Ürünler yüklenirken hata:", error);
      setError("Ürünler yüklenirken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="homeContainer">
        <Navbar />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "50vh",
            flexDirection: "column",
          }}
        >
          <h2>Ürünler Yükleniyor...</h2>
          <p>Lütfen bekleyiniz.</p>
        </div>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="homeContainer">
        <Navbar />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "50vh",
            flexDirection: "column",
          }}
        >
          <h2>Hata</h2>
          <p>{error}</p>
          <button
            onClick={fetchProducts}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              marginTop: "1rem",
            }}
          >
            Tekrar Dene
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="homeContainer">
      <Navbar />
      <main>
        <HeroSection />
        {products.length > 0 ? (
          <>
            <ProductList products={products} />
          </>
        ) : (
          <div
            style={{
              textAlign: "center",
              padding: "4rem 2rem",
              color: "#666",
            }}
          >
            <h2>Henüz ürün bulunmamaktadır.</h2>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
