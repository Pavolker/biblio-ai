/// <reference types="vite/client" />

declare namespace ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string;
}

declare namespace ImportMeta {
  readonly env: ImportMetaEnv;
}
