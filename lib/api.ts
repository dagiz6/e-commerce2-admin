"use client";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "";

export interface SignInData {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    // avatar?: string;
  };
  token: string;
  message: string;
}

export interface ProductData {
  _id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  images: string[];
}

export interface ProductsResponse {
  products: ProductData[];
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    };

    // Log the full request for debugging
    // console.log("API Request:", {
    //   url,
    //   method: config.method,
    //   body: config.body,
    // });
    const response = await fetch(url, config);

    if (!response.ok) {
      // Enhanced error logging
      console.error("API Error Response:", {
        status: response.status,
        statusText: response.statusText,
        url,
      });

      const error = await response.json().catch(() => ({
        message: "Network error occurred",
      }));

      console.error("API Error Details:", error);
      throw new Error(error.message || "Something went wrong");
    }

    return response.json();
  }

  async signIn(data: SignInData): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/sign-in", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }


  async createProduct(data: FormData): Promise<{ message: string }> {
    return this.request<{ message: string }>("/products/createProduct", {
      method: "POST",
      body: data,
      headers: {},
    });
  }
  async getAllProducts(): Promise<ProductsResponse> {
    return this.request<ProductsResponse>("/products/allProducts", {
      method: "GET",
    });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);