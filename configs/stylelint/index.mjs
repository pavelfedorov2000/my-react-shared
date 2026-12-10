import stylelintOrder from "stylelint-order";

import integerUnits from "./integer-units.mjs";
import { PROPERTY_GROUPS } from "./property-groups.mjs";
import responsiveOrder from "./responsive-order.mjs";

/**
 * Stylelint config for SCSS (BEM + the responsive mixin): only order rules, no stylistic presets.
 * Inside a rule: CSS variables → SCSS variables → declarations (by property groups) →
 * other mixins (anywhere) → `@include responsive(…)` always at the bottom (same order) → nested rules.
 * Percentages and angles are whole numbers (shared/integer-units).
 *
 * @example
 * // stylelint.config.mjs
 * export { default } from "@pavelfedorov/react-shared/stylelint";
 */
/** @type {import("stylelint").Config} */
export default {
  customSyntax: "postcss-scss",
  plugins: [stylelintOrder, responsiveOrder, integerUnits],
  rules: {
    "order/order": [
      [
        "custom-properties",
        "dollar-variables",
        "declarations",
        { type: "at-rule", name: "include", parameter: "^responsive" },
        "rules",
      ],
      { unspecified: "ignore" },
    ],
    "order/properties-order": [
      PROPERTY_GROUPS.map(({ groupName, properties }) => ({ groupName, properties })),
      { unspecified: "bottomAlphabetical" },
    ],
    "shared/responsive-order": true,
    "shared/integer-units": true,
  },
};

export { PROPERTY_GROUPS };
