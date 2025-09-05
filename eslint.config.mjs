import eslint from "@eslint/js";
import eslintPluginHtml from "eslint-plugin-html";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended";
import eslintPluginReact from "eslint-plugin-react";
import eslintPluginReactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  eslint.configs.recommended,
  eslintPluginReact.configs.flat["recommended"],
  eslintPluginReact.configs.flat["jsx-runtime"],
  eslintPluginReactHooks.configs.flat["recommended"],
  eslintPluginPrettierRecommended,
  {
    files: ["**/*.html"],
    plugins: { html: eslintPluginHtml },
  },
  {
    languageOptions: {
      globals: {
        React: "readonly",
        ReactDOM: "readonly",
        PropTypes: "readonly",
        ...globals.browser,
      },
    },
    rules: {
      "react/prop-types": "off",
      "prettier/prettier": [
        "error",
        {
          printWidth: 76,
        },
      ],
    },
    settings: {
      react: {
        version: "18.3.1",
      },
    },
  },
];
