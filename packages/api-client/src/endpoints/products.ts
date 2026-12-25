import type { DataRayApiClient } from "../client";

export interface ApiProduct {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  status: string;
  version: string;
}

export function listProducts(client: DataRayApiClient) {
  return client.request<ApiProduct[]>("/api/v1/products");
}

export function createProduct(
  client: DataRayApiClient,
  payload: Omit<ApiProduct, "id">
) {
  return client.request<ApiProduct>("/api/v1/products", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
