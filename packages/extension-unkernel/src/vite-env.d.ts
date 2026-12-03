/// <reference types="vite/client" />

declare module '*.json' {
  const value: Record<string, string>;
  export default value;
}

declare module 'unkernel/unkernel.wasm?url' {
  const url: string;
  export default url;
}
