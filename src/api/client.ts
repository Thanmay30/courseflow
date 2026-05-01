/**
 * Shared API helpers. The mock API simulates real-world latency and errors
 * so the UI has to deal with loading and error states properly.
 */

export class NotFoundError extends Error {
  status = 404;
  constructor(message = 'Resource not found') {
    super(message);
    this.name = 'NotFoundError';
  }
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/** Random delay between 300-600ms to simulate a real network round trip. */
export function delay(min = 300, max = 600): Promise<void> {
  const ms = Math.random() * (max - min) + min;
  return new Promise((resolve) => setTimeout(resolve, ms));
}
