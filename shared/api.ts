/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

export interface Project {
  id: string;
  name: string;
  description: string;
  created: string;
  updated: string;
  status: "draft" | "published";
  gradient: string;
  data?: any; // The canvas elements and state
}

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}
