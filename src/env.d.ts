/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

import type { Alpine } from "alpinejs";

declare global {
  interface Window {
    Alpine?: Alpine;
  }

  interface WindowEventMap {
    "familia:prefill-booking": CustomEvent<{ plan?: string; mentorId?: string }>;
  }

  namespace astroHTML.JSX {
    interface ButtonHTMLAttributes {
      commandfor?: string;
      command?:
        | "show-modal"
        | "close"
        | "request-close"
        | "toggle-popover"
        | "show-popover"
        | "hide-popover"
        | (string & {});
    }

    interface DialogHTMLAttributes {
      closedby?: "any" | "closerequest" | "none";
    }
  }
}
