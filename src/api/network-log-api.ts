export interface NetworkLogPayload {
  id: string
  timestamp: string
  method: string
  url: string
  status?: number
  durationMs: number
  success: boolean
  errorMessage?: string
}

/** TODO: Replace with the real network log API base URL when backend is ready. */
export const NETWORK_LOG_API_ENDPOINT =
  import.meta.env.VITE_NETWORK_LOG_API_URL ?? '/api/network-logs'

export function isNetworkLogUrl(url?: string): boolean {
  if (!url) return false
  return url.includes(NETWORK_LOG_API_ENDPOINT)
}

/**
 * TODO: Wire up the network log API endpoint (POST) when the backend is available.
 * This must not use `axiosInstance` to avoid interceptor recursion.
 */
export async function sendNetworkLog(payload: NetworkLogPayload): Promise<void> {
  if (import.meta.env.DEV) {
    console.debug('[network-log]', payload, { endpoint: NETWORK_LOG_API_ENDPOINT })
  }

  // TODO: POST payload to NETWORK_LOG_API_ENDPOINT
  // await fetch(NETWORK_LOG_API_ENDPOINT, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload),
  // })

}
