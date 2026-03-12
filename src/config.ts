import { defineConfig } from "oxlint";
import baseConfig from "./configs/base";
import { typescriptRules } from "./configs/typescript";
import { reactRules } from "./configs/react";

/**
 * Config principal: estende a base e aplica regras por tipo de arquivo via overrides.
 * Base = todos; override TypeScript = .ts e .tsx; override React = .tsx e .jsx; override Testes = spec/test.
 */
export default defineConfig({
  extends: [baseConfig],
  overrides: [
    {
      files: ["**/*.ts", "**/*.tsx"],
      rules: { ...typescriptRules },
    },
    {
      files: ["**/*.tsx", "**/*.jsx"],
      rules: { ...reactRules },
    },
    {
      files: [
        "**/*.spec.ts",
        "**/*.spec.tsx",
        "**/*.test.ts",
        "**/*.test.tsx",
      ],
      rules: {
        "import-x/no-namespace": "off",
        "@typescript-eslint/no-explicit-any": "off",
        "@typescript-eslint/explicit-module-boundary-types": "off",
      },
    },
  ],
});
