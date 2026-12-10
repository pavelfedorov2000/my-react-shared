import stylistic from "@stylistic/eslint-plugin";
import tsParser from "@typescript-eslint/parser";
import simpleImportSort from "eslint-plugin-simple-import-sort";

import jsxKeyFirst from "./jsx-key-first.mjs";

/** Own rules of the package: shared/<rule> */
const sharedPlugin = { rules: { "jsx-key-first": jsxKeyFirst } };

/**
 * Default import groups (blank line between them), each group in the order of its patterns:
 * 1. React, then other packages
 * 2. Project aliases (`projectAliases`, in the given order) and relative imports
 * 3. Side-effect imports: packages first (swiper/css), then own styles (./X.scss) — own rules must come later
 */
const getDefaultImportGroups = (projectAliases = []) => [
  ["^react$", "^@?\\w"],
  [...projectAliases.map((alias) => `^${alias}(/|$)`), "^\\.\\.?/(?!.*\\.s?css$)"],
  ["^\\u0000(?!\\.)", "^\\u0000.*\\.s?css$"],
];

/**
 * ESLint flat config for a React + TypeScript project: import order, `key` first in JSX.
 *
 * @param {object} [options]
 * @param {string[]} [options.files] Files to lint (default: src/**\/*.{ts,tsx}).
 * @param {string[]} [options.ignores] Extra ignored paths (build output, generated files).
 * @param {string[]} [options.projectAliases] Import aliases of the project in the order of their group ("@components/ui", "@box/hooks"…).
 * @param {string[][]} [options.importGroups] Full override of the import groups (simple-import-sort `groups`).
 * @returns {import("eslint").Linter.Config[]}
 *
 * @example
 * // eslint.config.mjs
 * import { createEslintConfig } from "@pavelfedorov/react-shared/eslint";
 * export default createEslintConfig({ ignores: ["public/**"], projectAliases: ["@components", "@box"] });
 */
export const createEslintConfig = ({ files = ["src/**/*.{ts,tsx}"], ignores = [], projectAliases, importGroups } = {}) => [
  {
    ignores: ["node_modules/**", "dist/**", ...ignores],
  },
  {
    files,
    languageOptions: {
      parser: tsParser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    plugins: { "simple-import-sort": simpleImportSort, "@stylistic": stylistic, shared: sharedPlugin },
    rules: {
      "simple-import-sort/imports": ["error", { groups: importGroups ?? getDefaultImportGroups(projectAliases) }],
      "simple-import-sort/exports": "off",
      /** Sorting names inside { } keeps the original spacing: restore "a, b" after a move */
      "@stylistic/comma-spacing": ["error", { before: false, after: true }],
      /** key first in JSX (easy to miss it in a long prop list); the rest keeps its order */
      "shared/jsx-key-first": "error",
    },
  },
];

export { jsxKeyFirst };
