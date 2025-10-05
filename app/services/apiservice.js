import { tokenService } from "./tokenService";

const API_BASE_URL = "https://localhost:7062/api";

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = tokenService.getAccessToken();

    const config = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    if (token && !options.skipAuth) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    if (config.body && typeof config.body === "object") {
      config.body = JSON.stringify(config.body);
    }

    try {
      console.log("🔄 API Request:", {
        url,
        method: config.method,
        body: config.body,
      });

      const response = await fetch(url, config);
      console.log("📡 API Response Status:", response.status);

      if (response.status === 401) {
        tokenService.removeTokens();
        throw new Error("Oturum süresi doldu. Lütfen tekrar giriş yapın.");
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const text = await response.text();
      const data = text ? JSON.parse(text) : { success: true };

      console.log("✅ API Response Data:", data);
      return data;
    } catch (error) {
      console.error("❌ API Request Error:", error);
      throw error;
    }
  }

  async register(userData) {
    return this.request("/User/CreateUser", {
      method: "POST",
      body: userData,
    });
  }

  async login(credentials) {
    return this.request("/Auth/Login", {
      method: "POST",
      body: credentials,
    });
  }

  async getProducts() {
    return this.request("/Product/get", {
      method: "GET",
    });
  }

  async getProductById(productId) {
    return this.request(`/Product/get/${productId}`, {
      method: "GET",
    });
  }

  async createProduct(productData) {
    const requestData = {
      name: productData.name,
      stock: productData.stock,
      weight: productData.weight,
      popularityScore: productData.popularityScore,
    };

    return this.request("/Product/Create", {
      method: "POST",
      body: requestData,
    });
  }

  async updateProduct(productId, productData) {
    const requestData = {
      ...productData,
      id: productId,
    };
    return this.request("/Product/Put", {
      method: "PUT",
      body: requestData,
    });
  }
  async deleteProduct(productId) {
    return this.request(`/Product/Delete/${productId}`, {
      method: "DELETE",
    });
  }

  async getProductImages(productId) {
    const images = await this.request(`/Product/GetImages/${productId}`, {
      method: "GET",
    });

    const baseURL = "https://localhost:7062";
    const formattedImages = images.map((img) => ({
      ...img,
      Path: `${baseURL}${img.path.replace(/\\/g, "/")}`,
      ShowCase: img.isShowCase,
      Id: img.id,
    }));

    return formattedImages;
  }

  async uploadProductImage(productId, formData) {
    const url = `${this.baseURL}/Product/Upload/${productId}`;
    const token = tokenService.getAccessToken();

    const config = {
      method: "POST",
      body: formData,
      headers: {},
    };

    // Token'ı ekle
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    try {
      console.log("🔄 Resim Yükleme Request:", {
        url,
        method: config.method,
      });

      const response = await fetch(url, config);
      console.log("📡 Resim Yükleme Response Status:", response.status);

      if (response.status === 401) {
        tokenService.removeTokens();
        throw new Error("Oturum süresi doldu. Lütfen tekrar giriş yapın.");
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("✅ Resim Yükleme Response Data:", data);
      return data;
    } catch (error) {
      console.error("❌ Resim Yükleme Error:", error);
      throw error;
    }
  }
  async deleteProductImage(imageId) {
    return this.request(`/Product/DeleteImage/${imageId}`, {
      method: "DELETE",
    });
  }
  async updateImageProperties(imageProperty) {
    console.log("🔄 Tek Resim Özelliği Güncelleme:", imageProperty);
    return this.request("/Product/UpdateShowcaseAndColor", {
      method: "PUT",
      body: imageProperty,
    });
  }
}

export const apiService = new ApiService();
