export interface RetryOptions {
  retries?: number;
  baseDelayMs?: number;
}

/**
 * Retries an asynchronous function with exponential backoff.
 * 
 * @param fn The async function to execute.
 * @param options Configuration for retries and delay.
 * @returns The result of the function if successful.
 * @throws The last error encountered if all retries fail.
 */
export async function retry<T>(
  fn: () => Promise<T>,
  options: RetryOptions = {}
): Promise<T> {
  const retries = options.retries ?? 3;
  const baseDelayMs = options.baseDelayMs ?? 100;

  let lastError: unknown;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (attempt === retries) {
        break;
      }
      const delay = baseDelayMs * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}
