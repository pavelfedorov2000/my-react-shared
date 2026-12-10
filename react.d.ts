/**
 * Additions to React's types. Connect once in the project (no runtime code):
 * /// <reference types="@pavelfedorov/react-shared/react" />  — e.g. in src/types/react-shared.d.ts
 */
import "react";

declare module "react" {
  /** CSS custom properties in inline styles without a cast: style={{ "--color-group-columns": columns }} */
  interface CSSProperties {
    [property: `--${string}`]: string | number | undefined;
  }

  /**
   * `inert` on any element (not focusable, not clickable, hidden from screen readers): <div inert="">.
   * React 18 types don't have it yet (added in React 19); an empty string is "on", React 18 renders it as is.
   */
  interface HTMLAttributes<T> {
    inert?: "";
  }
}
