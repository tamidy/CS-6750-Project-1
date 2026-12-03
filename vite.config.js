import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// "./" makes built asset paths relative, so the site works from a
// GitHub Pages subpath like https://user.github.io/repo-name/
export default defineConfig({ base: "./", plugins: [react()] });
