/// <reference types="vite/client" />

// (Optional) declare any custom VITE_* vars you might add later
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
