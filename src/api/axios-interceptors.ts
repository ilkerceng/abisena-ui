import {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'

import {
  isNetworkLogUrl,
  sendNetworkLog,
  type NetworkLogPayload,
} from '@/api/network-log-api'

interface RequestMetadata {
  startTime: number
  requestId: string
}

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    metadata?: RequestMetadata
  }
}

function buildRequestUrl(config: InternalAxiosRequestConfig): string {
  if (config.baseURL && config.url) {
    try {
      return new URL(config.url, config.baseURL).toString()
    } catch {
      return config.url
    }
  }
  return config.url ?? config.baseURL ?? ''
}

function createLogPayload(
  config: InternalAxiosRequestConfig,
  options: Pick<NetworkLogPayload, 'status' | 'success' | 'errorMessage'>,
): NetworkLogPayload {
  const startTime = config.metadata?.startTime ?? Date.now()
  const method = (config.method ?? 'get').toUpperCase()

  return {
    id: config.metadata?.requestId ?? crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    method,
    url: buildRequestUrl(config),
    durationMs: Date.now() - startTime,
    ...options,
  }
}

function logNetworkEvent(payload: NetworkLogPayload) {
  if (isNetworkLogUrl(payload.url)) return
  void sendNetworkLog(payload)
}

export function setupAxiosInterceptors(instance: AxiosInstance) {
  instance.interceptors.request.use(
    (config) => {
      config.metadata = {
        startTime: Date.now(),
        requestId: crypto.randomUUID(),
      }
      return config
    },
    (error: AxiosError) => Promise.reject(error),
  )

  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      logNetworkEvent(
        createLogPayload(response.config, {
          status: response.status,
          success: true,
        }),
      )
      return response
    },
    (error: AxiosError) => {
      const config = error.config

      if (config) {
        logNetworkEvent(
          createLogPayload(config, {
            status: error.response?.status,
            success: false,
            errorMessage: error.message,
          }),
        )
      }

      return Promise.reject(error)
    },
  )
}
