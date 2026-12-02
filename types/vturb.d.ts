// Typing for the VTurb / ConverteAI custom element used by the VSL components.
import type React from "react";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "vturb-smartplayer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        id?: string;
        style?: React.CSSProperties & Record<`--${string}`, string>;
      };
    }
  }
}
