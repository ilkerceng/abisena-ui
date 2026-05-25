/// <reference types="vite/client" />

declare module '*.css' {
  const content: string
  export default content
}

interface ImportMetaEnv {
  readonly DEV: boolean
  readonly PROD: boolean
  readonly MODE: string
  readonly VITE_PATIENTS_API_URL: string
  /** Network log API URL — defaults to `/api/network-logs` */
  readonly VITE_NETWORK_LOG_API_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
