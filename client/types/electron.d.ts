export {};

declare global {
  interface Window {
    electronAPI?: {
      minimize: () => void;
      maximize: () => void;
      close: () => void;
      isMaximized: () => Promise<boolean>;
      onMaximized: (callback: () => void) => () => void;
      onUnmaximized: (callback: () => void) => () => void;
    };
  }
}