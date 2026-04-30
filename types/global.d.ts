import type Lenis from "@studio-freight/lenis";

declare module "*.css";

declare global {
  interface Window {
    lenis?: Lenis;
  }
}
