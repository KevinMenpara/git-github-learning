import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  { ignores: [".next/**", "out/**", "node_modules/**"] },
  {
    rules: {
      "react/no-unescaped-entities": "off",
      "react/jsx-no-undef": "warn",
    },
  },
];

export default eslintConfig;
