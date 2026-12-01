
import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default [
    // Исключаем ненужные файлы
    {
        ignores: [
            "**/node_modules/**",
            "**/dist/**",
            "**/build/**",
            "**/coverage/**",
            "**/.vite/**"
        ]
    },

    // Общие правила JavaScript
    {
        files: ["**/*.{js,jsx,mjs,cjs}"],
        ...js.configs.recommended
    },

    // WEB CLIENT: React
    {
        files: ["client-web/src/**/*.{js,jsx}"],

        languageOptions: {
            globals: {
                ...globals.browser
            },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                }
            }
        },

        plugins: {
            react,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxA11y
        },

        settings: {
            react: {
                version: "detect"
            }
        },

        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-debugger": "warn",
            "no-eval": "error",

            "react/jsx-key": "error",
            "react/no-danger": "error",

            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn",

            "jsx-a11y/alt-text": "warn",
            "jsx-a11y/anchor-is-valid": "warn"
        }
    },

    // ELECTRON MAIN PROCESS
    {
        files: [
            "client-desktop/src/main/**/*.{js,mjs,cjs}",
            "client-desktop/src/main.{js,mjs,cjs}"
        ],

        languageOptions: {
            globals: {
                ...globals.node
            }
        },

        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-debugger": "warn",
            "no-eval": "error",
            "no-new-func": "error"
        }
    },

    // ELECTRON PRELOAD
    {
        files: [
            "client-desktop/src/preload/**/*.{js,mjs,cjs}",
            "client-desktop/src/preload.{js,mjs,cjs}"
        ],

        languageOptions: {
            globals: {
                ...globals.node
            }
        },

        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-debugger": "warn",
            "no-eval": "error",
            "no-new-func": "error"
        }
    },

    // ELECTRON RENDERER: React
    {
        files: [
            "client-desktop/src/renderer/**/*.{js,jsx}",
            "client-desktop/src/renderer.{js,jsx}"
        ],

        languageOptions: {
            globals: {
                ...globals.browser
            },
            parserOptions: {
                ecmaFeatures: {
                    jsx: true
                }
            }
        },

        plugins: {
            react,
            "react-hooks": reactHooks,
            "jsx-a11y": jsxA11y
        },

        settings: {
            react: {
                version: "detect"
            }
        },

        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-debugger": "warn",
            "no-eval": "error",

            "react/jsx-key": "error",
            "react/no-danger": "error",

            "react-hooks/rules-of-hooks": "error",
            "react-hooks/exhaustive-deps": "warn"
        }
    },

    // BACKEND: Express + Node.js
    {
        files: ["server/**/*.{js,mjs,cjs}"],

        languageOptions: {
            globals: {
                ...globals.node
            }
        },

        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-debugger": "warn",
            "no-eval": "error",
            "no-new-func": "error"
        }
    }
];
