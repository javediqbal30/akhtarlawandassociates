// Sanity connection settings, shared by the embedded Studio (/studio)
// and the website's blog pages. These values are public by design:
// the project ID and dataset name are visible in every API request.
export const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || "in0u6pz4";
export const dataset = import.meta.env.VITE_SANITY_DATASET || "production";
export const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || "2025-01-01";
export const studioBasePath = "/studio";
