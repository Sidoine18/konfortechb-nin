import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// Configuration Vite standard pour TanStack Start + Nitro.
// - En développement : serveur Vite classique (`npm run dev`).
// - En production (`npm run build`) : Nitro compile l'application (SSR + fichiers statiques).
//   Sur Vercel (variable VERCEL=1), le preset "vercel" produit le dossier `.vercel/output`
//   (Build Output API) : aucun dossier de sortie n'est à configurer côté Vercel.
//   Ailleurs (build local), Nitro produit un serveur Node dans `.output/`.
export default defineConfig(({ command }) => ({
  server: { port: 3000 },
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"],
  },
  plugins: [
    tsconfigPaths(),
    tanstackStart({
      // Point d'entrée serveur personnalisé : src/server.ts (page d'erreur SSR de secours).
      server: { entry: "server" },
    }),
    viteReact(),
    tailwindcss(),
    ...(command === "build"
      ? [nitro(process.env["VERCEL"] ? { preset: "vercel" } : {})]
      : []),
  ],
}));
