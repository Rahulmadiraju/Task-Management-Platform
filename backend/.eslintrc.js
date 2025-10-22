module.exports = {
  env: { node: true, es2021: true, jest: true },
  extends: ["eslint:recommended", "plugin:prettier/recommended"],
  parser: "@typescript-eslint/parser",
  parserOptions: { ecmaVersion: 12, sourceType: "module" },
  plugins: ["prettier"],
  rules: { "prettier/prettier": "warn" }
};
