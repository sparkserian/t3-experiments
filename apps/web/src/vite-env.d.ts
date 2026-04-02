/// <reference types="vite/client" />

import type { NativeApi, DesktopBridge } from "@t3experiments/contracts";

declare global {
  interface Window {
    nativeApi?: NativeApi;
    desktopBridge?: DesktopBridge;
  }
}
