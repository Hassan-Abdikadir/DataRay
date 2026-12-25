/**
 * Integration boundary for the future DataRay Core platform.
 * The corporate website remains independent initially; all external
 * DataRay Core service calls should pass through this boundary.
 */

export interface CoreStatus {
  connected: boolean;
  environment: "standalone" | "connected";
}

export function getDataRayCoreStatus(): CoreStatus {
  const apiUrl = process.env.DATARAY_CORE_API_URL;
  return {
    connected: Boolean(apiUrl),
    environment: apiUrl ? "connected" : "standalone",
  };
}
