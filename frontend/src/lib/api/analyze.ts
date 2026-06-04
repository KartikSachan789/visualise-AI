// lib/api/analyze.ts
// Typed fetch wrapper for POST /api/v1/analyze.
// Centralises the API call so it's easy to change the base URL or add auth later.

import type { DiagramSchema } from '@/types/schema';

// Base URL is configurable via env var — defaults to local backend
const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000';

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Send user text to the backend AI pipeline and receive a diagram schema.
 * Throws ApiError on non-200 responses with a human-readable message.
 */
export async function analyzeText(text: string, diagramType?: string): Promise<DiagramSchema> {
  const response = await fetch(`${API_BASE}/api/v1/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      diagram_type: diagramType === 'auto' ? undefined : diagramType,
    }),
  });

  if (!response.ok) {
    // Backend returns { detail: { error, message, detail } } on failure
    const body = await response.json().catch(() => ({}));
    const message =
      body?.detail?.message ??
      body?.message ??
      `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status);
  }

  return response.json() as Promise<DiagramSchema>;
}
