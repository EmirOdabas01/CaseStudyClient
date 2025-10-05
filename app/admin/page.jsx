// pages/AdminPage.jsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/authContexts";
import AdminLayout from "../../components/AdminLayout";
import AdminProductsList from "@/components/AdminProductList";
import AdminProductForm from "../../components/AdminProductForm";
import ImageUploadModal from "@/components/ImageUpload";
import ImagePropertiesModal from "@/components/ImagePropertiesModal";
import { apiService } from "../services/apiservice";

export default function AdminPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showImageProperties, setShowImageProperties] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProductForImage, setSelectedProductForImage] = useState(null);
  const [selectedProductImages, setSelectedProductImages] = useState([]);
  const [savingImageProperties, setSavingImageProperties] = useState(false);

  const { isAuthenticated, loading: authLoading } = useAuth();
  const router = useRouter();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const productsData = await apiService.getProducts();

      const productsWithImages = await Promise.all(
        productsData.map(async (product) => {
          try {
            const images = await apiService.getProductImages(product.id);
            return {
              ...product,
              imagesCount: images.length,
            };
          } catch (error) {
            console.error(
              `Ürün ${product.id} resimleri yüklenirken hata:`,
              error
            );
            return { ...product, imagesCount: 0 };
          }
        })
      );

      setProducts(productsWithImages);
    } catch (error) {
      console.error("Ürünler yüklenirken hata:", error);
      alert("Ürünler yüklenirken bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push("/login");
    } else if (isAuthenticated) {
      fetchProducts();
    }
  }, [isAuthenticated, authLoading, router]);

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleManageImages = async (product) => {
    try {
      const images = await apiService.getProductImages(product.id);
      setSelectedProductForImage(product);
      setSelectedProductImages(images);
      setShowImageProperties(true);
    } catch (error) {
      console.error("Resimler yüklenirken hata:", error);
      alert("Resimler yüklenirken bir hata oluştu.");
    }
  };

  const handleSaveImageProperties = async (imageProperties) => {
    if (!selectedProductForImage) return;

    try {
      setSavingImageProperties(true);

      const promises = imageProperties.map((prop) =>
        apiService.updateImageProperties(prop)
      );

      await Promise.all(promises);

      alert("Tüm resim özellikleri başarıyla güncellendi!");
      setShowImageProperties(false);
      setSelectedProductForImage(null);
      setSelectedProductImages([]);

      await fetchProducts();
    } catch (error) {
      console.error("Resim özellikleri güncellenirken hata:", error);
      alert(
        "Resim özellikleri güncellenirken bir hata oluştu: " + error.message
      );
    } finally {
      setSavingImageProperties(false);
    }
  };

  const handleUploadImage = (product) => {
    setSelectedProductForImage(product);
    setShowImageUpload(true);
  };

  const handleSaveImages = async (files) => {
    if (!selectedProductForImage) return;

    try {
      const formData = new FormData();

      files.forEach((file) => {
        formData.append("files", file);
      });

      await apiService.uploadProductImage(selectedProductForImage.id, formData);
      alert("Resimler başarıyla yüklendi!");
      setShowImageUpload(false);
      setSelectedProductForImage(null);

      await fetchProducts();
    } catch (error) {
      console.error("Resim yüklenirken hata:", error);
      alert("Resim yüklenirken bir hata oluştu: " + error.message);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (confirm("Bu ürünü silmek istediğinizden emin misiniz?")) {
      try {
        await apiService.deleteProduct(productId);
        await fetchProducts();
        alert("Ürün başarıyla silindi.");
      } catch (error) {
        console.error("Ürün silinirken hata:", error);
        alert("Ürün silinirken bir hata oluştu.");
      }
    }
  };

  const handleSaveProduct = async (productData) => {
    try {
      if (editingProduct) {
        await apiService.updateProduct(editingProduct.id, productData);
        alert("Ürün başarıyla güncellendi.");
      } else {
        await apiService.createProduct(productData);
        alert("Ürün başarıyla eklendi.");
      }

      setShowForm(false);
      setEditingProduct(null);
      await fetchProducts();
    } catch (error) {
      console.error("Ürün kaydedilirken hata:", error);
      alert("Ürün kaydedilirken bir hata oluştu.");
    }
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const handleCancelImageUpload = () => {
    setShowImageUpload(false);
    setSelectedProductForImage(null);
  };

  const handleCancelImageProperties = () => {
    setShowImageProperties(false);
    setSelectedProductForImage(null);
    setSelectedProductImages([]);
  };

  if (authLoading || loading) {
    return (
      <div className="formContainer">
        <div className="formBox" style={{ textAlign: "center" }}>
          <h2 className="formTitle">Yükleniyor...</h2>
          <p>Ürünler yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <AdminLayout>
      <div className="adminHeader">
        <h1 className="adminTitle">Admin Dashboard - Ürün Yönetimi</h1>
        <div className="adminActions">
          <button className="adminButton primary" onClick={handleAddProduct}>
            Yeni Ürün Ekle
          </button>
          <button className="adminButton secondary" onClick={fetchProducts}>
            Listeyi Yenile
          </button>
        </div>
      </div>

      <div style={{ padding: "0 2rem" }}>
        <AdminProductsList
          products={products}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
          onUploadImage={handleUploadImage}
          onManageImages={handleManageImages}
        />
      </div>

      {showForm && (
        <AdminProductForm
          product={editingProduct}
          onSave={handleSaveProduct}
          onCancel={handleCancelForm}
        />
      )}

      {showImageUpload && (
        <ImageUploadModal
          product={selectedProductForImage}
          onSave={handleSaveImages}
          onCancel={handleCancelImageUpload}
        />
      )}

      {showImageProperties && (
        <ImagePropertiesModal
          product={selectedProductForImage}
          images={selectedProductImages}
          onSave={handleSaveImageProperties}
          onCancel={handleCancelImageProperties}
          saving={savingImageProperties}
        />
      )}
    </AdminLayout>
  );
}
