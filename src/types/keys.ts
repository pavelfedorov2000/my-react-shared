import type { KEYS } from "../constants";

/** KeyboardEvent.key value from KEYS ("Escape", "ArrowLeft"…). */
export type TKey = (typeof KEYS)[keyof typeof KEYS];
